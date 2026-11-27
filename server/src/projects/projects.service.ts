import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { getCompanyTimeZone, toDateKey } from '../common/timezone.util';
import { PrismaService } from '../prisma/prisma.service';
import { ProjectAccessService } from './project-access.service';
import type { CreateProjectDto } from './dto/create-project.dto';
import type { QueryProjectsDto } from './dto/query-projects.dto';
import type { UpdateProjectDto } from './dto/update-project.dto';

const PROJECT_OWNER_SELECT = {
  id: true,
  employeeCode: true,
  firstName: true,
  lastName: true,
  displayName: true,
  profilePhotoUrl: true,
} as const;

// Project no longer has a direct `tasks` relation (tasks live under board
// groups), so the task count is not part of `_count` here; it is added by
// `withTaskProgress` below.
const PROJECT_INCLUDE = {
  owner: { select: PROJECT_OWNER_SELECT },
  client: { select: { id: true, name: true } },
  _count: {
    select: { members: true, boards: true, targets: true },
  },
} as const;

const projectTasksWhere = (projectIds: string[]) => ({
  isArchived: false,
  group: { board: { projectId: { in: projectIds } } },
});

export interface TaskProgress {
  total: number;
  completed: number;
  percent: number;
}

const toProgress = (total: number, completed: number): TaskProgress => ({
  total,
  completed,
  percent: total === 0 ? 0 : Math.round((completed / total) * 100),
});

const PRIORITIES = ['LOW', 'MEDIUM', 'HIGH', 'URGENT'] as const;

