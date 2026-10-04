import { Controller, Get, Query, Res, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { AuditService } from '../../audit/audit.service';
import { CurrentUser } from '../../auth/current-user.decorator';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';
import type { User } from '../../../generated/prisma/client';
import { PermissionsGuard } from '../../rbac/permissions.guard';
import { RequirePermissions } from '../../rbac/require-permissions.decorator';
import { todayKey } from '../billing.util';
import { BillingReportsService } from './billing-reports.service';
import {
  ExportBillingReportDto,
  QueryBillingReportDto,
  QueryUpcomingDuesDto,
} from './dto/query-billing-report.dto';

/** Date ranges are inclusive YYYY-MM-DD; without them a report covers the current month. */
@ApiTags('billing-reports')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@RequirePermissions('billing-reports:read')
@Controller('billing/reports')
export class BillingReportsController {
  constructor(
    private readonly reportsService: BillingReportsService,
    private readonly auditService: AuditService,
  ) {}

  @Get('overview')
  overview() {
    return this.reportsService.overview();
  }

  @Get('summary')
  summary(@Query() query: QueryBillingReportDto) {
    return this.reportsService.summary(query);
  }

  @Get('revenue-trend')
  trend(@Query() query: QueryBillingReportDto) {
    return this.reportsService.trend(query);
  }

  @Get('status-breakdown')
  statusBreakdown(@Query() query: QueryBillingReportDto) {
    return this.reportsService.statusBreakdown(query);
  }

  @Get('revenue-by-client')
  byClient(@Query() query: QueryBillingReportDto) {
    return this.reportsService.byClient(query);
  }

  @Get('revenue-by-project')
  byProject(@Query() query: QueryBillingReportDto) {
    return this.reportsService.byProject(query);
  }

  @Get('aging')
  aging(@Query() query: QueryBillingReportDto) {
    return this.reportsService.aging(query);
  }

  @Get('upcoming-dues')
  upcomingDues(@Query() query: QueryUpcomingDuesDto) {
    return this.reportsService.upcomingDues(query);
  }

  @Get('export')
  async export(
    @Query() query: ExportBillingReportDto,
    @CurrentUser() currentUser: User,
    @Res({ passthrough: true }) res: Response,
  ) {
    const csv = await this.reportsService.exportCsv(query);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'BILLING_REPORT_EXPORTED',
      entityType: 'BillingReport',
      metadata: { ...query },
    });
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="billing-${query.type}-${todayKey()}.csv"`,
    );
    return csv;
  }
}
