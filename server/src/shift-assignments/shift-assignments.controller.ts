import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { User } from '../../generated/prisma/client';
import { AuditService } from '../audit/audit.service';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { getCompanyTimeZone, toDateKey } from '../common/timezone.util';
import { AssignShiftDto } from './dto/assign-shift.dto';
import { RosterQueryDto } from './dto/roster-query.dto';
import { ShiftAssignmentsService } from './shift-assignments.service';

@ApiTags('shift-assignments')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller()
export class ShiftAssignmentsController {
  constructor(
    private readonly assignments: ShiftAssignmentsService,
    private readonly audit: AuditService,
  ) {}

  /** Who works this shift on a given day (defaults to today). */
  @Get('shifts/:shiftId/roster')
  @RequirePermissions('shifts:read')
  async roster(
    @Param('shiftId', ParseUUIDPipe) shiftId: string,
    @Query() query: RosterQueryDto,
  ) {
    const day = query.date ?? toDateKey(new Date(), getCompanyTimeZone());
    return {
      date: day,
      employeeIds: await this.assignments.employeeIdsOnShift(shiftId, day),
    };
  }

  @Get('employees/:employeeId/shift-assignments')
  @RequirePermissions('shifts:read')
  history(@Param('employeeId', ParseUUIDPipe) employeeId: string) {
    return this.assignments.history(employeeId);
  }

  @Post('employees/:employeeId/shift-assignments')
  @RequirePermissions('shifts:update')
  async assign(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @Body() dto: AssignShiftDto,
    @CurrentUser() user: User,
  ) {
    const created = await this.assignments.assign(employeeId, dto, user.id);
    await this.audit.log({
      actorId: user.id,
      action: 'SHIFT_ASSIGNED',
      entityType: 'Employee',
      entityId: employeeId,
      metadata: {
        shiftId: dto.shiftId,
        effectiveFrom: dto.effectiveFrom,
        effectiveTo: dto.effectiveTo ?? null,
      },
    });
    return created;
  }

  @Delete('shift-assignments/:id')
  @RequirePermissions('shifts:update')
  async cancel(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: User,
  ) {
    const row = await this.assignments.cancel(id);
    await this.audit.log({
      actorId: user.id,
      action: 'SHIFT_ASSIGNMENT_CANCELLED',
      entityType: 'Employee',
      entityId: row.employeeId,
      metadata: { assignmentId: id },
    });
    return { message: 'Shift change cancelled' };
  }
}
