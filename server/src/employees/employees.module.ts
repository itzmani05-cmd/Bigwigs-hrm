import { Module } from '@nestjs/common';
import { ChecklistsModule } from '../checklists/checklists.module';
import { ShiftAssignmentsModule } from '../shift-assignments/shift-assignments.module';
import { DocumentsController } from './documents.controller';
import { DocumentsService } from './documents.service';
import { EmployeeAccessService } from './employee-access.service';
import { EmergencyContactsController } from './emergency-contacts.controller';
import { EmergencyContactsService } from './emergency-contacts.service';
import { EmployeeTimelineController } from './employee-timeline.controller';
import { EmployeeTimelineService } from './employee-timeline.service';
import { EmployeeProjectsController } from './employee-projects.controller';
import { EmployeeProjectsService } from './employee-projects.service';
import { EmployeeSetupController } from './employee-setup.controller';
import { EmployeeSetupService } from './employee-setup.service';
import { EmployeeTeamController } from './employee-team.controller';
import { EmployeeTeamService } from './employee-team.service';
import { EmployeePhotoController } from './employee-photo.controller';
import { EmployeePhotoService } from './employee-photo.service';
import { EmployeesController } from './employees.controller';
import { EmployeesService } from './employees.service';
import { PersonalInfoController } from './personal-info.controller';
import { PersonalInfoService } from './personal-info.service';

@Module({
  imports: [ChecklistsModule, ShiftAssignmentsModule],
  controllers: [
    EmployeesController,
    PersonalInfoController,
    EmergencyContactsController,
    DocumentsController,
    EmployeePhotoController,
    EmployeeTeamController,
    EmployeeProjectsController,
    EmployeeTimelineController,
    EmployeeSetupController,
  ],
  providers: [
    EmployeesService,
    PersonalInfoService,
    EmergencyContactsService,
    DocumentsService,
    EmployeeAccessService,
    EmployeePhotoService,
    EmployeeTeamService,
    EmployeeProjectsService,
    EmployeeTimelineService,
    EmployeeSetupService,
  ],
  exports: [EmployeesService, EmployeeAccessService],
})
export class EmployeesModule {}
