import {
  Body,
  Controller,
  Get,
  Param,
  ParseEnumPipe,
  ParseIntPipe,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AuditService } from '../audit/audit.service';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { LeaveStatus } from '../../generated/prisma/client';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { ApplyLeaveDto } from './dto/apply-leave.dto';
import { DecideLeaveDto } from './dto/decide-leave.dto';
import { LeaveRequestsService } from './leave-requests.service';
import { NotificationEventsService } from '../notifications/notification-events.service';

@ApiTags('leave-requests')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('leave-requests')
export class LeaveRequestsController {
  constructor(
    private readonly leaveRequestsService: LeaveRequestsService,
    private readonly auditService: AuditService,
    private readonly notificationEvents: NotificationEventsService,
  ) {}

  @Post()
  @RequirePermissions('leave-requests:apply')
  async apply(@Body() dto: ApplyLeaveDto, @CurrentUser() currentUser: User) {
    const leaveRequest = await this.leaveRequestsService.apply(
      currentUser.id,
      dto,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'LEAVE_REQUESTED',
      entityType: 'LeaveRequest',
      entityId: leaveRequest.id,
    });
    void this.notificationEvents.leaveRequested(leaveRequest.id);
    return leaveRequest;
  }

  @Get()
  @RequirePermissions('leave-requests:read')
  list(
    @Query('employeeId', new ParseUUIDPipe({ optional: true }))
    employeeId?: string,
    @Query('status', new ParseEnumPipe(LeaveStatus, { optional: true }))
    status?: LeaveStatus,
    @Query('page', new ParseIntPipe({ optional: true })) page?: number,
    @Query('limit', new ParseIntPipe({ optional: true })) limit?: number,
  ) {
    return this.leaveRequestsService.list(employeeId, status, { page, limit });
  }

  @Get('me')
  @RequirePermissions('leave-requests:apply')
  listMine(@CurrentUser() currentUser: User) {
    return this.leaveRequestsService.listMine(currentUser.id);
  }

  @Get('pending-approvals')
  @RequirePermissions('leave-requests:approve')
  pendingApprovals() {
    return this.leaveRequestsService.pendingApprovals();
  }

  @Get(':id')
  @RequirePermissions('leave-requests:read')
  get(@Param('id', ParseUUIDPipe) id: string) {
    return this.leaveRequestsService.get(id);
  }

  @Patch(':id/cancel')
  @RequirePermissions('leave-requests:cancel')
  async cancel(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() currentUser: User,
  ) {
    const leaveRequest = await this.leaveRequestsService.cancel(
      id,
      currentUser.id,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'LEAVE_CANCELLED',
      entityType: 'LeaveRequest',
      entityId: id,
    });
    return leaveRequest;
  }

  @Post(':id/approve')
  @RequirePermissions('leave-requests:approve')
  async approve(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: DecideLeaveDto,
    @CurrentUser() currentUser: User,
  ) {
    const leaveRequest = await this.leaveRequestsService.approve(
      id,
      currentUser.id,
      dto,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'LEAVE_APPROVED',
      entityType: 'LeaveRequest',
      entityId: id,
    });
    void this.notificationEvents.leaveDecided(id, 'APPROVED', dto.comments);
    return leaveRequest;
  }

  @Post(':id/reject')
  @RequirePermissions('leave-requests:approve')
  async reject(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: DecideLeaveDto,
    @CurrentUser() currentUser: User,
  ) {
    const leaveRequest = await this.leaveRequestsService.reject(
      id,
      currentUser.id,
      dto,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'LEAVE_REJECTED',
      entityType: 'LeaveRequest',
      entityId: id,
    });
    void this.notificationEvents.leaveDecided(id, 'REJECTED', dto.comments);
    return leaveRequest;
  }

  @Post(':id/send-back')
  @RequirePermissions('leave-requests:approve')
  async sendBack(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: DecideLeaveDto,
    @CurrentUser() currentUser: User,
  ) {
    const leaveRequest = await this.leaveRequestsService.sendBack(
      id,
      currentUser.id,
      dto,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'LEAVE_SENT_BACK',
      entityType: 'LeaveRequest',
      entityId: id,
    });
    void this.notificationEvents.leaveDecided(id, 'SENT_BACK', dto.comments);
    return leaveRequest;
  }
}
