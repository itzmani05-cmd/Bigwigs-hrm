import type { Prisma, StatutoryType } from '../../../generated/prisma/client';
import type { PrismaService } from '../../prisma/prisma.service';
import type { QueryPayrollReportDto } from '../dto/query-payroll-report.dto';
import {
  buildPayrollItemWhere,
  EMPLOYEE_SUMMARY_SELECT,
} from './payroll-item-where.util';
import { resolveSort } from './sort.util';

export const STATUTORY_REPORT_SORT_FIELDS = ['employeeCode'] as const;

/**
 * Shared query shape for the PF, ESI and Professional Tax reports: one row
 * per PayrollItem (i.e. per employee per payroll run) that has at least one
 * `StatutoryContribution` of the requested type, with only that type's
 * contribution rows attached. The employee-side/employer-side split, wage
 * base, rate and rule version are read straight from the values payroll
 * already calculated — never recomputed or hardcoded here.
 *
 * `personalInfo.state` is always selected (even for PF/ESI, which don't use
 * it) — it's a single cheap extra column, and conditionally shaping the
 * `select` per report would make this helper's return type unnecessarily
 * fragile for no real saving.
 */
function statutoryPayrollItemInclude(type: StatutoryType) {
  return {
    employee: {
      select: {
        ...EMPLOYEE_SUMMARY_SELECT,
        personalInfo: { select: { state: true } },
      },
    },
    payrollRun: {
      select: { id: true, payrollMonth: true, payrollYear: true },
    },
    statutoryContributions: {
      where: { type },
      select: {
        side: true,
        subType: true,
        wageBase: true,
        rate: true,
        amount: true,
        ruleVersion: true,
        calculationDescription: true,
      },
    },
  } as const;
}

export async function queryStatutoryPayrollItems(
  prisma: PrismaService,
  query: QueryPayrollReportDto,
  scopedEmployeeId: string | null,
  type: StatutoryType,
) {
  const page = query.page ?? 1;
  const limit = query.limit ?? 20;

  const where: Prisma.PayrollItemWhereInput = {
    ...buildPayrollItemWhere(query, scopedEmployeeId),
    statutoryContributions: { some: { type } },
  };

  resolveSort(
    query.sortBy,
    query.sortOrder,
    STATUTORY_REPORT_SORT_FIELDS,
    'employeeCode',
  );
  const orderBy: Prisma.PayrollItemOrderByWithRelationInput = {
    employee: { employeeCode: query.sortOrder === 'desc' ? 'desc' : 'asc' },
  };

  const [items, total] = await prisma.$transaction([
    prisma.payrollItem.findMany({
      where,
      include: statutoryPayrollItemInclude(type),
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.payrollItem.count({ where }),
  ]);

  return { items, total, page, limit };
}
