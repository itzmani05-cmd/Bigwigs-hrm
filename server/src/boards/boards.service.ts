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

const BOARD_INCLUDE = {
  _count: { select: { tasks: true, groups: true } },
} as const;

@Injectable()
export class BoardsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly access: ProjectAccessService,
  ) {}

  async list(projectId: string, userId: string) {
    await this.access.assertMember(projectId, userId);
    return this.prisma.board.findMany({
      where: { projectId, isArchived: false },
      include: BOARD_INCLUDE,
      orderBy: { position: 'asc' },
    });
  }

  async get(boardId: string, userId: string) {
    const projectId = await this.access.projectIdForBoard(boardId);
    await this.access.assertMember(projectId, userId);

    const board = await this.prisma.board.findUnique({
      where: { id: boardId },
      include: {
        ...BOARD_INCLUDE,
        groups: { orderBy: { position: 'asc' } },
      },
    });
    if (!board) {
      throw new NotFoundException('Board not found');
    }
    return board;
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

      return tx.board.findUniqueOrThrow({
        where: { id: board.id },
        include: { ...BOARD_INCLUDE, groups: { orderBy: { position: 'asc' } } },
      });
    });
  }

  async update(boardId: string, dto: UpdateBoardDto, userId: string) {
    const projectId = await this.access.projectIdForBoard(boardId);
    await this.access.assertManager(projectId, userId);

    return this.prisma.board.update({
      where: { id: boardId },
      data: {
        name: dto.name,
        description: dto.description,
        boardType: dto.boardType,
        position: dto.position,
        isArchived: dto.isArchived,
      },
      include: BOARD_INCLUDE,
    });
  }

  async remove(boardId: string, userId: string) {
    const projectId = await this.access.projectIdForBoard(boardId);
    await this.access.assertManager(projectId, userId);
    await this.prisma.board.delete({ where: { id: boardId } });
  }
}
