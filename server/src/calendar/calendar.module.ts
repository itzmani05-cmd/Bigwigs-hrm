import { Module } from '@nestjs/common';
import { CalendarController } from './calendar.controller';
import { CalendarPdfService } from './calendar-pdf.service';
import { CalendarService } from './calendar.service';
import { EventsController } from './events.controller';
import { EventsService } from './events.service';
import { HolidaysController } from './holidays.controller';
import { HolidaysService } from './holidays.service';

@Module({
  controllers: [HolidaysController, EventsController, CalendarController],
  providers: [
    HolidaysService,
    EventsService,
    CalendarService,
    CalendarPdfService,
  ],
})
export class CalendarModule {}