@Injectable()
export class ProjectsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly access: ProjectAccessService,
  ) {}

  async list(query: QueryProjectsDto, userId: string) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const fullAccess = await this.access.hasFullAccess(userId);

    const where = {
      status: query.status,
      priority: query.priority,
      OR: query.search
        ? [
            { name: { contains: query.search, mode: 'insensitive' as const } },
            {
              projectCode: {
                contains: query.search,
                mode: 'insensitive' as const,
              },
            },
          ]
        : undefined,
      members: fullAccess
        ? undefined
        : {
            some: {
              employeeId: await this.access.requireEmployeeId(userId),
              isActive: true,
            },
          },
    };

    const [items, total] = await this.prisma.$transaction([
      this.prisma.project.findMany({
        where,
        include: PROJECT_INCLUDE,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.project.count({ where }),
    ]);

    return { items: await this.withTaskProgress(items), total, page, limit };
  }

  async get(id: string, userId: string) {
    await this.access.assertMember(id, userId);

    const project = await this.prisma.project.findUnique({
      where: { id },
      include: PROJECT_INCLUDE,
    });
    if (!project) {
      throw new NotFoundException('Project not found');
    }

    const [withProgress] = await this.withTaskProgress([project]);
    return withProgress;
  }

  /**
   * Everything the project Overview needs beyond the project row itself:
   * who created it, task completion/overdue figures, tasks per status column
   * and priority, and each active member's task load.
   */
  async summary(id: string, userId: string) {
    await this.access.assertMember(id, userId);

    const project = await this.prisma.project.findUnique({
      where: { id },
      select: { createdBy: true, createdAt: true, updatedAt: true },
    });
    if (!project) {
      throw new NotFoundException('Project not found');
    }

    const [tasks, members, creator] = await Promise.all([
      this.prisma.task.findMany({
        where: projectTasksWhere([id]),
        select: {
          priority: true,
          dueDate: true,
          completedAt: true,
          group: { select: { name: true, isDone: true, color: true } },
          assignees: { select: { employeeId: true } },
        },
      }),
      this.prisma.projectMember.findMany({
        where: { projectId: id, isActive: true },
        orderBy: { joinedAt: 'asc' },
        select: {
          role: true,
          joinedAt: true,
          employee: {
            select: {
              ...PROJECT_OWNER_SELECT,
              designation: { select: { name: true } },
            },
          },
        },
      }),
      this.prisma.user.findUnique({
        where: { id: project.createdBy },
        select: {
          email: true,
          employee: {
            select: { firstName: true, lastName: true, displayName: true },
          },
        },
      }),
    ]);

    // Task due dates are calendar dates (stored as UTC midnight), so compare
    // them against today's date in the company timezone.
    const todayKey = toDateKey(new Date(), getCompanyTimeZone());
    const weekAheadKey = new Date(
      new Date(`${todayKey}T00:00:00.000Z`).getTime() + 7 * 86_400_000,
    )
      .toISOString()
      .slice(0, 10);
    const weekAgo = Date.now() - 7 * 86_400_000;

    type SummaryTask = (typeof tasks)[number];
    const isDone = (task: SummaryTask) => task.group.isDone;
    const dueKey = (task: SummaryTask) =>
      task.dueDate ? task.dueDate.toISOString().slice(0, 10) : null;
    const isOverdue = (task: SummaryTask) => {
      const key = dueKey(task);
      return !isDone(task) && key !== null && key < todayKey;
    };

    const byStatus = new Map<
      string,
      { name: string; isDone: boolean; color: string | null; count: number }
    >();
    for (const task of tasks) {
      const entry = byStatus.get(task.group.name) ?? {
        name: task.group.name,
        isDone: task.group.isDone,
        color: task.group.color,
        count: 0,
      };
      entry.count += 1;
      byStatus.set(task.group.name, entry);
    }

    const byPriority = Object.fromEntries(
      PRIORITIES.map((priority) => [
        priority,
        tasks.filter((task) => task.priority === priority).length,
      ]),
    );

    const completed = tasks.filter(isDone);
    const lastCompletedAt = completed.reduce<Date | null>(
      (latest, task) =>
        task.completedAt && (!latest || task.completedAt > latest)
          ? task.completedAt
          : latest,
      null,
    );

    const creatorName = creator?.employee
      ? creator.employee.displayName ||
        [creator.employee.firstName, creator.employee.lastName]
          .filter(Boolean)
          .join(' ')
      : null;

    return {
      createdAt: project.createdAt,
      updatedAt: project.updatedAt,
      createdBy: creator ? { name: creatorName, email: creator.email } : null,
      lastCompletedAt,
      tasks: {
        ...toProgress(tasks.length, completed.length),
        open: tasks.length - completed.length,
        overdue: tasks.filter(isOverdue).length,
        dueNext7Days: tasks.filter((task) => {
          const key = dueKey(task);
          return (
            !isDone(task) &&
            key !== null &&
            key >= todayKey &&
            key <= weekAheadKey
          );
        }).length,
        completedLast7Days: completed.filter(
          (task) => task.completedAt && task.completedAt.getTime() >= weekAgo,
        ).length,
        unassignedOpen: tasks.filter(
          (task) => !isDone(task) && task.assignees.length === 0,
        ).length,
      },
      // Open columns first (in the order first seen), done columns last.
      byStatus: [...byStatus.values()].sort(
        (a, b) => Number(a.isDone) - Number(b.isDone),
      ),
      byPriority,
      members: members.map((member) => {
        const assigned = tasks.filter((task) =>
          task.assignees.some(
            (assignee) => assignee.employeeId === member.employee.id,
          ),
        );
        return {
          role: member.role,
          joinedAt: member.joinedAt,
          employee: member.employee,
          assigned: assigned.length,
          completed: assigned.filter(isDone).length,
          overdue: assigned.filter(isOverdue).length,
        };
      }),
    };
  }

  /** Adds `taskProgress` and `_count.tasks`, counted through board groups. */
  private async withTaskProgress<
    T extends { id: string; _count: Record<string, number> },
  >(projects: T[]) {
    if (projects.length === 0) return [];
    const tasks = await this.prisma.task.findMany({
      where: projectTasksWhere(projects.map((project) => project.id)),
      select: {
        group: {
          select: { isDone: true, board: { select: { projectId: true } } },
        },
      },
    });
    const counts = new Map<string, { total: number; completed: number }>();
    for (const task of tasks) {
      const projectId = task.group.board.projectId;
      const entry = counts.get(projectId) ?? { total: 0, completed: 0 };
      entry.total += 1;
      if (task.group.isDone) entry.completed += 1;
      counts.set(projectId, entry);
    }
    return projects.map((project) => {
      const { total, completed } = counts.get(project.id) ?? {
        total: 0,
        completed: 0,
      };
      return {
        ...project,
        _count: { ...project._count, tasks: total },
        taskProgress: toProgress(total, completed),
      };
    });
  }

  async create(dto: CreateProjectDto, userId: string) {
    await this.assertCodeFree(dto.projectCode);
    await this.assertClientExists(dto.clientId);
    this.assertDates(dto.startDate, dto.endDate);

    const fullAccess = await this.access.hasFullAccess(userId);
    const employee = await this.prisma.employee.findUnique({
      where: { userId },
      select: { id: true },
    });
    const employeeId = employee?.id ?? null;

    if (!fullAccess && !employeeId) {
      throw new ForbiddenException(
        'Your account is not linked to an employee profile',
      );
    }

    return this.prisma.$transaction(async (tx) => {
      const project = await tx.project.create({
        data: {
          name: dto.name,
          description: dto.description,
          projectCode: dto.projectCode,
          status: dto.status,
          priority: dto.priority,
          startDate: dto.startDate ? new Date(dto.startDate) : undefined,
          endDate: dto.endDate ? new Date(dto.endDate) : undefined,
          ownerId: dto.ownerId ?? employeeId ?? undefined,
          clientId: dto.clientId ?? undefined,
          createdBy: userId,
          updatedBy: userId,
        },
        include: PROJECT_INCLUDE,
      });

      // An elevated caller with no employee profile of their own can still
      // create the project, but has no employee identity to enroll as a member.
      if (employeeId) {
        await tx.projectMember.create({
          data: {
            projectId: project.id,
            employeeId,
            role: 'OWNER',
            joinedAt: new Date(),
          },
        });
      }

      return project;
    });
  }

  async update(id: string, dto: UpdateProjectDto, userId: string) {
    await this.access.assertManager(id, userId);
    if (dto.projectCode) {
      await this.assertCodeFree(dto.projectCode, id);
    }
    await this.assertClientExists(dto.clientId);
    if (dto.startDate || dto.endDate) {
      const current = await this.prisma.project.findUnique({
        where: { id },
        select: { startDate: true, endDate: true },
      });
      this.assertDates(
        dto.startDate ?? current?.startDate?.toISOString(),
        dto.endDate ?? current?.endDate?.toISOString(),
      );
    }

    return this.prisma.project.update({
      where: { id },
      data: {
        name: dto.name,
        description: dto.description,
        projectCode: dto.projectCode,
        status: dto.status,
        priority: dto.priority,
        startDate: dto.startDate ? new Date(dto.startDate) : undefined,
        endDate: dto.endDate ? new Date(dto.endDate) : undefined,
        ownerId: dto.ownerId,
        clientId: dto.clientId,
        isArchived: dto.isArchived,
        updatedBy: userId,
      },
      include: PROJECT_INCLUDE,
    });
  }

  async remove(id: string, userId: string) {
    await this.access.assertRole(id, userId, ['OWNER']);
    await this.prisma.project.delete({ where: { id } });
  }

  private async assertClientExists(clientId: string | null | undefined) {
    if (!clientId) return;
    const client = await this.prisma.client.findUnique({
      where: { id: clientId },
      select: { id: true },
    });
    if (!client) {
      throw new BadRequestException('Client not found');
    }
  }

  private async assertCodeFree(projectCode: string, excludeId?: string) {
    const existing = await this.prisma.project.findFirst({
      where: { projectCode, id: excludeId ? { not: excludeId } : undefined },
    });
    if (existing) {
      throw new ConflictException('A project with this code already exists');
    }
  }

  private assertDates(start?: string | null, end?: string | null) {
    if (start && end && new Date(end).getTime() < new Date(start).getTime()) {
      throw new BadRequestException(
        'The end date cannot be before the start date',
      );
    }
  }
}
