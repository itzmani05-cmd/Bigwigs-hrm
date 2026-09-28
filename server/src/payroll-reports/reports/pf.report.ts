import type { PrismaService } from '../../prisma/prisma.service';
import type { QueryPayrollReportDto } from '../dto/query-payroll-report.dto';
import { decimalToNumber } from '../util/decimal.util';
import { employeeDisplayName } from '../util/payroll-item-where.util';
import { queryStatutoryPayrollItems } from '../util/statutory-query.util';

export async function generatePfReport(
  prisma: PrismaService,
  query: QueryPayrollReportDto,
  scopedEmployeeId: string | null,
) {
  const { items, total, page, limit } = await queryStatutoryPayrollItems(
    prisma,
    query,
    scopedEmployeeId,
    'PF',
  );

  const rows = items.map((item) => {
    const contributions = item.statutoryContributions;
    const employeePf = contributions
      .filter((c) => c.side === 'EMPLOYEE')
      .reduce((sum, c) => sum + decimalToNumber(c.amount), 0);
    const employerPf = contributions
      .filter((c) => c.side === 'EMPLOYER')
      .reduce((sum, c) => sum + decimalToNumber(c.amount), 0);
    const eps = contributions
      .filter((c) => c.subType?.toUpperCase() === 'EPS')
      .reduce((sum, c) => sum + decimalToNumber(c.amount), 0);
    const edli = contributions
      .filter((c) => c.subType?.toUpperCase() === 'EDLI')
      .reduce((sum, c) => sum + decimalToNumber(c.amount), 0);

    return {
      employeeId: item.employee.id,
      employeeCode: item.employee.employeeCode,
      employeeName: employeeDisplayName(item.employee),
      pfWage: decimalToNumber(contributions[0]?.wageBase),
      employeePf,
      employerPf,
      eps,
      edli,
      totalPfContribution: employeePf + employerPf,
      payrollRunId: item.payrollRun.id,
      payrollMonth: item.payrollRun.payrollMonth,
      payrollYear: item.payrollRun.payrollYear,
      ruleVersion: contributions[0]?.ruleVersion ?? null,
    };
  });

  return { items: rows, total, page, limit };
}

export type PfReportRow = Awaited<
  ReturnType<typeof generatePfReport>
>['items'][number];

export const PF_REPORT_CSV_COLUMNS: {
  header: string;
  value: (row: PfReportRow) => string | number;
}[] = [
  { header: 'Employee Code', value: (r) => r.employeeCode },
  { header: 'Employee Name', value: (r) => r.employeeName },
  { header: 'PF Wage', value: (r) => r.pfWage },
  { header: 'Employee PF', value: (r) => r.employeePf },
  { header: 'Employer PF', value: (r) => r.employerPf },
  { header: 'EPS', value: (r) => r.eps },
  { header: 'EDLI', value: (r) => r.edli },
  { header: 'Total PF Contribution', value: (r) => r.totalPfContribution },
  { header: 'Payroll Month', value: (r) => r.payrollMonth },
  { header: 'Payroll Year', value: (r) => r.payrollYear },
  { header: 'Rule Version', value: (r) => r.ruleVersion ?? '' },
];
