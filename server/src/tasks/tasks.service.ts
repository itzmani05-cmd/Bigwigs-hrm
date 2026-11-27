import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ProjectAccessService } from '../projects/project-access.service';
import type { CreateTaskDto } from './dto/create-task.dto';
import type { MoveTaskDto } from './dto/move-task.dto';
import type { QueryTasksDto } from './dto/query-tasks.dto';
import type { ReorderTaskDto } from './dto/reorder-task.dto';
import type { UpdateTaskDto } from './dto/update-task.dto';

const ASSIGNEE_EMPLOYEE_SELECT = {
  id: true,
  employeeCode: true,
  firstName: true,
  lastName: true,
  displayName: true,
  profilePhotoUrl: true,
} as const;

const TASK_LIST_INCLUDE = {
  assignees: { include: { employee: { select: ASSIGNEE_EMPLOYEE_SELECT } } },
  _count: { select: { comments: true, attachments: true } },
} as const;

const TASK_DETAIL_INCLUDE = {
  ...TASK_LIST_INCLUDE,
  group: {
    include: { board: { select: { id: true, name: true, projectId: true } } },
  },
} as const;

/**
 * Task no longer stores boardId/projectId directly (both are fully
 * determined by groupId — see the schema comment on Task), so
 * TASK_DETAIL_INCLUDE reaches board through group. This flattens that back
 * to the `board`/`group` shape the API has always returned, so callers
 * (including the client) don't need to change.
 */
const shapeTaskDetail = <
  T extends { group: { board: unknown } & Record<string, unknown> },
>(
  task: T,
) => {
  const { group, ...rest } = task;
  const { board, ...groupRest } = group;
  return { ...rest, group: groupRest, board };
};

