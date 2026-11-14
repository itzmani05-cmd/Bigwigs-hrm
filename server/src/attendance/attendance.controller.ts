import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AuditService } from '../audit/audit.service';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { AttendanceService } from './attendance.service';
import { CorrectAttendanceDto } from './dto/correct-attendance.dto';
import { MarkAttendanceDto } from './dto/mark-attendance.dto';
import { AttendanceReportQueryDto } from './dto/attendance-report.dto';
import { DailySummaryQueryDto } from './dto/daily-summary.dto';
import { QueryAttendanceDto } from './dto/query-attendance.dto';

@ApiTags('attendance')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('attendance')
export class AttendanceController {
  constructor(
    private readonly attendanceService: AttendanceService,
    private readonly auditService: AuditService,
  ) {}

  @Get()
  @RequirePermissions('attendance:read')
  list(@Query() query: QueryAttendanceDto, @CurrentUser() currentUser: User) {
    return this.attendanceService.list(query, currentUser.id);
  }

  @Get('report')
  @RequirePermissions('attendance:read')
  report(
    @Query() query: AttendanceReportQueryDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.attendanceService.report(query, currentUser.id);
  }

  @Get('daily-summary')
  @RequirePermissions('attendance:read')
  dailySummary(
    @Query() query: DailySummaryQueryDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.attendanceService.dailySummary(query, currentUser.id);
  }

  @Post('check-in')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('attendance:check-in')
  async checkIn(@CurrentUser() currentUser: User) {
    const attendance = await this.attendanceService.checkIn(currentUser.id);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'ATTENDANCE_CHECKED_IN',
      entityType: 'Attendance',
      entityId: attendance.id,
    });
    return attendance;
  }

  @Post('check-out')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('attendance:check-out')
  async checkOut(@CurrentUser() currentUser: User) {
    const attendance = await this.attendanceService.checkOut(currentUser.id);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'ATTENDANCE_CHECKED_OUT',
      entityType: 'Attendance',
      entityId: attendance.id,
    });
    return attendance;
  }

  @Post('manual')
  @RequirePermissions('attendance:correct')
  async markForEmployee(
    @Body() dto: MarkAttendanceDto,
    @CurrentUser() currentUser: User,
  ) {
    const attendance = await this.attendanceService.markForEmployee(
      dto,
      currentUser.id,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'ATTENDANCE_MARKED',
      entityType: 'Attendance',
      entityId: attendance.id,
      metadata: {
        reason: dto.reason,
        employeeId: dto.employeeId,
        checkInAt: attendance.checkInAt,
        checkOutAt: attendance.checkOutAt,
        status: attendance.status,
      },
    });
    return attendance;
  }

  @Get(':attendanceId')
  @RequirePermissions('attendance:read')
  get(
    @Param('attendanceId', ParseUUIDPipe) attendanceId: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.attendanceService.get(attendanceId, currentUser.id);
  }

  @Patch(':attendanceId')
  @RequirePermissions('attendance:correct')
  async update(
    @Param('attendanceId', ParseUUIDPipe) attendanceId: string,
    @Body() dto: CorrectAttendanceDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.correctAndAudit(attendanceId, dto, currentUser);
  }

  @Post(':attendanceId/correct')
  @RequirePermissions('attendance:correct')
  async correctAttendance(
    @Param('attendanceId', ParseUUIDPipe) attendanceId: string,
    @Body() dto: CorrectAttendanceDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.correctAndAudit(attendanceId, dto, currentUser);
  }

  private async correctAndAudit(
    attendanceId: string,
    dto: CorrectAttendanceDto,
    currentUser: User,
  ) {
    const before = await this.attendanceService.get(
      attendanceId,
      currentUser.id,
    );
    const attendance = await this.attendanceService.correct(
      attendanceId,
      dto,
      currentUser.id,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'ATTENDANCE_CORRECTED',
      entityType: 'Attendance',
      entityId: attendanceId,
      metadata: {
        reason: dto.reason,
        before: {
          checkInAt: before.checkInAt,
          checkOutAt: before.checkOutAt,
          status: before.status,
        },
        after: {
          checkInAt: attendance.checkInAt,
          checkOutAt: attendance.checkOutAt,
          status: attendance.status,
        },
      },
    });
    return attendance;
  }
}
