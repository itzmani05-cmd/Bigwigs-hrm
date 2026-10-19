import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ProjectAccessService } from '../projects/project-access.service';

const DEFAULT_GROUPS = [
  { name: 'To Do', position: 0, isDone: false },
  { name: 'In Progress', position: 1, isDone: false },
  { name: 'Review', position: 2, isDone: false },
  { name: 'Done', position: 3, isDone: true },
];

// Board no longer has a direct `tasks` relation (tasks are reached through
// groups — see the schema comment on Task), so a board's task count is summed
// from each group's own task count.
const sumTaskCount = (groups: { _count: { tasks: number } }[]) =>
  groups.reduce((sum, group) => sum + group._count.tasks, 0);

@Injectable()
export class BoardsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly access: ProjectAccessService,
  ) {}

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
      groups: board.groups.map((group) => {
        const { _count, ...rest } = group;
        void _count; // task counts are summed onto the board, not kept per group
        return rest;
      }),
      _count: {
        tasks: sumTaskCount(board.groups),
        groups: board.groups.length,
      },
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
}
