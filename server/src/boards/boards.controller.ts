import {
  Controller,
  Get,
  Param,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { BoardsService } from './boards.service';

/**
 * Each project has a single task board (created on first open); its columns
 * are managed through the board-groups routes.
 */
@ApiTags('boards')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller()
export class BoardsController {
  constructor(private readonly boardsService: BoardsService) {}

  @Get('projects/:projectId/task-board')
  @RequirePermissions('tasks:read')
  taskBoard(
    @Param('projectId', ParseUUIDPipe) projectId: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.boardsService.getOrCreateTaskBoard(projectId, currentUser.id);
  }
}
