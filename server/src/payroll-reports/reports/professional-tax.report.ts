import type { PrismaService } from '../../prisma/prisma.service';
import type { QueryPayrollReportDto } from '../dto/query-payroll-report.dto';
import { decimalToNumber } from '../util/decimal.util';
import { employeeDisplayName } from '../util/payroll-item-where.util';
import { queryStatutoryPayrollItems } from '../util/statutory-query.util';

export async function generateProfessionalTaxReport(
  prisma: PrismaService,
  query: QueryPayrollReportDto,
  scopedEmployeeId: string | null,
) {
  const { items, total, page, limit } = await queryStatutoryPayrollItems(
    prisma,
    query,
    scopedEmployeeId,
    'PROFESSIONAL_TAX',
  );

  const rows = items.map((item) => {
    const contribution = item.statutoryContributions[0];
    return {
      employeeId: item.employee.id,
      employeeCode: item.employee.employeeCode,
      employeeName: employeeDisplayName(item.employee),
      state: item.employee.personalInfo?.state ?? null,
      wageBasis: decimalToNumber(contribution?.wageBase),
      professionalTax: decimalToNumber(contribution?.amount),
      payrollRunId: item.payrollRun.id,
      payrollMonth: item.payrollRun.payrollMonth,
      payrollYear: item.payrollRun.payrollYear,
      applicableRule: contribution?.calculationDescription ?? null,
      ruleVersion: contribution?.ruleVersion ?? null,
    };
  });

  return { items: rows, total, page, limit };
}

export type ProfessionalTaxReportRow = Awaited<
  ReturnType<typeof generateProfessionalTaxReport>
>['items'][number];

export const PROFESSIONAL_TAX_CSV_COLUMNS: {
  header: string;
  value: (row: ProfessionalTaxReportRow) => string | number;
}[] = [
  { header: 'Employee Code', value: (r) => r.employeeCode },
  { header: 'Employee Name', value: (r) => r.employeeName },
  { header: 'State', value: (r) => r.state ?? '' },
  { header: 'Wage Basis', value: (r) => r.wageBasis },
  { header: 'Professional Tax', value: (r) => r.professionalTax },
  { header: 'Payroll Month', value: (r) => r.payrollMonth },
  { header: 'Payroll Year', value: (r) => r.payrollYear },
  { header: 'Applicable Rule', value: (r) => r.applicableRule ?? '' },
  { header: 'Rule Version', value: (r) => r.ruleVersion ?? '' },
];
