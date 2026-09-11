import { Module } from '@nestjs/common';
import { AttendanceModule } from '../attendance/attendance.module';
import { ActivityController } from './activity.controller';
import { ActivityService } from './activity.service';
import { PresenceController } from './presence.controller';

@Module({
  imports: [AttendanceModule],
  controllers: [ActivityController, PresenceController],
  providers: [ActivityService],
})
export class ActivityModule {}
