import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RbacService } from '../rbac/rbac.service';
import type { QueryPayrollReportDto } from './dto/query-payroll-report.dto';
import { PAYROLL_REPORT_CATALOG } from './metadata/report-catalog';
import {
  PAYROLL_REPORTS_READ_ALL_PERMISSION,
  PAYROLL_REPORTS_READ_PERMISSION,
  PayrollReportAccessService,
} from './payroll-report-access.service';
import { generateBankTransferReport } from './reports/bank-transfer.report';
import { generateCtcReport } from './reports/ctc.report';
import { generateDepartmentPayroll } from './reports/department-payroll.report';
import { generateEmployeeLoanReport } from './reports/employee-loan.report';
import { generateEmployeeSalarySummary } from './reports/employee-salary-summary.report';
import { generateEsiReport } from './reports/esi.report';
import { generateLeaveLopReport } from './reports/leave-lop.report';
import { generatePayrollRegister } from './reports/payroll-register.report';
import { generatePayslipReport } from './reports/payslip.report';
import { generatePfReport } from './reports/pf.report';
import { generateProfessionalTaxReport } from './reports/professional-tax.report';
import { generateTdsReport } from './reports/tds.report';

const START_OF_CURRENT_MONTH = () => {
  const now = new Date();
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
};

@Injectable()
export class PayrollReportsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly access: PayrollReportAccessService,
    private readonly rbacService: RbacService,
  ) {}

  /** Current shift name for each employee code, used to add a Shift column to every export. */
  async shiftNamesByEmployeeCode(
    codes: string[],
  ): Promise<Map<string, string>> {
    const unique = [...new Set(codes.filter(Boolean))];
    if (!unique.length) return new Map();
    const employees = await this.prisma.employee.findMany({
      where: { employeeCode: { in: unique } },
      select: { employeeCode: true, shift: { select: { name: true } } },
    });
    return new Map(employees.map((e) => [e.employeeCode, e.shift?.name ?? '']));
  }

  // ---------------------------------------------------------------------
  // Metadata / dashboard
  // ---------------------------------------------------------------------

  async getReportTypes(userId: string) {
    const keys = await this.rbacService.getUserPermissionKeys(userId);
    return PAYROLL_REPORT_CATALOG.map((report) => ({
      id: report.id,
      name: report.name,
      description: report.description,
      category: report.category,
      supportedFormats: report.supportedFormats,
      permission: report.permission,
      permitted:
        keys.has(PAYROLL_REPORTS_READ_ALL_PERMISSION) ||
        (report.supportsSelfAccess &&
          keys.has(PAYROLL_REPORTS_READ_PERMISSION)),
    }));
  }

  async getSummary(userId: string) {
    await this.access.assertElevated(userId);

    const startOfMonth = START_OF_CURRENT_MONTH();
    const [generatedThisMonth, mostUsed] = await Promise.all([
      this.prisma.auditLog.count({
        where: {
          entityType: 'PayrollReport',
          action: 'PAYROLL_REPORT_GENERATED',
          createdAt: { gte: startOfMonth },
        },
      }),
      this.prisma.$queryRaw<{ report_type: string | null; count: bigint }[]>`
        SELECT metadata->>'reportType' AS report_type, COUNT(*) AS count
        FROM audit_logs
        WHERE entity_type = 'PayrollReport' AND action = 'PAYROLL_REPORT_GENERATED'
        GROUP BY metadata->>'reportType'
        ORDER BY count DESC
        LIMIT 1
      `,
    ]);

    return {
      totalReports: PAYROLL_REPORT_CATALOG.length,
      generatedThisMonth,
      // No report-scheduling model exists in the schema — explicitly null
      // rather than a fabricated number.
      scheduledReports: null,
      mostUsedReport: mostUsed[0]?.report_type ?? null,
    };
  }

  // ---------------------------------------------------------------------
  // Self-service-capable reports
  // ---------------------------------------------------------------------

  async generatePayslipReport(query: QueryPayrollReportDto, userId: string) {
    const { employeeId, isElevated } = await this.access.assertOwnOrElevated(
      userId,
      query.employeeId,
    );
    return generatePayslipReport(this.prisma, query, employeeId, isElevated);
  }

  async generateEmployeeSalarySummary(
    query: QueryPayrollReportDto,
    userId: string,
  ) {
    const { employeeId } = await this.access.assertOwnOrElevated(
      userId,
      query.employeeId,
    );
    return generateEmployeeSalarySummary(this.prisma, query, employeeId);
  }

  async generatePfReport(query: QueryPayrollReportDto, userId: string) {
    const { employeeId } = await this.access.assertOwnOrElevated(
      userId,
      query.employeeId,
    );
    return generatePfReport(this.prisma, query, employeeId);
  }

  async generateEsiReport(query: QueryPayrollReportDto, userId: string) {
    const { employeeId } = await this.access.assertOwnOrElevated(
      userId,
      query.employeeId,
    );
    return generateEsiReport(this.prisma, query, employeeId);
  }

  async generateProfessionalTaxReport(
    query: QueryPayrollReportDto,
    userId: string,
  ) {
    const { employeeId } = await this.access.assertOwnOrElevated(
      userId,
      query.employeeId,
    );
    return generateProfessionalTaxReport(this.prisma, query, employeeId);
  }

  async generateTdsReport(query: QueryPayrollReportDto, userId: string) {
    const { employeeId } = await this.access.assertOwnOrElevated(
      userId,
      query.employeeId,
    );
    return generateTdsReport(this.prisma, query, employeeId);
  }

  async generateCtcReport(query: QueryPayrollReportDto, userId: string) {
    const { employeeId } = await this.access.assertOwnOrElevated(
      userId,
      query.employeeId,
    );
    return generateCtcReport(this.prisma, query, employeeId);
  }

  async generateEmployeeLoanReport(
    query: QueryPayrollReportDto,
    userId: string,
  ) {
    const { employeeId } = await this.access.assertOwnOrElevated(
      userId,
      query.employeeId,
    );
    return generateEmployeeLoanReport(this.prisma, query, employeeId);
  }

  async generateLeaveLopReport(query: QueryPayrollReportDto, userId: string) {
    const { employeeId } = await this.access.assertOwnOrElevated(
      userId,
      query.employeeId,
    );
    return generateLeaveLopReport(this.prisma, query, employeeId);
  }

  // ---------------------------------------------------------------------
  // Organization-wide-only reports (route guard already requires
  // payroll-reports:read-all; the assertElevated call is defense-in-depth
  // so authorization never depends solely on the route decorator).
  // ---------------------------------------------------------------------

  async generatePayrollRegister(query: QueryPayrollReportDto, userId: string) {
    await this.access.assertElevated(userId);
    return generatePayrollRegister(this.prisma, query, null);
  }

  async generateDepartmentPayroll(
    query: QueryPayrollReportDto,
    userId: string,
  ) {
    await this.access.assertElevated(userId);
    return generateDepartmentPayroll(this.prisma, query);
  }

  async generateBankTransferReport(
    query: QueryPayrollReportDto,
    userId: string,
  ) {
    await this.access.assertElevated(userId);
    return generateBankTransferReport(this.prisma, query);
  }
}
