import { Module } from '@nestjs/common';
import { ShiftAssignmentsModule } from '../shift-assignments/shift-assignments.module';
import { AttendanceAccessService } from './attendance-access.service';
import { AttendanceController } from './attendance.controller';
import { AttendanceService } from './attendance.service';
import { EmployeeAttendanceController } from './employee-attendance.controller';

@Module({
  imports: [ShiftAssignmentsModule],
  controllers: [AttendanceController, EmployeeAttendanceController],
  providers: [AttendanceService, AttendanceAccessService],
  exports: [AttendanceService, AttendanceAccessService],
})
export class AttendanceModule {}
