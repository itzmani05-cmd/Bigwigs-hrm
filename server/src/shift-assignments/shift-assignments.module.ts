import { Module } from '@nestjs/common';
import { ShiftAssignmentsController } from './shift-assignments.controller';
import { ShiftAssignmentsService } from './shift-assignments.service';
import { ShiftPlannerController } from './shift-planner.controller';
import { ShiftRequestsService } from './shift-requests.service';
import { ShiftRotationsService } from './shift-rotations.service';

@Module({
  controllers: [ShiftAssignmentsController, ShiftPlannerController],
  providers: [
    ShiftAssignmentsService,
    ShiftRotationsService,
    ShiftRequestsService,
  ],
  exports: [ShiftAssignmentsService],
})
export class ShiftAssignmentsModule {}
