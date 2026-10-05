import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ProjectAccessService } from '../projects/project-access.service';
import type { CreateBoardDto } from './dto/create-board.dto';
import type { UpdateBoardDto } from './dto/update-board.dto';

const DEFAULT_GROUPS = [
  { name: 'To Do', position: 0, isDone: false },
  { name: 'In Progress', position: 1, isDone: false },
  { name: 'Review', position: 2, isDone: false },
  { name: 'Done', position: 3, isDone: true },
];

// Board no longer has a direct `tasks` relation (tasks are reached through
// groups — see the schema comment on Task), so a task count per board can't
// come from a single Prisma `_count` anymore: it's summed from each group's
// own task count instead.
const BOARD_GROUP_TASK_COUNTS_INCLUDE = {
  groups: { select: { _count: { select: { tasks: true } } } },
} as const;

const sumTaskCount = (groups: { _count: { tasks: number } }[]) =>
  groups.reduce((sum, group) => sum + group._count.tasks, 0);

@Injectable()
export class BoardsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly access: ProjectAccessService,
  ) {}

  async list(projectId: string, userId: string) {
    await this.access.assertMember(projectId, userId);
    const boards = await this.prisma.board.findMany({
      where: { projectId, isArchived: false },
      include: BOARD_GROUP_TASK_COUNTS_INCLUDE,
      orderBy: { position: 'asc' },
    });
    return boards.map(({ groups, ...board }) => ({
      ...board,
      _count: { tasks: sumTaskCount(groups), groups: groups.length },
    }));
  }

  async get(boardId: string, userId: string) {
    const projectId = await this.access.projectIdForBoard(boardId);
    await this.access.assertMember(projectId, userId);

    const board = await this.prisma.board.findUnique({
      where: { id: boardId },
      include: {
        groups: {
          orderBy: { position: 'asc' },
          include: { _count: { select: { tasks: true } } },
        },
      },
    });
    if (!board) {
      throw new NotFoundException('Board not found');
    }

    return {
      ...board,
      groups: board.groups.map(({ _count, ...group }) => group),
      _count: { tasks: sumTaskCount(board.groups), groups: board.groups.length },
    };
  }

  /**
   * The board behind a project's Tasks tab. Boards aren't shown in the UI any
   * more, so each project uses its first board; a project without one gets a
   * default board (with the default columns) the first time it's opened.
   */
  async getOrCreateTaskBoard(projectId: string, userId: string) {
    await this.access.assertMember(projectId, userId);

    const boardId = await this.prisma.$transaction(async (tx) => {
      // Serialise concurrent first opens so a project never ends up with two default boards.
      await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${projectId}))`;

      const existing = await tx.board.findFirst({
        where: { projectId, isArchived: false },
        orderBy: { position: 'asc' },
        select: { id: true },
      });
      if (existing) return existing.id;

      const board = await tx.board.create({
        data: { projectId, name: 'Tasks', position: 0, createdBy: userId },
      });
      await tx.boardGroup.createMany({
        data: DEFAULT_GROUPS.map((group) => ({ ...group, boardId: board.id })),
      });
      return board.id;
    });

    return this.get(boardId, userId);
  }

  async create(projectId: string, dto: CreateBoardDto, userId: string) {
    await this.access.assertManager(projectId, userId);

    const last = await this.prisma.board.findFirst({
      where: { projectId },
      orderBy: { position: 'desc' },
      select: { position: true },
    });
    const position = (last?.position ?? -1) + 1;

    return this.prisma.$transaction(async (tx) => {
      const board = await tx.board.create({
        data: {
          projectId,
          name: dto.name,
          description: dto.description,
          boardType: dto.boardType,
          position,
          createdBy: userId,
        },
      });

      await tx.boardGroup.createMany({
        data: DEFAULT_GROUPS.map((group) => ({ ...group, boardId: board.id })),
      });

      const full = await tx.board.findUniqueOrThrow({
        where: { id: board.id },
        include: { groups: { orderBy: { position: 'asc' } } },
      });

      // Freshly created board: no tasks exist on any of its new groups yet.
      return { ...full, _count: { tasks: 0, groups: full.groups.length } };
    });
  }

  async update(boardId: string, dto: UpdateBoardDto, userId: string) {
    const projectId = await this.access.projectIdForBoard(boardId);
    await this.access.assertManager(projectId, userId);

    const board = await this.prisma.board.update({
      where: { id: boardId },
      data: {
        name: dto.name,
        description: dto.description,
        boardType: dto.boardType,
        position: dto.position,
        isArchived: dto.isArchived,
      },
      include: BOARD_GROUP_TASK_COUNTS_INCLUDE,
    });

    const { groups, ...rest } = board;
    return { ...rest, _count: { tasks: sumTaskCount(groups), groups: groups.length } };
  }

  async remove(boardId: string, userId: string) {
    const projectId = await this.access.projectIdForBoard(boardId);
    await this.access.assertManager(projectId, userId);
    await this.prisma.board.delete({ where: { id: boardId } });
  }
}
