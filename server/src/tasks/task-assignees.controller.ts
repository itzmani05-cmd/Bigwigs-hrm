import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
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
import { AddTaskAssigneeDto } from './dto/add-task-assignee.dto';
import { TaskAssigneesService } from './task-assignees.service';
import { NotificationEventsService } from '../notifications/notification-events.service';

@ApiTags('task-assignees')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('tasks/:taskId/assignees')
export class TaskAssigneesController {
  constructor(
    private readonly assigneesService: TaskAssigneesService,
    private readonly auditService: AuditService,
    private readonly notificationEvents: NotificationEventsService,
  ) {}

  @Get()
  @RequirePermissions('task-assignees:read')
  list(
    @Param('taskId', ParseUUIDPipe) taskId: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.assigneesService.list(taskId, currentUser.id);
  }

  @Post()
  @RequirePermissions('task-assignees:manage')
  async add(
    @Param('taskId', ParseUUIDPipe) taskId: string,
    @Body() dto: AddTaskAssigneeDto,
    @CurrentUser() currentUser: User,
  ) {
    const assignee = await this.assigneesService.add(
      taskId,
      dto,
      currentUser.id,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'TASK_ASSIGNEE_ADDED',
      entityType: 'Task',
      entityId: taskId,
      metadata: { employeeId: dto.employeeId },
    });
    void this.notificationEvents.taskAssigned(
      taskId,
      dto.employeeId,
      currentUser.id,
    );
    return assignee;
  }

  @Delete(':userId')
  @RequirePermissions('task-assignees:manage')
  async remove(
    @Param('taskId', ParseUUIDPipe) taskId: string,
    @Param('userId', ParseUUIDPipe) employeeId: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.assigneesService.remove(taskId, employeeId, currentUser.id);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'TASK_ASSIGNEE_REMOVED',
      entityType: 'Task',
      entityId: taskId,
      metadata: { employeeId },
    });
    return { message: 'Assignee removed' };
  }
}
