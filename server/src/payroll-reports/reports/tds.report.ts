import type { Prisma } from '../../../generated/prisma/client';
import type { PrismaService } from '../../prisma/prisma.service';
import type { QueryPayrollReportDto } from '../dto/query-payroll-report.dto';
import { decimalToNumber } from '../util/decimal.util';
import {
  EMPLOYEE_SUMMARY_SELECT,
  employeeDisplayName,
} from '../util/payroll-item-where.util';
import { resolveSort } from '../util/sort.util';

export const TDS_SORT_FIELDS = ['employeeCode', 'totalTax'] as const;

export async function generateTdsReport(
  prisma: PrismaService,
  query: QueryPayrollReportDto,
  scopedEmployeeId: string | null,
) {
  const page = query.page ?? 1;
  const limit = query.limit ?? 20;

  const employeeFilters: Prisma.EmployeeWhereInput = {};
  if (query.departmentId) {
    employeeFilters.departmentId = query.departmentId;
  }
  if (query.employmentType) {
    employeeFilters.employmentType = query.employmentType;
  }

  const where: Prisma.TaxComputationWhereInput = {
    employeeId: scopedEmployeeId ?? query.employeeId,
    financialYear: query.financialYear,
    employee: Object.keys(employeeFilters).length ? employeeFilters : undefined,
  };

  const sort = resolveSort(
    query.sortBy,
    query.sortOrder,
    TDS_SORT_FIELDS,
    'employeeCode',
  );
  const orderBy: Prisma.TaxComputationOrderByWithRelationInput =
    sort.field === 'employeeCode'
      ? { employee: { employeeCode: sort.order } }
      : { totalTax: sort.order };

  const [items, total] = await prisma.$transaction([
    prisma.taxComputation.findMany({
      where,
      include: {
        employee: { select: EMPLOYEE_SUMMARY_SELECT },
        payrollTdsEntries: {
          where: query.payrollRunId
            ? { payrollItem: { payrollRunId: query.payrollRunId } }
            : undefined,
          orderBy: { createdAt: 'desc' },
          take: 1,
          select: {
            amount: true,
            taxDeductedYtd: true,
            taxableIncomeYtd: true,
          },
        },
      },
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.taxComputation.count({ where }),
  ]);

  const rows = items.map((computation) => {
    const currentPayrollTds = computation.payrollTdsEntries[0];
    return {
      employeeId: computation.employee.id,
      employeeCode: computation.employee.employeeCode,
      employeeName: employeeDisplayName(computation.employee),
      financialYear: computation.financialYear,
      taxRegime: computation.regime,
      taxableIncome: decimalToNumber(computation.taxableIncome),
      taxBeforeRebate: decimalToNumber(computation.taxBeforeRebate),
      rebate: decimalToNumber(computation.rebate),
      surcharge: decimalToNumber(computation.surcharge),
      cess: decimalToNumber(computation.cess),
      totalTax: decimalToNumber(computation.totalTax),
      taxAlreadyDeducted: decimalToNumber(computation.taxAlreadyDeducted),
      remainingTax: decimalToNumber(computation.remainingTax),
      currentPayrollTds: decimalToNumber(currentPayrollTds?.amount),
      ytdTaxDeducted: currentPayrollTds
        ? decimalToNumber(currentPayrollTds.taxDeductedYtd)
        : decimalToNumber(computation.taxAlreadyDeducted),
      ruleVersion: computation.ruleVersion,
    };
  });

  return { items: rows, total, page, limit };
}

export type TdsReportRow = Awaited<
  ReturnType<typeof generateTdsReport>
>['items'][number];

export const TDS_CSV_COLUMNS: {
  header: string;
  value: (row: TdsReportRow) => string | number;
}[] = [
  { header: 'Employee Code', value: (r) => r.employeeCode },
  { header: 'Employee Name', value: (r) => r.employeeName },
  { header: 'Financial Year', value: (r) => r.financialYear },
  { header: 'Tax Regime', value: (r) => r.taxRegime },
  { header: 'Taxable Income', value: (r) => r.taxableIncome },
  { header: 'Tax Before Rebate', value: (r) => r.taxBeforeRebate },
  { header: 'Rebate', value: (r) => r.rebate },
  { header: 'Surcharge', value: (r) => r.surcharge },
  { header: 'Cess', value: (r) => r.cess },
  { header: 'Total Tax', value: (r) => r.totalTax },
  { header: 'Tax Already Deducted', value: (r) => r.taxAlreadyDeducted },
  { header: 'Remaining Tax', value: (r) => r.remainingTax },
  { header: 'Current Payroll TDS', value: (r) => r.currentPayrollTds },
  { header: 'YTD Tax Deducted', value: (r) => r.ytdTaxDeducted },
  { header: 'Rule Version', value: (r) => r.ruleVersion ?? '' },
];
