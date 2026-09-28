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

export const LEAVE_LOP_SORT_FIELDS = ['employeeCode', 'lopAmount'] as const;

export async function generateLeaveLopReport(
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
    LEAVE_LOP_SORT_FIELDS,
    'employeeCode',
  );
  const orderBy: Prisma.PayrollItemOrderByWithRelationInput =
    sort.field === 'employeeCode'
      ? { employee: { employeeCode: sort.order } }
      : { lopAmount: sort.order };

  const [items, total] = await prisma.$transaction([
    prisma.payrollItem.findMany({
      where,
      include: {
        employee: { select: EMPLOYEE_SUMMARY_SELECT },
        payrollRun: {
          select: { id: true, payrollMonth: true, payrollYear: true },
        },
        lopEntries: {
          select: {
            date: true,
            days: true,
            amount: true,
            source: true,
            reason: true,
          },
        },
      },
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.payrollItem.count({ where }),
  ]);

  const rows = items.map((item) => {
    const bySource = new Map<string, { days: number; amount: number }>();
    for (const entry of item.lopEntries) {
      const existing = bySource.get(entry.source) ?? { days: 0, amount: 0 };
      existing.days += decimalToNumber(entry.days);
      existing.amount += decimalToNumber(entry.amount);
      bySource.set(entry.source, existing);
    }

    return {
      employeeId: item.employee.id,
      employeeCode: item.employee.employeeCode,
      employeeName: employeeDisplayName(item.employee),
      payrollRunId: item.payrollRun.id,
      payrollMonth: item.payrollRun.payrollMonth,
      payrollYear: item.payrollRun.payrollYear,
      lopDays: decimalToNumber(item.lopDays),
      lopDailyRate: decimalToNumber(item.lopDailyRate),
      lopAmount: decimalToNumber(item.lopAmount),
      absentDays: decimalToNumber(item.absentDays),
      unpaidLeaveDays: decimalToNumber(item.unpaidLeaveDays),
      halfDays: decimalToNumber(item.halfDays),
      leaveRelatedDeductions: decimalToNumber(item.lopAmount),
      lopSourceBreakdown: Array.from(bySource.entries()).map(
        ([source, totals]) => ({ source, ...totals }),
      ),
    };
  });

  return { items: rows, total, page, limit };
}

export type LeaveLopReportRow = Awaited<
  ReturnType<typeof generateLeaveLopReport>
>['items'][number];

export const LEAVE_LOP_CSV_COLUMNS: {
  header: string;
  value: (row: LeaveLopReportRow) => string | number;
}[] = [
  { header: 'Employee Code', value: (r) => r.employeeCode },
  { header: 'Employee Name', value: (r) => r.employeeName },
  { header: 'Payroll Month', value: (r) => r.payrollMonth },
  { header: 'Payroll Year', value: (r) => r.payrollYear },
  { header: 'LOP Days', value: (r) => r.lopDays },
  { header: 'LOP Daily Rate', value: (r) => r.lopDailyRate },
  { header: 'LOP Amount', value: (r) => r.lopAmount },
  { header: 'Absent Days', value: (r) => r.absentDays },
  { header: 'Unpaid Leave Days', value: (r) => r.unpaidLeaveDays },
  { header: 'Half Days', value: (r) => r.halfDays },
  {
    header: 'Leave-related Deductions',
    value: (r) => r.leaveRelatedDeductions,
  },
];
