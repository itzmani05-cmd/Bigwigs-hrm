import type { Prisma } from '../../../generated/prisma/client';
import type { PrismaService } from '../../prisma/prisma.service';
import type { QueryPayrollReportDto } from '../dto/query-payroll-report.dto';
import { decimalToNumber, nullableDecimalToNumber } from '../util/decimal.util';
import {
  buildPayrollItemWhere,
  EMPLOYEE_SUMMARY_SELECT,
  employeeDisplayName,
} from '../util/payroll-item-where.util';
import { resolveSort } from '../util/sort.util';

export const CTC_SORT_FIELDS = ['employeeCode', 'employerCost'] as const;

export async function generateCtcReport(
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
    CTC_SORT_FIELDS,
    'employeeCode',
  );
  const orderBy: Prisma.PayrollItemOrderByWithRelationInput =
    sort.field === 'employeeCode'
      ? { employee: { employeeCode: sort.order } }
      : { employerCost: sort.order };

  const [items, total] = await prisma.$transaction([
    prisma.payrollItem.findMany({
      where,
      include: {
        employee: {
          select: {
            ...EMPLOYEE_SUMMARY_SELECT,
            salaries: {
              where: { isActive: true },
              orderBy: { effectiveFrom: 'desc' },
              take: 1,
              select: { annualGross: true, annualCtc: true },
            },
          },
        },
        statutoryContributions: {
          where: { side: 'EMPLOYER' },
          select: { type: true, amount: true },
        },
      },
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.payrollItem.count({ where }),
  ]);

  const rows = items.map((item) => {
    const employerPf = item.statutoryContributions
      .filter((c) => c.type === 'PF')
      .reduce((sum, c) => sum + decimalToNumber(c.amount), 0);
    const employerEsi = item.statutoryContributions
      .filter((c) => c.type === 'ESI')
      .reduce((sum, c) => sum + decimalToNumber(c.amount), 0);
    const totalEmployerContributions = decimalToNumber(
      item.totalEmployerContributions,
    );
    const currentSalary = item.employee.salaries[0];

    return {
      employeeId: item.employee.id,
      employeeCode: item.employee.employeeCode,
      employeeName: employeeDisplayName(item.employee),
      department: item.employee.department?.name ?? null,
      monthlyGross: decimalToNumber(item.monthlyGross),
      annualGross: nullableDecimalToNumber(currentSalary?.annualGross),
      monthlyCtc: nullableDecimalToNumber(item.monthlyCtc),
      annualCtc: nullableDecimalToNumber(currentSalary?.annualCtc),
      employerPf,
      employerEsi,
      otherEmployerContributions:
        totalEmployerContributions - employerPf - employerEsi,
      totalEmployerContributions,
      totalEmployerCost: decimalToNumber(item.employerCost),
    };
  });

  return { items: rows, total, page, limit };
}

export type CtcReportRow = Awaited<
  ReturnType<typeof generateCtcReport>
>['items'][number];

export const CTC_CSV_COLUMNS: {
  header: string;
  value: (row: CtcReportRow) => string | number;
}[] = [
  { header: 'Employee Code', value: (r) => r.employeeCode },
  { header: 'Employee Name', value: (r) => r.employeeName },
  { header: 'Department', value: (r) => r.department ?? '' },
  { header: 'Monthly Gross', value: (r) => r.monthlyGross },
  { header: 'Annual Gross', value: (r) => r.annualGross ?? '' },
  { header: 'Monthly CTC', value: (r) => r.monthlyCtc ?? '' },
  { header: 'Annual CTC', value: (r) => r.annualCtc ?? '' },
  { header: 'Employer PF', value: (r) => r.employerPf },
  { header: 'Employer ESI', value: (r) => r.employerEsi },
  {
    header: 'Other Employer Contributions',
    value: (r) => r.otherEmployerContributions,
  },
  {
    header: 'Total Employer Contributions',
    value: (r) => r.totalEmployerContributions,
  },
  { header: 'Total Employer Cost', value: (r) => r.totalEmployerCost },
];
