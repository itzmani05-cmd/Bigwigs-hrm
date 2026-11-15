import {
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Query,
  Res,
  StreamableFile,
  UseGuards,
} from '@nestjs/common';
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
import { PayslipPdfService } from './payslip/payslip-pdf.service';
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
    private readonly payslipPdf: PayslipPdfService,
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

  /**
   * The printable salary slip. Employees get their own published payslip;
   * `payroll-reports:read-all` holders get any. `?download=true` serves it as
   * an attachment instead of inline.
   */
  @Get('payslips/:payrollItemId/pdf')
  @RequirePermissions(PAYROLL_REPORTS_READ_PERMISSION)
  async payslipPdfFile(
    @Param('payrollItemId', ParseUUIDPipe) payrollItemId: string,
    @Query('download') download: string | undefined,
    @CurrentUser() currentUser: User,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { buffer, fileName } = await this.payslipPdf.forPayrollItem(
      payrollItemId,
      currentUser.id,
    );
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `${download === 'true' ? 'attachment' : 'inline'}; filename="${fileName}"`,
    );
    res.setHeader('Cache-Control', 'private, no-store');
    return new StreamableFile(buffer);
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
   * endpoint. Runs the report, renders it as a CSV download (or as JSON rows
   * when `?format=json` is asked for), and always records an
   * audit log entry — including on
   * failure — without ever writing the report's row data into the log.
   */
  /** Adds a Shift column (after Employee Name) to any report whose rows are per employee. */
  private async withShiftColumn<R>(
    rows: R[],
    columns: CsvColumn<R>[],
  ): Promise<[R[], CsvColumn<R>[]]> {
    const codeOf = (row: R) => (row as { employeeCode?: unknown }).employeeCode;
    const codes = rows
      .map(codeOf)
      .filter((code): code is string => typeof code === 'string');
    if (!codes.length) return [rows, columns];
    const shifts = await this.reportsService.shiftNamesByEmployeeCode(codes);
    const shiftColumn: CsvColumn<R> = {
      header: 'Shift',
      value: (row) => shifts.get(String(codeOf(row))) ?? '',
    };
    const at = columns.findIndex((c) => c.header === 'Employee Name');
    const next = [...columns];
    next.splice(at >= 0 ? at + 1 : next.length, 0, shiftColumn);
    return [rows, next];
  }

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
          filters: query,
          format: query.format ?? 'csv',
          success: true,
          // Flag exports that contain full bank account numbers.
          includesBankAccountNumbers: reportId === 'bank-transfer',
        },
      });

      if (query.format === 'json') {
        res.json(result);
        return;
      }

      const csv = toCsv(
        ...(await this.withShiftColumn(result.items, csvColumns)),
      );
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${reportFileName(reportId, 'csv')}"`,
      );
      res.send(csv);
    } catch (error) {
      await this.auditService.log({
        actorId: currentUser.id,
        action: 'PAYROLL_REPORT_GENERATED',
        entityType: 'PayrollReport',
        metadata: {
          reportType: reportId,
          filters: query,
          format: query.format ?? 'csv',
          success: false,
        },
      });
      throw error;
    }
  }
}
