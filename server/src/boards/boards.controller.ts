import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AuditService } from '../audit/audit.service';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { BoardsService } from './boards.service';
import { CreateBoardDto } from './dto/create-board.dto';
import { UpdateBoardDto } from './dto/update-board.dto';

@ApiTags('boards')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller()
export class BoardsController {
  constructor(
    private readonly boardsService: BoardsService,
    private readonly auditService: AuditService,
  ) {}

  @Get('projects/:projectId/boards')
  @RequirePermissions('boards:read')
  list(
    @Param('projectId') projectId: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.boardsService.list(projectId, currentUser.id);
  }

  @Get('projects/:projectId/task-board')
  @RequirePermissions('tasks:read')
  taskBoard(
    @Param('projectId') projectId: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.boardsService.getOrCreateTaskBoard(projectId, currentUser.id);
  }

  @Post('projects/:projectId/boards')
  @RequirePermissions('boards:create')
  async create(
    @Param('projectId') projectId: string,
    @Body() dto: CreateBoardDto,
    @CurrentUser() currentUser: User,
  ) {
    const board = await this.boardsService.create(
      projectId,
      dto,
      currentUser.id,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'BOARD_CREATED',
      entityType: 'Board',
      entityId: board.id,
      metadata: { projectId },
    });
    return board;
  }

  @Get('boards/:boardId')
  @RequirePermissions('boards:read')
  get(@Param('boardId') boardId: string, @CurrentUser() currentUser: User) {
    return this.boardsService.get(boardId, currentUser.id);
  }

  @Patch('boards/:boardId')
  @RequirePermissions('boards:update')
  async update(
    @Param('boardId') boardId: string,
    @Body() dto: UpdateBoardDto,
    @CurrentUser() currentUser: User,
  ) {
    const board = await this.boardsService.update(boardId, dto, currentUser.id);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'BOARD_UPDATED',
      entityType: 'Board',
      entityId: boardId,
    });
    return board;
  }

  @Delete('boards/:boardId')
  @RequirePermissions('boards:delete')
  async remove(
    @Param('boardId') boardId: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.boardsService.remove(boardId, currentUser.id);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'BOARD_DELETED',
      entityType: 'Board',
      entityId: boardId,
    });
    return { message: 'Board deleted' };
  }
}
