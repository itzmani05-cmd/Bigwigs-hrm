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
import { CreateTaskCommentDto } from './dto/create-task-comment.dto';
import { UpdateTaskCommentDto } from './dto/update-task-comment.dto';
import { TaskCommentsService } from './task-comments.service';
import { NotificationEventsService } from '../notifications/notification-events.service';

@ApiTags('task-comments')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller()
export class TaskCommentsController {
  constructor(
    private readonly commentsService: TaskCommentsService,
    private readonly auditService: AuditService,
    private readonly notificationEvents: NotificationEventsService,
  ) {}

  @Get('tasks/:taskId/comments')
  @RequirePermissions('task-comments:read')
  list(
    @Param('taskId', ParseUUIDPipe) taskId: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.commentsService.list(taskId, currentUser.id);
  }

  @Post('tasks/:taskId/comments')
  @RequirePermissions('task-comments:create')
  async create(
    @Param('taskId', ParseUUIDPipe) taskId: string,
    @Body() dto: CreateTaskCommentDto,
    @CurrentUser() currentUser: User,
  ) {
    const comment = await this.commentsService.create(
      taskId,
      dto,
      currentUser.id,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'TASK_COMMENT_ADDED',
      entityType: 'Task',
      entityId: taskId,
      metadata: { commentId: comment.id },
    });
    void this.notificationEvents.taskCommented(
      taskId,
      currentUser.id,
      dto.content,
    );
    return comment;
  }

  @Patch('comments/:commentId')
  @RequirePermissions('task-comments:create')
  async update(
    @Param('commentId', ParseUUIDPipe) commentId: string,
    @Body() dto: UpdateTaskCommentDto,
    @CurrentUser() currentUser: User,
  ) {
    const comment = await this.commentsService.update(
      commentId,
      dto,
      currentUser.id,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'TASK_COMMENT_UPDATED',
      entityType: 'TaskComment',
      entityId: commentId,
    });
    return comment;
  }

  @Delete('comments/:commentId')
  @RequirePermissions('task-comments:create')
  async remove(
    @Param('commentId', ParseUUIDPipe) commentId: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.commentsService.remove(commentId, currentUser.id);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'TASK_COMMENT_DELETED',
      entityType: 'TaskComment',
      entityId: commentId,
    });
    return { message: 'Comment deleted' };
  }
}
