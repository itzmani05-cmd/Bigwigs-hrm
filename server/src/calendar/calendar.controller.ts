import {
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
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
  getCombined(
    @Query() query: CalendarQueryDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.calendarService.getCombined(currentUser.id, query);
  }

  @Get('calendar/birthdays')
  @RequirePermissions('calendar:read')
  getBirthdays() {
    return this.calendarService.getBirthdays();
  }

  @Get('employees/:employeeId/calendar')
  @RequirePermissions('calendar:read')
  getForEmployee(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @Query() query: CalendarQueryDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.calendarService.getForEmployee(
      currentUser.id,
      employeeId,
      query,
    );
  }
}
