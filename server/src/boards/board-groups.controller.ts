import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AuditService } from '../audit/audit.service';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { BoardGroupsService } from './board-groups.service';
import { CreateBoardGroupDto } from './dto/create-board-group.dto';
import { ReorderBoardGroupsDto } from './dto/reorder-board-groups.dto';
import { UpdateBoardGroupDto } from './dto/update-board-group.dto';

@ApiTags('board-groups')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller()
export class BoardGroupsController {
  constructor(
    private readonly groupsService: BoardGroupsService,
    private readonly auditService: AuditService,
  ) {}

  @Get('boards/:boardId/groups')
  @RequirePermissions('board-groups:read')
  list(
    @Param('boardId', ParseUUIDPipe) boardId: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.groupsService.list(boardId, currentUser.id);
  }

  @Post('boards/:boardId/groups')
  @RequirePermissions('board-groups:manage')
  async create(
    @Param('boardId', ParseUUIDPipe) boardId: string,
    @Body() dto: CreateBoardGroupDto,
    @CurrentUser() currentUser: User,
  ) {
    const group = await this.groupsService.create(boardId, dto, currentUser.id);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'BOARD_GROUP_CREATED',
      entityType: 'BoardGroup',
      entityId: group.id,
      metadata: { boardId },
    });
    return group;
  }

  @Patch('boards/:boardId/groups/reorder')
  @RequirePermissions('board-groups:manage')
  reorder(
    @Param('boardId', ParseUUIDPipe) boardId: string,
    @Body() dto: ReorderBoardGroupsDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.groupsService.reorder(boardId, dto, currentUser.id);
  }

  @Patch('groups/:groupId')
  @RequirePermissions('board-groups:manage')
  async update(
    @Param('groupId', ParseUUIDPipe) groupId: string,
    @Body() dto: UpdateBoardGroupDto,
    @CurrentUser() currentUser: User,
  ) {
    const group = await this.groupsService.update(groupId, dto, currentUser.id);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'BOARD_GROUP_UPDATED',
      entityType: 'BoardGroup',
      entityId: groupId,
    });
    return group;
  }

  @Delete('groups/:groupId')
  @RequirePermissions('board-groups:manage')
  async remove(
    @Param('groupId', ParseUUIDPipe) groupId: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.groupsService.remove(groupId, currentUser.id);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'BOARD_GROUP_DELETED',
      entityType: 'BoardGroup',
      entityId: groupId,
    });
    return { message: 'Group deleted' };
  }
}
