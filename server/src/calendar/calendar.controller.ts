import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { CalendarService } from './calendar.service';
import { CalendarQueryDto } from './dto/calendar-query.dto';

@ApiTags('calendar')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller()
export class CalendarController {
  constructor(private readonly calendarService: CalendarService) {}

  @Get('calendar')
  @RequirePermissions('calendar:read')
  getCombined(@Query() query: CalendarQueryDto) {
    return this.calendarService.getCombined(query);
  }

  @Get('calendar/birthdays')
  @RequirePermissions('calendar:read')
  getBirthdays() {
    return this.calendarService.getBirthdays();
  }

  @Get('employees/:employeeId/calendar')
  @RequirePermissions('calendar:read')
  getForEmployee(
    @Param('employeeId') employeeId: string,
    @Query() query: CalendarQueryDto,
  ) {
    return this.calendarService.getForEmployee(employeeId, query);
  }
}
