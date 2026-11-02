import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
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
import { CreateTaskDto } from './dto/create-task.dto';
import { MoveTaskDto } from './dto/move-task.dto';
import { QueryTasksDto } from './dto/query-tasks.dto';
import { ReorderTaskDto } from './dto/reorder-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TasksService } from './tasks.service';

@ApiTags('tasks')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller()
export class TasksController {
  constructor(
    private readonly tasksService: TasksService,
    private readonly auditService: AuditService,
  ) {}

  @Get('boards/:boardId/tasks')
  @RequirePermissions('tasks:read')
  list(
    @Param('boardId', ParseUUIDPipe) boardId: string,
    @Query() query: QueryTasksDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.tasksService.list(boardId, query, currentUser.id);
  }

  @Post('boards/:boardId/tasks')
  @RequirePermissions('tasks:create')
  async create(
    @Param('boardId', ParseUUIDPipe) boardId: string,
    @Body() dto: CreateTaskDto,
    @CurrentUser() currentUser: User,
  ) {
    const task = await this.tasksService.create(boardId, dto, currentUser.id);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'TASK_CREATED',
      entityType: 'Task',
      entityId: task.id,
      metadata: { boardId },
    });
    return task;
  }

  @Get('tasks/:taskId')
  @RequirePermissions('tasks:read')
  get(
    @Param('taskId', ParseUUIDPipe) taskId: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.tasksService.get(taskId, currentUser.id);
  }

  @Patch('tasks/:taskId')
  @RequirePermissions('tasks:update')
  async update(
    @Param('taskId', ParseUUIDPipe) taskId: string,
    @Body() dto: UpdateTaskDto,
    @CurrentUser() currentUser: User,
  ) {
    const task = await this.tasksService.update(taskId, dto, currentUser.id);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'TASK_UPDATED',
      entityType: 'Task',
      entityId: taskId,
    });
    return task;
  }

  @Delete('tasks/:taskId')
  @RequirePermissions('tasks:delete')
  async remove(
    @Param('taskId', ParseUUIDPipe) taskId: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.tasksService.remove(taskId, currentUser.id);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'TASK_DELETED',
      entityType: 'Task',
      entityId: taskId,
    });
    return { message: 'Task deleted' };
  }

  @Patch('tasks/:taskId/move')
  @RequirePermissions('tasks:update')
  async move(
    @Param('taskId', ParseUUIDPipe) taskId: string,
    @Body() dto: MoveTaskDto,
    @CurrentUser() currentUser: User,
  ) {
    const task = await this.tasksService.move(taskId, dto, currentUser.id);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'TASK_MOVED',
      entityType: 'Task',
      entityId: taskId,
      metadata: { groupId: dto.groupId },
    });
    return task;
  }

  @Patch('tasks/:taskId/reorder')
  @RequirePermissions('tasks:update')
  reorder(
    @Param('taskId', ParseUUIDPipe) taskId: string,
    @Body() dto: ReorderTaskDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.tasksService.reorder(taskId, dto, currentUser.id);
  }
}
