import type { PrismaService } from '../../prisma/prisma.service';
import type { QueryPayrollReportDto } from '../dto/query-payroll-report.dto';
import { decimalToNumber } from '../util/decimal.util';
import { employeeDisplayName } from '../util/payroll-item-where.util';
import { queryStatutoryPayrollItems } from '../util/statutory-query.util';

export async function generateEsiReport(
  prisma: PrismaService,
  query: QueryPayrollReportDto,
  scopedEmployeeId: string | null,
) {
  const { items, total, page, limit } = await queryStatutoryPayrollItems(
    prisma,
    query,
    scopedEmployeeId,
    'ESI',
  );

  const rows = items.map((item) => {
    const contributions = item.statutoryContributions;
    const employeeEsi = contributions
      .filter((c) => c.side === 'EMPLOYEE')
      .reduce((sum, c) => sum + decimalToNumber(c.amount), 0);
    const employerEsi = contributions
      .filter((c) => c.side === 'EMPLOYER')
      .reduce((sum, c) => sum + decimalToNumber(c.amount), 0);

    return {
      employeeId: item.employee.id,
      employeeCode: item.employee.employeeCode,
      employeeName: employeeDisplayName(item.employee),
      esiWage: decimalToNumber(contributions[0]?.wageBase),
      employeeEsi,
      employerEsi,
      totalEsi: employeeEsi + employerEsi,
      payrollRunId: item.payrollRun.id,
      payrollMonth: item.payrollRun.payrollMonth,
      payrollYear: item.payrollRun.payrollYear,
      ruleVersion: contributions[0]?.ruleVersion ?? null,
    };
  });

  return { items: rows, total, page, limit };
}

export type EsiReportRow = Awaited<
  ReturnType<typeof generateEsiReport>
>['items'][number];

export const ESI_REPORT_CSV_COLUMNS: {
  header: string;
  value: (row: EsiReportRow) => string | number;
}[] = [
  { header: 'Employee Code', value: (r) => r.employeeCode },
  { header: 'Employee Name', value: (r) => r.employeeName },
  { header: 'ESI Wage', value: (r) => r.esiWage },
  { header: 'Employee ESI', value: (r) => r.employeeEsi },
  { header: 'Employer ESI', value: (r) => r.employerEsi },
  { header: 'Total ESI', value: (r) => r.totalEsi },
  { header: 'Payroll Month', value: (r) => r.payrollMonth },
  { header: 'Payroll Year', value: (r) => r.payrollYear },
  { header: 'Rule Version', value: (r) => r.ruleVersion ?? '' },
];
