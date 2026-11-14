import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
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
import { CreateProjectDto } from './dto/create-project.dto';
import { QueryProjectsDto } from './dto/query-projects.dto';
import { SaveProjectSheetDto } from './dto/save-project-sheet.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { ProjectSheetService } from './project-sheet.service';
import { ProjectsService } from './projects.service';

@ApiTags('projects')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('projects')
export class ProjectsController {
  constructor(
    private readonly projectsService: ProjectsService,
    private readonly auditService: AuditService,
    private readonly sheetService: ProjectSheetService,
  ) {}

  @Get()
  @RequirePermissions('projects:read')
  list(@Query() query: QueryProjectsDto, @CurrentUser() currentUser: User) {
    return this.projectsService.list(query, currentUser.id);
  }

  @Get(':id/summary')
  @RequirePermissions('projects:read')
  summary(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.projectsService.summary(id, currentUser.id);
  }

  @Get(':id/sheet')
  @RequirePermissions('projects:read')
  getSheet(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.sheetService.get(id, currentUser.id);
  }

  @Put(':id/sheet')
  @RequirePermissions('projects:read')
  saveSheet(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: SaveProjectSheetDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.sheetService.save(
      id,
      currentUser.id,
      dto.baseVersion,
      dto.data,
    );
  }

  @Get(':id')
  @RequirePermissions('projects:read')
  get(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.projectsService.get(id, currentUser.id);
  }

  @Post()
  @RequirePermissions('projects:create')
  async create(
    @Body() dto: CreateProjectDto,
    @CurrentUser() currentUser: User,
  ) {
    const project = await this.projectsService.create(dto, currentUser.id);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'PROJECT_CREATED',
      entityType: 'Project',
      entityId: project.id,
    });
    return project;
  }

  @Patch(':id')
  @RequirePermissions('projects:update')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateProjectDto,
    @CurrentUser() currentUser: User,
  ) {
    const project = await this.projectsService.update(id, dto, currentUser.id);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'PROJECT_UPDATED',
      entityType: 'Project',
      entityId: id,
    });
    return project;
  }

  @Delete(':id')
  @RequirePermissions('projects:delete')
  async remove(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.projectsService.remove(id, currentUser.id);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'PROJECT_DELETED',
      entityType: 'Project',
      entityId: id,
    });
    return { message: 'Project deleted' };
  }
}
