import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { User } from '../../generated/prisma/client';
import { AuditService } from '../audit/audit.service';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import {
  ApplyRotationDto,
  BulkAssignDto,
  CreateRotationDto,
  CreateShiftRequestDto,
  DecideShiftRequestDto,
  PartnerResponseDto,
  UpdateRotationDto,
} from './dto/shift-planner.dto';
import { ShiftAssignmentsService } from './shift-assignments.service';
import { ShiftRequestsService } from './shift-requests.service';
import { ShiftRotationsService } from './shift-rotations.service';

/**
 * Planning many people at once (bulk assignment, weekly rotations) and the
 * request/approval flow for individual changes and swaps.
 */
@ApiTags('shift-planner')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller()
export class ShiftPlannerController {
  constructor(
    private readonly assignments: ShiftAssignmentsService,
    private readonly rotations: ShiftRotationsService,
    private readonly requests: ShiftRequestsService,
    private readonly audit: AuditService,
  ) {}

  // ---- bulk assignment -------------------------------------------------

  @Post('shift-assignments/bulk')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('shifts:update')
  async bulkAssign(@Body() dto: BulkAssignDto, @CurrentUser() user: User) {
    const results = await this.assignments.assignMany(
      dto.employeeIds,
      {
        shiftId: dto.shiftId,
        effectiveFrom: dto.effectiveFrom,
        effectiveTo: dto.effectiveTo,
        reason: dto.reason,
      },
      user.id,
    );
    await this.audit.log({
      actorId: user.id,
      action: 'SHIFT_BULK_ASSIGNED',
      entityType: 'Shift',
      entityId: dto.shiftId,
      metadata: {
        employees: dto.employeeIds.length,
        failed: results.filter((r) => !r.ok).length,
        effectiveFrom: dto.effectiveFrom,
        effectiveTo: dto.effectiveTo ?? null,
      },
    });
    return { results };
  }

  // ---- weekly rotations ------------------------------------------------

  @Get('shift-rotations')
  @RequirePermissions('shifts:read')
  listRotations() {
    return this.rotations.list();
  }

  @Post('shift-rotations')
  @RequirePermissions('shifts:update')
  createRotation(@Body() dto: CreateRotationDto, @CurrentUser() user: User) {
    return this.rotations.create(dto, user.id);
  }

  @Patch('shift-rotations/:id')
  @RequirePermissions('shifts:update')
  updateRotation(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateRotationDto,
  ) {
    return this.rotations.update(id, dto);
  }

  @Delete('shift-rotations/:id')
  @RequirePermissions('shifts:update')
  async removeRotation(@Param('id', ParseUUIDPipe) id: string) {
    await this.rotations.remove(id);
    return { message: 'Rotation deleted' };
  }

  @Post('shift-rotations/:id/apply')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('shifts:update')
  async applyRotation(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: ApplyRotationDto,
    @CurrentUser() user: User,
  ) {
    const results = await this.assignments.applyRotation(
      id,
      {
        employeeIds: dto.employeeIds,
        startDate: dto.startDate,
        weeks: dto.weeks,
        startWeek: dto.startWeek ?? 0,
      },
      user.id,
    );
    await this.audit.log({
      actorId: user.id,
      action: 'SHIFT_ROTATION_APPLIED',
      entityType: 'ShiftRotation',
      entityId: id,
      metadata: {
        employees: dto.employeeIds.length,
        failed: results.filter((r) => !r.ok).length,
        startDate: dto.startDate,
        weeks: dto.weeks,
      },
    });
    return { results };
  }

  // ---- own schedule ----------------------------------------------------

  @Get('shift-assignments/mine')
  mySchedule(@CurrentUser() user: User) {
    return this.assignments.mySchedule(user.id);
  }

  // ---- change and swap requests ---------------------------------------

  @Get('shift-requests/shifts')
  shifts() {
    return this.requests.activeShifts();
  }

  @Get('shift-requests/colleagues')
  colleagues(@CurrentUser() user: User) {
    return this.requests.colleagues(user.id);
  }

  @Get('shift-requests/mine')
  myRequests(@CurrentUser() user: User) {
    return this.requests.listMine(user.id);
  }

  @Get('shift-requests/approvals')
  approvals(@CurrentUser() user: User) {
    return this.requests.listForApproval(user.id);
  }

  @Post('shift-requests')
  createRequest(@Body() dto: CreateShiftRequestDto, @CurrentUser() user: User) {
    return this.requests.create(user.id, dto);
  }

  @Post('shift-requests/:id/partner')
  @HttpCode(HttpStatus.OK)
  respondToSwap(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: PartnerResponseDto,
    @CurrentUser() user: User,
  ) {
    return this.requests.respondAsPartner(user.id, id, dto.accept);
  }

  @Post('shift-requests/:id/decision')
  @HttpCode(HttpStatus.OK)
  async decide(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: DecideShiftRequestDto,
    @CurrentUser() user: User,
  ) {
    const result = await this.requests.decide(
      user.id,
      id,
      dto.approve,
      dto.note,
    );
    await this.audit.log({
      actorId: user.id,
      action: dto.approve ? 'SHIFT_REQUEST_APPROVED' : 'SHIFT_REQUEST_REJECTED',
      entityType: 'ShiftChangeRequest',
      entityId: id,
    });
    return result;
  }

  @Post('shift-requests/:id/cancel')
  @HttpCode(HttpStatus.OK)
  cancelRequest(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: User,
  ) {
    return this.requests.cancel(user.id, id);
  }
}
