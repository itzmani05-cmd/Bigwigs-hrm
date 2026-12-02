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
import { NotificationsService } from '../notifications/notifications.service';
import type { User } from '../../generated/prisma/client';
import { ApproveRoleRequestDto } from './dto/approve-role-request.dto';
import { AssignRoleDto } from './dto/assign-role.dto';
import { PermissionsGuard } from './permissions.guard';
import { RbacService } from './rbac.service';
import { RequirePermissions } from './require-permissions.decorator';

@ApiTags('user-roles')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('users/:userId/roles')
export class UserRolesController {
  constructor(
    private readonly rbacService: RbacService,
    private readonly auditService: AuditService,
  ) {}

  @Get()
  @RequirePermissions('user-roles:assign')
  list(@Param('userId', ParseUUIDPipe) userId: string) {
    return this.rbacService.getUserRoles(userId);
  }

  @Post()
  @RequirePermissions('user-roles:assign')
  async assign(
    @Param('userId', ParseUUIDPipe) userId: string,
    @Body() dto: AssignRoleDto,
    @CurrentUser() currentUser: User,
  ) {
    const userRole = await this.rbacService.assignRole(
      userId,
      dto.roleId,
      currentUser.id,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'ROLE_ASSIGNED',
      entityType: 'User',
      entityId: userId,
      metadata: { roleId: dto.roleId },
    });
    return userRole;
  }

  @Delete(':roleId')
  @RequirePermissions('user-roles:remove')
  async remove(
    @Param('userId', ParseUUIDPipe) userId: string,
    @Param('roleId', ParseUUIDPipe) roleId: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.rbacService.removeRole(userId, roleId, currentUser.id);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'ROLE_REMOVED',
      entityType: 'User',
      entityId: userId,
      metadata: { roleId },
    });
    return { message: 'Role removed' };
  }
}

@ApiTags('user-roles')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('users/role-requests')
export class RoleRequestsController {
  constructor(
    private readonly rbacService: RbacService,
    private readonly auditService: AuditService,
    private readonly notifications: NotificationsService,
  ) {}

  @Get()
  @RequirePermissions('employees:create')
  list() {
    return this.rbacService.listRoleRequests();
  }

  @Post(':userId/approve')
  @RequirePermissions('employees:create')
  async approve(
    @Param('userId', ParseUUIDPipe) userId: string,
    @Body() dto: ApproveRoleRequestDto,
    @CurrentUser() currentUser: User,
  ) {
    const { roleId, roleName } = await this.rbacService.approveRoleRequest(
      userId,
      currentUser.id,
      dto,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'ROLE_REQUEST_APPROVED',
      entityType: 'User',
      entityId: userId,
      metadata: { roleId, employeeCode: dto.employeeCode },
    });
    // Confirmation email to the person who signed up. Not awaited: a slow mail server must not
    // keep HR waiting on "Approving…". It never throws.
    void this.notifications.notify([userId], {
      type: 'ROLE_REQUEST_APPROVED',
      title: 'Your account is approved',
      body: `Your account was approved with the ${roleName} role. Log in to set up your account.`,
      link: '/dashboard',
      entityType: 'User',
      entityId: userId,
      email: true,
    });
    return { message: 'Role request approved' };
  }

  @Delete(':userId')
  @RequirePermissions('employees:create')
  async reject(
    @Param('userId', ParseUUIDPipe) userId: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.rbacService.rejectRoleRequest(userId);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'ROLE_REQUEST_REJECTED',
      entityType: 'User',
      entityId: userId,
    });
    return { message: 'Role request rejected' };
  }

  @Delete(':userId/account')
  @RequirePermissions('employees:create')
  async deleteRejected(
    @Param('userId', ParseUUIDPipe) userId: string,
    @CurrentUser() currentUser: User,
  ) {
    const { email } = await this.rbacService.deleteRejectedSignup(userId);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'SIGNUP_DELETED',
      entityType: 'User',
      entityId: userId,
      metadata: { email },
    });
    return { message: 'Sign-up deleted' };
  }
}
