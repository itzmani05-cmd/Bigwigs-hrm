import { Module } from '@nestjs/common';
import { MyTeamModule } from '../my-team/my-team.module';
import { CalendarController } from './calendar.controller';
import { CalendarService } from './calendar.service';
import { EventsController } from './events.controller';
import { EventsService } from './events.service';
import { HolidaysController } from './holidays.controller';
import { HolidaysService } from './holidays.service';

@Module({
  imports: [MyTeamModule],
  controllers: [HolidaysController, EventsController, CalendarController],
  providers: [HolidaysService, EventsService, CalendarService],
})
export class CalendarModule {}
