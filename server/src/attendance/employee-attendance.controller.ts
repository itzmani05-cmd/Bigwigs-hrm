import {
  Controller,
  Get,
  Param,
  Query,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { AttendanceService } from './attendance.service';
import { QueryAttendanceDto } from './dto/query-attendance.dto';

@ApiTags('attendance')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('employees/:employeeId/attendance')
export class EmployeeAttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Get()
  @RequirePermissions('attendance:read')
  list(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @Query() query: QueryAttendanceDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.attendanceService.listForEmployee(
      employeeId,
      query,
      currentUser.id,
    );
  }
}
