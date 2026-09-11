import { Module } from '@nestjs/common';
import { DocumentsController } from './documents.controller';
import { DocumentsService } from './documents.service';
import { EmergencyContactsController } from './emergency-contacts.controller';
import { EmergencyContactsService } from './emergency-contacts.service';
import { EmployeesController } from './employees.controller';
import { EmployeesService } from './employees.service';
import { PersonalInfoController } from './personal-info.controller';
import { PersonalInfoService } from './personal-info.service';

@Module({
  controllers: [
    EmployeesController,
    PersonalInfoController,
    EmergencyContactsController,
    DocumentsController,
  ],
  providers: [
    EmployeesService,
    PersonalInfoService,
    EmergencyContactsService,
    DocumentsService,
  ],
  exports: [EmployeesService],
})
export class EmployeesModule {}
