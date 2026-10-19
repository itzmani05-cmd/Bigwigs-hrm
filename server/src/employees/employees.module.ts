import { Module } from '@nestjs/common';
import { ChecklistsModule } from '../checklists/checklists.module';
import { DocumentsController } from './documents.controller';
import { DocumentsService } from './documents.service';
import { EmployeeAccessService } from './employee-access.service';
import { EmergencyContactsController } from './emergency-contacts.controller';
import { EmergencyContactsService } from './emergency-contacts.service';
import { EmployeeTeamController } from './employee-team.controller';
import { EmployeeTeamService } from './employee-team.service';
import { EmployeePhotoController } from './employee-photo.controller';
import { EmployeePhotoService } from './employee-photo.service';
import { EmployeesController } from './employees.controller';
import { EmployeesService } from './employees.service';
import { PersonalInfoController } from './personal-info.controller';
import { PersonalInfoService } from './personal-info.service';

@Module({
  imports: [ChecklistsModule],
  controllers: [
    EmployeesController,
    PersonalInfoController,
    EmergencyContactsController,
    DocumentsController,
    EmployeePhotoController,
    EmployeeTeamController,
  ],
  providers: [
    EmployeesService,
    PersonalInfoService,
    EmergencyContactsService,
    DocumentsService,
    EmployeeAccessService,
    EmployeePhotoService,
    EmployeeTeamService,
  ],
  exports: [EmployeesService, EmployeeAccessService],
})
export class EmployeesModule {}
