import { Module } from '@nestjs/common';
import { DepartmentsController } from './departments.controller';
import { DepartmentsService } from './departments.service';
import { DesignationsController } from './designations.controller';
import { DesignationsService } from './designations.service';
import { ShiftsController } from './shifts.controller';
import { ShiftsService } from './shifts.service';
import { TeamsController } from './teams.controller';
import { TeamsService } from './teams.service';

@Module({
  controllers: [
    DepartmentsController,
    DesignationsController,
    TeamsController,
    ShiftsController,
  ],
  providers: [
    DepartmentsService,
    DesignationsService,
    TeamsService,
    ShiftsService,
  ],
  exports: [
    DepartmentsService,
    DesignationsService,
    TeamsService,
    ShiftsService,
  ],
})
export class OrganizationModule {}
