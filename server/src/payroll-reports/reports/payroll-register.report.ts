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

export const PAYROLL_REGISTER_SORT_FIELDS = [
  'employeeCode',
  'netSalary',
  'grossEarnings',
  'employerCost',
] as const;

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
      status: true,
    },
  },
  lines: {
    select: {
      amount: true,
      type: true,
      component: { select: { code: true, name: true } },
    },
  },
  statutoryContributions: {
    select: { type: true, side: true, amount: true },
  },
  payrollTds: { select: { amount: true } },
  payments: {
    select: { status: true, paidAt: true, createdAt: true },
    orderBy: { createdAt: 'desc' as const },
    take: 1,
  },
} as const;

function findComponentAmount(
  lines: { amount: Prisma.Decimal; component: { code: string } }[],
  code: string,
): number {
  const line = lines.find((item) => item.component.code.toUpperCase() === code);
  return line ? decimalToNumber(line.amount) : 0;
}

function sumStatutory(
  contributions: { type: string; side: string; amount: Prisma.Decimal }[],
  type: string,
  side: string,
): number {
  return contributions
    .filter((entry) => entry.type === type && entry.side === side)
    .reduce((sum, entry) => sum + decimalToNumber(entry.amount), 0);
}

export async function generatePayrollRegister(
  prisma: PrismaService,
  query: QueryPayrollReportDto,
  scopedEmployeeId: string | null,
) {
  const page = query.page ?? 1;
  const limit = query.limit ?? 20;
  const where = buildPayrollItemWhere(query, scopedEmployeeId);
  const sort = resolveSort(
    query.sortBy,
    query.sortOrder,
    PAYROLL_REGISTER_SORT_FIELDS,
    'employeeCode',
  );

  const orderBy: Prisma.PayrollItemOrderByWithRelationInput =
    sort.field === 'employeeCode'
      ? { employee: { employeeCode: sort.order } }
      : { [sort.field]: sort.order };

  const [items, total, aggregate] = await prisma.$transaction([
    prisma.payrollItem.findMany({
      where,
      include: INCLUDE,
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.payrollItem.count({ where }),
    prisma.payrollItem.aggregate({
      where,
      _sum: {
        grossEarnings: true,
        totalEarnings: true,
        totalDeductions: true,
        totalEmployerContributions: true,
        netSalary: true,
        employerCost: true,
      },
    }),
  ]);

  const rows = items.map((item) => {
    const employeePf = sumStatutory(
      item.statutoryContributions,
      'PF',
      'EMPLOYEE',
    );
    const employeeEsi = sumStatutory(
      item.statutoryContributions,
      'ESI',
      'EMPLOYEE',
    );
    const professionalTax = sumStatutory(
      item.statutoryContributions,
      'PROFESSIONAL_TAX',
      'EMPLOYEE',
    );
    const employerPf = sumStatutory(
      item.statutoryContributions,
      'PF',
      'EMPLOYER',
    );
    const employerEsi = sumStatutory(
      item.statutoryContributions,
      'ESI',
      'EMPLOYER',
    );
    const tds = decimalToNumber(item.payrollTds?.amount);
    const totalDeductions = decimalToNumber(item.totalDeductions);
    const otherDeductions =
      totalDeductions - employeePf - employeeEsi - professionalTax - tds;
    const payment = item.payments[0];

    return {
      employeeId: item.employee.id,
      employeeCode: item.employee.employeeCode,
      employeeName: employeeDisplayName(item.employee),
      department: item.employee.department?.name ?? null,
      designation: item.employee.designation?.name ?? null,
      employmentType: item.employee.employmentType,
      payPeriod: {
        payrollRunId: item.payrollRun.id,
        payrollMonth: item.payrollRun.payrollMonth,
        payrollYear: item.payrollRun.payrollYear,
        periodStart: item.payrollRun.periodStart,
        periodEnd: item.payrollRun.periodEnd,
      },
      calendarDays: item.calendarDays,
      workingDays: decimalToNumber(item.workingDays),
      paidDays: decimalToNumber(item.paidDays),
      presentDays: decimalToNumber(item.presentDays),
      absentDays: decimalToNumber(item.absentDays),
      paidLeaveDays: decimalToNumber(item.paidLeaveDays),
      unpaidLeaveDays: decimalToNumber(item.unpaidLeaveDays),
      halfDays: decimalToNumber(item.halfDays),
      lopDays: decimalToNumber(item.lopDays),
      basicSalary: findComponentAmount(item.lines, 'BASIC'),
      grossEarnings: decimalToNumber(item.grossEarnings),
      totalEarnings: decimalToNumber(item.totalEarnings),
      totalDeductions,
      employeePf,
      employeeEsi,
      professionalTax,
      tds,
      otherDeductions,
      netSalary: decimalToNumber(item.netSalary),
      employerPf,
      employerEsi,
      totalEmployerContributions: decimalToNumber(
        item.totalEmployerContributions,
      ),
      employerCost: decimalToNumber(item.employerCost),
      paymentStatus: payment?.status ?? null,
      paymentDate: payment?.paidAt ?? null,
    };
  });

  return {
    items: rows,
    total,
    page,
    limit,
    summary: {
      grossEarnings: decimalToNumber(aggregate._sum.grossEarnings),
      totalEarnings: decimalToNumber(aggregate._sum.totalEarnings),
      totalDeductions: decimalToNumber(aggregate._sum.totalDeductions),
      totalEmployerContributions: decimalToNumber(
        aggregate._sum.totalEmployerContributions,
      ),
      netSalary: decimalToNumber(aggregate._sum.netSalary),
      employerCost: decimalToNumber(aggregate._sum.employerCost),
    },
  };
}

export type PayrollRegisterRow = Awaited<
  ReturnType<typeof generatePayrollRegister>
>['items'][number];

export const PAYROLL_REGISTER_CSV_COLUMNS: {
  header: string;
  value: (row: PayrollRegisterRow) => string | number;
}[] = [
  { header: 'Employee Code', value: (r) => r.employeeCode },
  { header: 'Employee Name', value: (r) => r.employeeName },
  { header: 'Department', value: (r) => r.department ?? '' },
  { header: 'Designation', value: (r) => r.designation ?? '' },
  { header: 'Employment Type', value: (r) => r.employmentType ?? '' },
  { header: 'Payroll Month', value: (r) => r.payPeriod.payrollMonth },
  { header: 'Payroll Year', value: (r) => r.payPeriod.payrollYear },
  { header: 'Calendar Days', value: (r) => r.calendarDays },
  { header: 'Working Days', value: (r) => r.workingDays },
  { header: 'Paid Days', value: (r) => r.paidDays },
  { header: 'Present Days', value: (r) => r.presentDays },
  { header: 'Absent Days', value: (r) => r.absentDays },
  { header: 'Paid Leave Days', value: (r) => r.paidLeaveDays },
  { header: 'Unpaid Leave Days', value: (r) => r.unpaidLeaveDays },
  { header: 'Half Days', value: (r) => r.halfDays },
  { header: 'LOP Days', value: (r) => r.lopDays },
  { header: 'Basic Salary', value: (r) => r.basicSalary },
  { header: 'Gross Earnings', value: (r) => r.grossEarnings },
  { header: 'Total Earnings', value: (r) => r.totalEarnings },
  { header: 'Total Deductions', value: (r) => r.totalDeductions },
  { header: 'Employee PF', value: (r) => r.employeePf },
  { header: 'Employee ESI', value: (r) => r.employeeEsi },
  { header: 'Professional Tax', value: (r) => r.professionalTax },
  { header: 'TDS', value: (r) => r.tds },
  { header: 'Other Deductions', value: (r) => r.otherDeductions },
  { header: 'Net Salary', value: (r) => r.netSalary },
  { header: 'Employer PF', value: (r) => r.employerPf },
  { header: 'Employer ESI', value: (r) => r.employerEsi },
  {
    header: 'Total Employer Contributions',
    value: (r) => r.totalEmployerContributions,
  },
  { header: 'Employer Cost', value: (r) => r.employerCost },
  { header: 'Payment Status', value: (r) => r.paymentStatus ?? '' },
  {
    header: 'Payment Date',
    value: (r) =>
      r.paymentDate ? r.paymentDate.toISOString().slice(0, 10) : '',
  },
];
