import { Module } from '@nestjs/common';
import { ProjectAccessService } from './project-access.service';
import { ProjectSheetService } from './project-sheet.service';
import { ProjectMembersController } from './project-members.controller';
import { ProjectMembersService } from './project-members.service';
import { ProjectsController } from './projects.controller';
import { ProjectsService } from './projects.service';

@Module({
  controllers: [ProjectsController, ProjectMembersController],
  providers: [
    ProjectsService,
    ProjectMembersService,
    ProjectAccessService,
    ProjectSheetService,
  ],
  exports: [ProjectAccessService, ProjectsService],
})
export class ProjectsModule {}