@Injectable()
export class TasksService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly access: ProjectAccessService,
  ) {}

  async list(boardId: string, query: QueryTasksDto, userId: string) {
    const projectId = await this.access.projectIdForBoard(boardId);
    await this.access.assertMember(projectId, userId);

    return this.prisma.task.findMany({
      where: {
        group: { boardId },
        isArchived: false,
        groupId: query.groupId,
        priority: query.priority,
        assignees: query.assigneeId
          ? { some: { employeeId: query.assigneeId } }
          : undefined,
        title: query.search
          ? { contains: query.search, mode: 'insensitive' }
          : undefined,
      },
      include: TASK_LIST_INCLUDE,
      orderBy: [{ groupId: 'asc' }, { position: 'asc' }],
    });
  }

  async get(taskId: string, userId: string) {
    const projectId = await this.access.projectIdForTask(taskId);
    await this.access.assertMember(projectId, userId);

    const task = await this.prisma.task.findUnique({
      where: { id: taskId },
      include: TASK_DETAIL_INCLUDE,
    });
    if (!task) {
      throw new NotFoundException('Task not found');
    }
    return shapeTaskDetail(task);
  }

  async create(boardId: string, dto: CreateTaskDto, userId: string) {
    const projectId = await this.access.projectIdForBoard(boardId);
    await this.access.assertWriter(projectId, userId);

    const group = dto.groupId
      ? await this.prisma.boardGroup.findUnique({ where: { id: dto.groupId } })
      : await this.prisma.boardGroup.findFirst({
          where: { boardId },
          orderBy: { position: 'asc' },
        });

    if (!group || group.boardId !== boardId) {
      throw new BadRequestException('Group must belong to this board');
    }

    this.assertDates(dto.startDate, dto.dueDate);

    // Reading the last position and inserting must be one step per group, or
    // simultaneous creates all take the same slot.
    const task = await this.prisma.$transaction(async (tx) => {
      await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${group.id}))`;
      const last = await tx.task.findFirst({
        where: { groupId: group.id },
        orderBy: { position: 'desc' },
        select: { position: true },
      });
      return tx.task.create({
        data: {
          projectId,
          boardId,
          groupId: group.id,
          title: dto.title,
          description: dto.description,
          priority: dto.priority,
          startDate: dto.startDate ? new Date(dto.startDate) : undefined,
          dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
          position: (last?.position ?? -1) + 1,
          createdBy: userId,
        },
        include: TASK_LIST_INCLUDE,
      });
    });
    return task;
  }

  async update(taskId: string, dto: UpdateTaskDto, userId: string) {
    const projectId = await this.access.projectIdForTask(taskId);
    await this.access.assertWriter(projectId, userId);

    if (dto.startDate || dto.dueDate) {
      const current = await this.prisma.task.findUnique({
        where: { id: taskId },
        select: { startDate: true, dueDate: true },
      });
      this.assertDates(
        dto.startDate ?? current?.startDate?.toISOString(),
        dto.dueDate ?? current?.dueDate?.toISOString(),
      );
    }

    const task = await this.prisma.task.update({
      where: { id: taskId },
      data: {
        title: dto.title,
        description: dto.description,
        priority: dto.priority,
        startDate: dto.startDate ? new Date(dto.startDate) : undefined,
        dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
        isArchived: dto.isArchived,
      },
      include: TASK_DETAIL_INCLUDE,
    });
    return shapeTaskDetail(task);
  }

  async remove(taskId: string, userId: string) {
    const projectId = await this.access.projectIdForTask(taskId);
    await this.access.assertManager(projectId, userId);
    await this.prisma.task.delete({ where: { id: taskId } });
  }

  async move(taskId: string, dto: MoveTaskDto, userId: string) {
    const projectId = await this.access.projectIdForTask(taskId);
    await this.access.assertWriter(projectId, userId);

    const task = await this.prisma.task.findUnique({
      where: { id: taskId },
      include: { group: { select: { boardId: true } } },
    });
    if (!task) {
      throw new NotFoundException('Task not found');
    }

    const targetGroup = await this.prisma.boardGroup.findUnique({
      where: { id: dto.groupId },
    });
    if (!targetGroup || targetGroup.boardId !== task.group.boardId) {
      throw new BadRequestException(
        'Target group must belong to the same board',
      );
    }

    const siblingIds = (
      await this.prisma.task.findMany({
        where: { groupId: dto.groupId, id: { not: taskId } },
        orderBy: { position: 'asc' },
        select: { id: true },
      })
    ).map((sibling) => sibling.id);

    const insertAt =
      dto.position !== undefined
        ? Math.min(dto.position, siblingIds.length)
        : siblingIds.length;
    siblingIds.splice(insertAt, 0, taskId);

    const completedAt = targetGroup.isDone
      ? (task.completedAt ?? new Date())
      : null;

    await this.prisma.$transaction(async (tx) => {
      // Renumbering a column is read-modify-write: one writer per column at a time.
      await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${dto.groupId}))`;
      const fresh = (
        await tx.task.findMany({
          where: { groupId: dto.groupId, id: { not: taskId } },
          orderBy: { position: 'asc' },
          select: { id: true },
        })
      ).map((sibling) => sibling.id);
      const at =
        dto.position !== undefined
          ? Math.min(dto.position, fresh.length)
          : fresh.length;
      fresh.splice(at, 0, taskId);
      for (const [index, id] of fresh.entries()) {
        await tx.task.update({
          where: { id },
          data:
            id === taskId
              ? { position: index, groupId: dto.groupId, completedAt }
              : { position: index },
        });
      }
    });

    return this.get(taskId, userId);
  }

  async reorder(taskId: string, dto: ReorderTaskDto, userId: string) {
    const projectId = await this.access.projectIdForTask(taskId);
    await this.access.assertWriter(projectId, userId);

    const task = await this.prisma.task.findUnique({ where: { id: taskId } });
    if (!task) {
      throw new NotFoundException('Task not found');
    }

    const siblingIds = (
      await this.prisma.task.findMany({
        where: { groupId: task.groupId, id: { not: taskId } },
        orderBy: { position: 'asc' },
        select: { id: true },
      })
    ).map((sibling) => sibling.id);

    const insertAt = Math.min(dto.position, siblingIds.length);
    siblingIds.splice(insertAt, 0, taskId);

    await this.prisma.$transaction(async (tx) => {
      await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${task.groupId}))`;
      const fresh = (
        await tx.task.findMany({
          where: { groupId: task.groupId, id: { not: taskId } },
          orderBy: { position: 'asc' },
          select: { id: true },
        })
      ).map((sibling) => sibling.id);
      fresh.splice(Math.min(dto.position, fresh.length), 0, taskId);
      for (const [index, id] of fresh.entries()) {
        await tx.task.update({ where: { id }, data: { position: index } });
      }
    });

    return this.get(taskId, userId);
  }

  private assertDates(start?: string | null, due?: string | null) {
    if (start && due && new Date(due).getTime() < new Date(start).getTime()) {
      throw new BadRequestException(
        'The due date cannot be before the start date',
      );
    }
  }
}
