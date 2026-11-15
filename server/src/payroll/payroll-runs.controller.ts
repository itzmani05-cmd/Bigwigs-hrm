import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  Res,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Max, Min } from 'class-validator';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import {
  CreateAdjustmentDto,
  CreatePayrollRunDto,
  FailPaymentDto,
  FinalizePayrollRunDto,
  MarkPaymentsPaidDto,
  PublishPayslipsDto,
  QueryPayrollItemsDto,
  QueryPayrollRunsDto,
  UpdatePayrollRunDto,
} from './dto/payroll-run.dto';
import { PayrollAnalyticsService } from './payroll-analytics.service';
import { PayrollOverviewService } from './payroll-overview.service';
import { PayrollRunsService } from './payroll-runs.service';
import {
  PAYROLL_APPROVE,
  PAYROLL_PROCESS,
  PAYROLL_READ,
} from './payroll.permissions';
import { NotificationEventsService } from '../notifications/notification-events.service';

class OverviewQueryDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(12)
  month?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(2000)
  @Max(2100)
  year?: number;
}

@ApiTags('payroll-runs')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('payroll')
export class PayrollRunsController {
  constructor(
    private readonly runs: PayrollRunsService,
    private readonly overview: PayrollOverviewService,
    private readonly analytics: PayrollAnalyticsService,
    private readonly notificationEvents: NotificationEventsService,
  ) {}

  @Get('overview')
  @RequirePermissions(PAYROLL_READ)
  getOverview(@Query() query: OverviewQueryDto) {
    return this.overview.get(query.month, query.year);
  }

  @Get('analytics')
  @RequirePermissions(PAYROLL_READ)
  getAnalytics(@Query() query: OverviewQueryDto) {
    const now = new Date();
    return this.analytics.get(
      query.month ?? now.getUTCMonth() + 1,
      query.year ?? now.getUTCFullYear(),
    );
  }

  @Get('runs')
  @RequirePermissions(PAYROLL_READ)
  list(@Query() query: QueryPayrollRunsDto) {
    return this.runs.list(query);
  }

  @Get('runs/:id')
  @RequirePermissions(PAYROLL_READ)
  get(@Param('id', ParseUUIDPipe) id: string) {
    return this.runs.get(id);
  }

  @Get('runs/:id/export')
  @RequirePermissions(PAYROLL_READ)
  async export(@Param('id', ParseUUIDPipe) id: string, @Res() res: Response) {
    const { csv, fileName } = await this.runs.exportCsv(id);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
    res.send(`﻿${csv}`); // BOM so Excel reads UTF-8 correctly
  }

  @Get('runs/:id/items')
  @RequirePermissions(PAYROLL_READ)
  items(
    @Param('id', ParseUUIDPipe) id: string,
    @Query() query: QueryPayrollItemsDto,
  ) {
    return this.runs.items(id, query);
  }

  @Get('runs/:id/items/:itemId')
  @RequirePermissions(PAYROLL_READ)
  item(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('itemId', ParseUUIDPipe) itemId: string,
  ) {
    return this.runs.item(id, itemId);
  }

  @Post('runs')
  @RequirePermissions(PAYROLL_PROCESS)
  create(@Body() dto: CreatePayrollRunDto, @CurrentUser() user: User) {
    return this.runs.create(dto, user.id);
  }

  @Patch('runs/:id')
  @RequirePermissions(PAYROLL_PROCESS)
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdatePayrollRunDto,
    @CurrentUser() user: User,
  ) {
    return this.runs.update(id, dto, user.id);
  }

  @Delete('runs/:id')
  @HttpCode(204)
  @RequirePermissions(PAYROLL_PROCESS)
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.runs.remove(id);
  }

  @Post('runs/:id/calculate')
  @RequirePermissions(PAYROLL_PROCESS)
  calculate(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: User) {
    return this.runs.calculate(id, user.id);
  }

  @Post('runs/:id/cancel')
  @RequirePermissions(PAYROLL_PROCESS)
  cancel(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: User) {
    return this.runs.cancel(id, user.id);
  }

  @Post('runs/:id/approve')
  @RequirePermissions(PAYROLL_APPROVE)
  approve(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: User) {
    return this.runs.approve(id, user.id);
  }

  @Post('runs/:id/reopen')
  @RequirePermissions(PAYROLL_APPROVE)
  reopen(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: User) {
    return this.runs.reopen(id, user.id);
  }

  @Post('runs/:id/finalize')
  @RequirePermissions(PAYROLL_APPROVE)
  finalize(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: FinalizePayrollRunDto,
    @CurrentUser() user: User,
  ) {
    return this.runs.finalize(id, dto.paymentMethod, user.id);
  }

  // --- Items ----------------------------------------------------------------

  @Post('runs/:id/items/:itemId/hold')
  @RequirePermissions(PAYROLL_PROCESS)
  hold(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('itemId', ParseUUIDPipe) itemId: string,
  ) {
    return this.runs.hold(id, itemId);
  }

  @Post('runs/:id/items/:itemId/release')
  @RequirePermissions(PAYROLL_PROCESS)
  release(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('itemId', ParseUUIDPipe) itemId: string,
    @CurrentUser() user: User,
  ) {
    return this.runs.release(id, itemId, user.id);
  }

  @Post('runs/:id/items/:itemId/adjustments')
  @RequirePermissions(PAYROLL_PROCESS)
  addAdjustment(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('itemId', ParseUUIDPipe) itemId: string,
    @Body() dto: CreateAdjustmentDto,
    @CurrentUser() user: User,
  ) {
    return this.runs.addAdjustment(id, itemId, dto, user.id);
  }

  @Delete('runs/:id/items/:itemId/adjustments/:adjustmentId')
  @RequirePermissions(PAYROLL_PROCESS)
  removeAdjustment(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('itemId', ParseUUIDPipe) itemId: string,
    @Param('adjustmentId', ParseUUIDPipe) adjustmentId: string,
    @CurrentUser() user: User,
  ) {
    return this.runs.removeAdjustment(id, itemId, adjustmentId, user.id);
  }

  // --- Payments & payslips --------------------------------------------------

  @Post('runs/:id/payments/mark-paid')
  @RequirePermissions(PAYROLL_APPROVE)
  markPaid(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: MarkPaymentsPaidDto,
    @CurrentUser() user: User,
  ) {
    return this.runs.markPaid(id, dto, user.id);
  }

  @Post('runs/:id/payments/:paymentId/fail')
  @RequirePermissions(PAYROLL_APPROVE)
  async failPayment(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('paymentId', ParseUUIDPipe) paymentId: string,
    @Body() dto: FailPaymentDto,
    @CurrentUser() user: User,
  ) {
    const run = await this.runs.failPayment(id, paymentId, dto.reason, user.id);
    void this.notificationEvents.paymentFailed(paymentId, dto.reason);
    return run;
  }

  @Post('runs/:id/payslips/publish')
  @RequirePermissions(PAYROLL_APPROVE)
  async publishPayslips(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: PublishPayslipsDto,
    @CurrentUser() user: User,
  ) {
    const result = await this.runs.publishPayslips(
      id,
      dto.payrollItemIds,
      user.id,
    );
    void this.notificationEvents.payslipsPublished(id);
    return result;
  }
}
