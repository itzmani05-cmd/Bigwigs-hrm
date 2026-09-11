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
import { CreateProjectTargetDto } from './dto/create-project-target.dto';
import { UpdateProjectTargetDto } from './dto/update-project-target.dto';
import { ProjectTargetsService } from './project-targets.service';

@ApiTags('project-targets')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('projects/:projectId/targets')
export class ProjectTargetsController {
  constructor(
    private readonly targetsService: ProjectTargetsService,
    private readonly auditService: AuditService,
  ) {}

  @Get()
  @RequirePermissions('project-targets:read')
  list(
    @Param('projectId') projectId: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.targetsService.list(projectId, currentUser.id);
  }

  @Post()
  @RequirePermissions('project-targets:create')
  async create(
    @Param('projectId') projectId: string,
    @Body() dto: CreateProjectTargetDto,
    @CurrentUser() currentUser: User,
  ) {
    const target = await this.targetsService.create(
      projectId,
      dto,
      currentUser.id,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'PROJECT_TARGET_CREATED',
      entityType: 'Project',
      entityId: projectId,
      metadata: { targetId: target.id },
    });
    return target;
  }

  @Patch(':targetId')
  @RequirePermissions('project-targets:update')
  async update(
    @Param('projectId') projectId: string,
    @Param('targetId') targetId: string,
    @Body() dto: UpdateProjectTargetDto,
    @CurrentUser() currentUser: User,
  ) {
    const target = await this.targetsService.update(
      projectId,
      targetId,
      dto,
      currentUser.id,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'PROJECT_TARGET_UPDATED',
      entityType: 'Project',
      entityId: projectId,
      metadata: { targetId },
    });
    return target;
  }

  @Delete(':targetId')
  @RequirePermissions('project-targets:delete')
  async remove(
    @Param('projectId') projectId: string,
    @Param('targetId') targetId: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.targetsService.remove(projectId, targetId, currentUser.id);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'PROJECT_TARGET_DELETED',
      entityType: 'Project',
      entityId: projectId,
      metadata: { targetId },
    });
    return { message: 'Target deleted' };
  }
}
