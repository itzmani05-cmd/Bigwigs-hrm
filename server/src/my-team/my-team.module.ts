import { Module } from '@nestjs/common';
import { ShiftAssignmentsModule } from '../shift-assignments/shift-assignments.module';
import { MyTeamController } from './my-team.controller';
import { MyTeamService } from './my-team.service';

@Module({
  imports: [ShiftAssignmentsModule],
  controllers: [MyTeamController],
  providers: [MyTeamService],
  exports: [MyTeamService],
})
export class MyTeamModule {}
