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
    await this.rbacService.removeRole(userId, roleId);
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
