import { Module } from '@nestjs/common';
import { ProjectAccessService } from './project-access.service';
import { ProjectMembersController } from './project-members.controller';
import { ProjectMembersService } from './project-members.service';
import { ProjectTargetsController } from './project-targets.controller';
import { ProjectTargetsService } from './project-targets.service';
import { ProjectsController } from './projects.controller';
import { ProjectsService } from './projects.service';

@Module({
  controllers: [
    ProjectsController,
    ProjectMembersController,
    ProjectTargetsController,
  ],
  providers: [
    ProjectsService,
    ProjectMembersService,
    ProjectTargetsService,
    ProjectAccessService,
  ],
  exports: [ProjectAccessService, ProjectsService],
})
export class ProjectsModule {}
