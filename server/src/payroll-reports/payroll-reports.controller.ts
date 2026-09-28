import { Controller, Get, Query, Res, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { AuditService } from '../audit/audit.service';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { QueryPayrollReportDto } from './dto/query-payroll-report.dto';
import { PayrollReportsService } from './payroll-reports.service';
import {
  PAYROLL_REPORTS_READ_ALL_PERMISSION,
  PAYROLL_REPORTS_READ_PERMISSION,
} from './payroll-report-access.service';
import { BANK_TRANSFER_CSV_COLUMNS } from './reports/bank-transfer.report';
import { CTC_CSV_COLUMNS } from './reports/ctc.report';
import { DEPARTMENT_PAYROLL_CSV_COLUMNS } from './reports/department-payroll.report';
import { EMPLOYEE_LOAN_CSV_COLUMNS } from './reports/employee-loan.report';
import { EMPLOYEE_SALARY_SUMMARY_CSV_COLUMNS } from './reports/employee-salary-summary.report';
import { ESI_REPORT_CSV_COLUMNS } from './reports/esi.report';
import { LEAVE_LOP_CSV_COLUMNS } from './reports/leave-lop.report';
import { PAYROLL_REGISTER_CSV_COLUMNS } from './reports/payroll-register.report';
import { PAYSLIP_CSV_COLUMNS } from './reports/payslip.report';
import { PF_REPORT_CSV_COLUMNS } from './reports/pf.report';
import { PROFESSIONAL_TAX_CSV_COLUMNS } from './reports/professional-tax.report';
import { TDS_CSV_COLUMNS } from './reports/tds.report';
import { toCsv, type CsvColumn } from './util/csv.util';
import { reportFileName } from './util/format.util';

@ApiTags('payroll-reports')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('payroll/reports')
export class PayrollReportsController {
  constructor(
    private readonly reportsService: PayrollReportsService,
    private readonly auditService: AuditService,
  ) {}

  @Get('types')
  @RequirePermissions(PAYROLL_REPORTS_READ_PERMISSION)
  getTypes(@CurrentUser() currentUser: User) {
    return this.reportsService.getReportTypes(currentUser.id);
  }

  @Get('summary')
  @RequirePermissions(PAYROLL_REPORTS_READ_ALL_PERMISSION)
  getSummary(@CurrentUser() currentUser: User) {
    return this.reportsService.getSummary(currentUser.id);
  }

  @Get('payroll-register')
  @RequirePermissions(PAYROLL_REPORTS_READ_ALL_PERMISSION)
  async payrollRegister(
    @Query() query: QueryPayrollReportDto,
    @CurrentUser() currentUser: User,
    @Res() res: Response,
  ) {
    await this.run(
      'payroll-register',
      query,
      currentUser,
      res,
      () => this.reportsService.generatePayrollRegister(query, currentUser.id),
      PAYROLL_REGISTER_CSV_COLUMNS,
    );
  }

  @Get('payslips')
  @RequirePermissions(PAYROLL_REPORTS_READ_PERMISSION)
  async payslips(
    @Query() query: QueryPayrollReportDto,
    @CurrentUser() currentUser: User,
    @Res() res: Response,
  ) {
    await this.run(
      'payslips',
      query,
      currentUser,
      res,
      () => this.reportsService.generatePayslipReport(query, currentUser.id),
      PAYSLIP_CSV_COLUMNS,
    );
  }

  @Get('employee-salary-summary')
  @RequirePermissions(PAYROLL_REPORTS_READ_PERMISSION)
  async employeeSalarySummary(
    @Query() query: QueryPayrollReportDto,
    @CurrentUser() currentUser: User,
    @Res() res: Response,
  ) {
    await this.run(
      'employee-salary-summary',
      query,
      currentUser,
      res,
      () =>
        this.reportsService.generateEmployeeSalarySummary(
          query,
          currentUser.id,
        ),
      EMPLOYEE_SALARY_SUMMARY_CSV_COLUMNS,
    );
  }

  @Get('department-payroll')
  @RequirePermissions(PAYROLL_REPORTS_READ_ALL_PERMISSION)
  async departmentPayroll(
    @Query() query: QueryPayrollReportDto,
    @CurrentUser() currentUser: User,
    @Res() res: Response,
  ) {
    await this.run(
      'department-payroll',
      query,
      currentUser,
      res,
      () =>
        this.reportsService.generateDepartmentPayroll(query, currentUser.id),
      DEPARTMENT_PAYROLL_CSV_COLUMNS,
    );
  }

  @Get('bank-transfer')
  @RequirePermissions(PAYROLL_REPORTS_READ_ALL_PERMISSION)
  async bankTransfer(
    @Query() query: QueryPayrollReportDto,
    @CurrentUser() currentUser: User,
    @Res() res: Response,
  ) {
    await this.run(
      'bank-transfer',
      query,
      currentUser,
      res,
      () =>
        this.reportsService.generateBankTransferReport(query, currentUser.id),
      BANK_TRANSFER_CSV_COLUMNS,
    );
  }

  @Get('pf')
  @RequirePermissions(PAYROLL_REPORTS_READ_PERMISSION)
  async pf(
    @Query() query: QueryPayrollReportDto,
    @CurrentUser() currentUser: User,
    @Res() res: Response,
  ) {
    await this.run(
      'pf',
      query,
      currentUser,
      res,
      () => this.reportsService.generatePfReport(query, currentUser.id),
      PF_REPORT_CSV_COLUMNS,
    );
  }

  @Get('esi')
  @RequirePermissions(PAYROLL_REPORTS_READ_PERMISSION)
  async esi(
    @Query() query: QueryPayrollReportDto,
    @CurrentUser() currentUser: User,
    @Res() res: Response,
  ) {
    await this.run(
      'esi',
      query,
      currentUser,
      res,
      () => this.reportsService.generateEsiReport(query, currentUser.id),
      ESI_REPORT_CSV_COLUMNS,
    );
  }

  @Get('professional-tax')
  @RequirePermissions(PAYROLL_REPORTS_READ_PERMISSION)
  async professionalTax(
    @Query() query: QueryPayrollReportDto,
    @CurrentUser() currentUser: User,
    @Res() res: Response,
  ) {
    await this.run(
      'professional-tax',
      query,
      currentUser,
      res,
      () =>
        this.reportsService.generateProfessionalTaxReport(
          query,
          currentUser.id,
        ),
      PROFESSIONAL_TAX_CSV_COLUMNS,
    );
  }

  @Get('tds')
  @RequirePermissions(PAYROLL_REPORTS_READ_PERMISSION)
  async tds(
    @Query() query: QueryPayrollReportDto,
    @CurrentUser() currentUser: User,
    @Res() res: Response,
  ) {
    await this.run(
      'tds',
      query,
      currentUser,
      res,
      () => this.reportsService.generateTdsReport(query, currentUser.id),
      TDS_CSV_COLUMNS,
    );
  }

  @Get('ctc')
  @RequirePermissions(PAYROLL_REPORTS_READ_PERMISSION)
  async ctc(
    @Query() query: QueryPayrollReportDto,
    @CurrentUser() currentUser: User,
    @Res() res: Response,
  ) {
    await this.run(
      'ctc',
      query,
      currentUser,
      res,
      () => this.reportsService.generateCtcReport(query, currentUser.id),
      CTC_CSV_COLUMNS,
    );
  }

  @Get('employee-loans')
  @RequirePermissions(PAYROLL_REPORTS_READ_PERMISSION)
  async employeeLoans(
    @Query() query: QueryPayrollReportDto,
    @CurrentUser() currentUser: User,
    @Res() res: Response,
  ) {
    await this.run(
      'employee-loans',
      query,
      currentUser,
      res,
      () =>
        this.reportsService.generateEmployeeLoanReport(query, currentUser.id),
      EMPLOYEE_LOAN_CSV_COLUMNS,
    );
  }

  @Get('leave-lop')
  @RequirePermissions(PAYROLL_REPORTS_READ_PERMISSION)
  async leaveLop(
    @Query() query: QueryPayrollReportDto,
    @CurrentUser() currentUser: User,
    @Res() res: Response,
  ) {
    await this.run(
      'leave-lop',
      query,
      currentUser,
      res,
      () => this.reportsService.generateLeaveLopReport(query, currentUser.id),
      LEAVE_LOP_CSV_COLUMNS,
    );
  }

  /**
   * Shared execute -> respond -> audit-log pipeline for every tabular report
   * endpoint. Runs the report, renders it as JSON or CSV depending on
   * `query.format`, and always records an audit log entry — including on
   * failure — without ever writing the report's row data into the log.
   */
  private async run<T extends { items: unknown[] }>(
    reportId: string,
    query: QueryPayrollReportDto,
    currentUser: User,
    res: Response,
    generate: () => Promise<T>,
    csvColumns: CsvColumn<T['items'][number]>[],
  ): Promise<void> {
    try {
      const result = await generate();
      await this.auditService.log({
        actorId: currentUser.id,
        action: 'PAYROLL_REPORT_GENERATED',
        entityType: 'PayrollReport',
        metadata: {
          reportType: reportId,
          filters: this.serializableFilters(query),
          format: query.format ?? 'json',
          success: true,
        },
      });

      if (query.format === 'csv') {
        const csv = toCsv(result.items, csvColumns);
        res.setHeader('Content-Type', 'text/csv; charset=utf-8');
        res.setHeader(
          'Content-Disposition',
          `attachment; filename="${reportFileName(reportId, 'csv')}"`,
        );
        res.send(csv);
        return;
      }
      res.json(result);
    } catch (error) {
      await this.auditService.log({
        actorId: currentUser.id,
        action: 'PAYROLL_REPORT_GENERATED',
        entityType: 'PayrollReport',
        metadata: {
          reportType: reportId,
          filters: this.serializableFilters(query),
          format: query.format ?? 'json',
          success: false,
        },
      });
      throw error;
    }
  }

  private serializableFilters(query: QueryPayrollReportDto) {
    const { format, ...filters } = query;
    void format;
    return filters;
  }
}
