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
import { AddProjectMemberDto } from './dto/add-project-member.dto';
import { UpdateProjectMemberDto } from './dto/update-project-member.dto';
import { ProjectMembersService } from './project-members.service';

@ApiTags('project-members')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('projects/:projectId/members')
export class ProjectMembersController {
  constructor(
    private readonly membersService: ProjectMembersService,
    private readonly auditService: AuditService,
  ) {}

  @Get()
  @RequirePermissions('project-members:read')
  list(
    @Param('projectId', ParseUUIDPipe) projectId: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.membersService.list(projectId, currentUser.id);
  }

  @Post()
  @RequirePermissions('project-members:manage')
  async add(
    @Param('projectId', ParseUUIDPipe) projectId: string,
    @Body() dto: AddProjectMemberDto,
    @CurrentUser() currentUser: User,
  ) {
    const member = await this.membersService.add(
      projectId,
      dto,
      currentUser.id,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'PROJECT_MEMBER_ADDED',
      entityType: 'Project',
      entityId: projectId,
      metadata: { employeeId: dto.employeeId, role: member.role },
    });
    return member;
  }

  @Patch(':memberId')
  @RequirePermissions('project-members:manage')
  async updateRole(
    @Param('projectId', ParseUUIDPipe) projectId: string,
    @Param('memberId', ParseUUIDPipe) memberId: string,
    @Body() dto: UpdateProjectMemberDto,
    @CurrentUser() currentUser: User,
  ) {
    const member = await this.membersService.updateRole(
      projectId,
      memberId,
      dto,
      currentUser.id,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'PROJECT_MEMBER_ROLE_UPDATED',
      entityType: 'Project',
      entityId: projectId,
      metadata: { memberId, role: dto.role },
    });
    return member;
  }

  @Delete(':memberId')
  @RequirePermissions('project-members:manage')
  async remove(
    @Param('projectId', ParseUUIDPipe) projectId: string,
    @Param('memberId', ParseUUIDPipe) memberId: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.membersService.remove(projectId, memberId, currentUser.id);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'PROJECT_MEMBER_REMOVED',
      entityType: 'Project',
      entityId: projectId,
      metadata: { memberId },
    });
    return { message: 'Member removed from project' };
  }
}
