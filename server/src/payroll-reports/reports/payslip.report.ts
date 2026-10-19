import type { Prisma } from '../../../generated/prisma/client';
import type { PrismaService } from '../../prisma/prisma.service';
import type { QueryPayrollReportDto } from '../dto/query-payroll-report.dto';
import { decimalToNumber } from '../util/decimal.util';
import {
  buildPayrollItemWhere,
  EMPLOYEE_SUMMARY_SELECT,
  employeeDisplayName,
} from '../util/payroll-item-where.util';
import { resolveSort } from '../util/sort.util';

export const PAYSLIP_SORT_FIELDS = ['employeeCode', 'netSalary'] as const;

const INCLUDE = {
  employee: { select: EMPLOYEE_SUMMARY_SELECT },
  payrollRun: {
    select: {
      id: true,
      payrollMonth: true,
      payrollYear: true,
      periodStart: true,
      periodEnd: true,
      payDate: true,
    },
  },
  lines: {
    select: {
      type: true,
      amount: true,
      calculationDescription: true,
      component: { select: { code: true, name: true } },
    },
    orderBy: { displayOrder: 'asc' as const },
  },
  adjustments: {
    select: {
      type: true,
      name: true,
      amount: true,
      isEarning: true,
      status: true,
    },
  },
  statutoryContributions: {
    select: {
      type: true,
      side: true,
      subType: true,
      wageBase: true,
      amount: true,
    },
  },
  lopEntries: {
    select: { date: true, days: true, amount: true, source: true },
  },
  payrollTds: { select: { amount: true, financialYear: true } },
  payslip: {
    select: {
      payslipNumber: true,
      status: true,
      generatedAt: true,
      publishedAt: true,
      filePath: true,
    },
  },
} as const;

function linesByType(
  lines: {
    type: string;
    amount: Prisma.Decimal;
    calculationDescription: string | null;
    component: { code: string; name: string };
  }[],
  type: string,
) {
  return lines
    .filter((line) => line.type === type)
    .map((line) => ({
      code: line.component.code,
      name: line.component.name,
      amount: decimalToNumber(line.amount),
      description: line.calculationDescription,
    }));
}

export async function generatePayslipReport(
  prisma: PrismaService,
  query: QueryPayrollReportDto,
  scopedEmployeeId: string | null,
  isElevated: boolean,
) {
  const page = query.page ?? 1;
  const limit = query.limit ?? 20;
  const where: Prisma.PayrollItemWhereInput = {
    ...buildPayrollItemWhere(query, scopedEmployeeId),
    // Self-service callers only ever see a published payslip — a
    // DRAFT/GENERATED-but-unpublished payslip is not yet an employee-facing
    // document. Elevated (HR/Payroll Admin) callers see every status.
    payslip: isElevated ? undefined : { status: 'PUBLISHED' },
  };
  const sort = resolveSort(
    query.sortBy,
    query.sortOrder,
    PAYSLIP_SORT_FIELDS,
    'employeeCode',
  );
  const orderBy: Prisma.PayrollItemOrderByWithRelationInput =
    sort.field === 'employeeCode'
      ? { employee: { employeeCode: sort.order } }
      : { [sort.field]: sort.order };

  const [items, total] = await prisma.$transaction([
    prisma.payrollItem.findMany({
      where,
      include: INCLUDE,
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.payrollItem.count({ where }),
  ]);

  const rows = items.map((item) => ({
    /** What the payslip PDF route is addressed by. */
    payrollItemId: item.id,
    employeeId: item.employee.id,
    employeeCode: item.employee.employeeCode,
    employeeName: employeeDisplayName(item.employee),
    department: item.employee.department?.name ?? null,
    designation: item.employee.designation?.name ?? null,
    payPeriod: {
      payrollRunId: item.payrollRun.id,
      payrollMonth: item.payrollRun.payrollMonth,
      payrollYear: item.payrollRun.payrollYear,
      periodStart: item.payrollRun.periodStart,
      periodEnd: item.payrollRun.periodEnd,
      payDate: item.payrollRun.payDate,
    },
    payslip: item.payslip
      ? {
          payslipNumber: item.payslip.payslipNumber,
          status: item.payslip.status,
          generatedAt: item.payslip.generatedAt,
          publishedAt: item.payslip.publishedAt,
          filePath: item.payslip.filePath,
        }
      : null,
    earnings: linesByType(item.lines, 'EARNING'),
    reimbursements: linesByType(item.lines, 'REIMBURSEMENT'),
    deductions: linesByType(item.lines, 'DEDUCTION'),
    employerContributions: linesByType(item.lines, 'EMPLOYER_CONTRIBUTION'),
    adjustments: item.adjustments.map((adjustment) => ({
      type: adjustment.type,
      name: adjustment.name,
      amount: decimalToNumber(adjustment.amount),
      isEarning: adjustment.isEarning,
      status: adjustment.status,
    })),
    statutoryContributions: item.statutoryContributions.map((entry) => ({
      type: entry.type,
      side: entry.side,
      subType: entry.subType,
      wageBase: decimalToNumber(entry.wageBase),
      amount: decimalToNumber(entry.amount),
    })),
    lop: {
      days: decimalToNumber(item.lopDays),
      amount: decimalToNumber(item.lopAmount),
      entries: item.lopEntries.map((entry) => ({
        date: entry.date,
        days: decimalToNumber(entry.days),
        amount: decimalToNumber(entry.amount),
        source: entry.source,
      })),
    },
    tds: item.payrollTds
      ? {
          amount: decimalToNumber(item.payrollTds.amount),
          financialYear: item.payrollTds.financialYear,
        }
      : null,
    grossEarnings: decimalToNumber(item.grossEarnings),
    totalEarnings: decimalToNumber(item.totalEarnings),
    totalDeductions: decimalToNumber(item.totalDeductions),
    totalEmployerContributions: decimalToNumber(
      item.totalEmployerContributions,
    ),
    netSalary: decimalToNumber(item.netSalary),
    monthlyCtc: decimalToNumber(item.monthlyCtc),
  }));

  return { items: rows, total, page, limit };
}

export type PayslipReportRow = Awaited<
  ReturnType<typeof generatePayslipReport>
>['items'][number];

export const PAYSLIP_CSV_COLUMNS: {
  header: string;
  value: (row: PayslipReportRow) => string | number;
}[] = [
  { header: 'Employee Code', value: (r) => r.employeeCode },
  { header: 'Employee Name', value: (r) => r.employeeName },
  { header: 'Department', value: (r) => r.department ?? '' },
  { header: 'Designation', value: (r) => r.designation ?? '' },
  { header: 'Payroll Month', value: (r) => r.payPeriod.payrollMonth },
  { header: 'Payroll Year', value: (r) => r.payPeriod.payrollYear },
  { header: 'Payslip Number', value: (r) => r.payslip?.payslipNumber ?? '' },
  { header: 'Payslip Status', value: (r) => r.payslip?.status ?? '' },
  { header: 'Gross Earnings', value: (r) => r.grossEarnings },
  { header: 'Total Deductions', value: (r) => r.totalDeductions },
  { header: 'Net Salary', value: (r) => r.netSalary },
  {
    header: 'Employer Contributions',
    value: (r) => r.totalEmployerContributions,
  },
  { header: 'Monthly CTC', value: (r) => r.monthlyCtc },
  { header: 'LOP Days', value: (r) => r.lop.days },
  { header: 'LOP Amount', value: (r) => r.lop.amount },
];
