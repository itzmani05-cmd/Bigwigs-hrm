import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ProjectAccessService } from '../projects/project-access.service';
import type { CreateBoardGroupDto } from './dto/create-board-group.dto';
import type { ReorderBoardGroupsDto } from './dto/reorder-board-groups.dto';
import type { UpdateBoardGroupDto } from './dto/update-board-group.dto';

@Injectable()
export class BoardGroupsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly access: ProjectAccessService,
  ) {}

  async list(boardId: string, userId: string) {
    const projectId = await this.access.projectIdForBoard(boardId);
    await this.access.assertMember(projectId, userId);
    return this.prisma.boardGroup.findMany({
      where: { boardId },
      orderBy: { position: 'asc' },
    });
  }

  async create(boardId: string, dto: CreateBoardGroupDto, userId: string) {
    const projectId = await this.access.projectIdForBoard(boardId);
    await this.access.assertManager(projectId, userId);

    const last = await this.prisma.boardGroup.findFirst({
      where: { boardId },
      orderBy: { position: 'desc' },
      select: { position: true },
    });

    return this.prisma.boardGroup.create({
      data: {
        boardId,
        name: dto.name,
        color: dto.color,
        position: (last?.position ?? -1) + 1,
      },
    });
  }

  async update(groupId: string, dto: UpdateBoardGroupDto, userId: string) {
    const { projectId } = await this.access.projectIdForGroup(groupId);
    await this.access.assertManager(projectId, userId);

    return this.prisma.boardGroup.update({
      where: { id: groupId },
      data: { name: dto.name, color: dto.color, isDone: dto.isDone },
    });
  }

  async remove(groupId: string, userId: string) {
    const { projectId, boardId } = await this.access.projectIdForGroup(groupId);
    await this.access.assertManager(projectId, userId);

    const taskCount = await this.prisma.task.count({ where: { groupId } });
    if (taskCount > 0) {
      throw new ConflictException(
        'Move or delete all tasks in this group before deleting it',
      );
    }

    const groupCount = await this.prisma.boardGroup.count({
      where: { boardId },
    });
    if (groupCount <= 1) {
      throw new ConflictException('A board must have at least one group');
    }

    await this.prisma.boardGroup.delete({ where: { id: groupId } });
  }

  async reorder(boardId: string, dto: ReorderBoardGroupsDto, userId: string) {
    const projectId = await this.access.projectIdForBoard(boardId);
    await this.access.assertManager(projectId, userId);

    const groups = await this.prisma.boardGroup.findMany({
      where: { boardId },
      select: { id: true },
    });
    const validIds = new Set(groups.map((group) => group.id));
    const requestedIds = dto.groups.map((entry) => entry.id);

    if (
      requestedIds.length !== validIds.size ||
      !requestedIds.every((id) => validIds.has(id))
    ) {
      throw new NotFoundException(
        'The reorder list must include exactly this board’s groups',
      );
    }

    await this.prisma.$transaction(
      requestedIds.map((id, index) =>
        this.prisma.boardGroup.update({
          where: { id },
          data: { position: index },
        }),
      ),
    );

    return this.list(boardId, userId);
  }
}
