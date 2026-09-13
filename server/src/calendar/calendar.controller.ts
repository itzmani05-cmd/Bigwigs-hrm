import { Controller, Get, Param, Query, Res, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { CalendarPdfService } from './calendar-pdf.service';
import { CalendarService } from './calendar.service';
import { CalendarDownloadQueryDto } from './dto/calendar-download-query.dto';
import { CalendarQueryDto } from './dto/calendar-query.dto';

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

@ApiTags('calendar')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller()
export class CalendarController {
  constructor(
    private readonly calendarService: CalendarService,
    private readonly calendarPdfService: CalendarPdfService,
  ) {}

  @Get('calendar')
  @RequirePermissions('calendar:read')
  getCombined(@Query() query: CalendarQueryDto) {
    return this.calendarService.getCombined(query);
  }

  @Get('employees/:employeeId/calendar')
  @RequirePermissions('calendar:read')
  getForEmployee(
    @Param('employeeId') employeeId: string,
    @Query() query: CalendarQueryDto,
  ) {
    return this.calendarService.getForEmployee(employeeId, query);
  }

  @Get('calendar/download/month')
  @RequirePermissions('calendar:download')
  async downloadMonth(
    @Query() query: CalendarDownloadQueryDto,
    @Res() res: Response,
  ) {
    const month = query.month ?? new Date().getMonth() + 1;
    const buffer = await this.calendarPdfService.generateMonthPdf(
      query.year,
      month,
    );
    const fileName = `${MONTH_NAMES[month - 1]}_${query.year}_Calendar.pdf`;
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
    res.send(buffer);
  }

  @Get('calendar/download/year')
  @RequirePermissions('calendar:download')
  async downloadYear(
    @Query() query: CalendarDownloadQueryDto,
    @Res() res: Response,
  ) {
    const buffer = await this.calendarPdfService.generateYearPdf(query.year);
    const fileName = `Calendar_${query.year}.pdf`;
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
    res.send(buffer);
  }
}
