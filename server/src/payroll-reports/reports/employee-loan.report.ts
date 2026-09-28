import type { Prisma } from '../../../generated/prisma/client';
import type { PrismaService } from '../../prisma/prisma.service';
import type { QueryPayrollReportDto } from '../dto/query-payroll-report.dto';
import { decimalToNumber } from '../util/decimal.util';
import {
  buildPayrollItemWhere,
  employeeDisplayName,
} from '../util/payroll-item-where.util';

/**
 * There is no Loan/LoanRecovery model in the schema — only ad-hoc
 * `PayrollAdjustment` rows of type LOAN or ADVANCE on a single payroll item,
 * which record just "this amount was deducted this month for this reason".
 * They carry no link between a month's recovery and the loan it belongs to,
 * no original principal, and no running outstanding balance, so an "Original
 * Amount / Recovered Amount / Outstanding Amount" ledger genuinely cannot be
 * derived from the current schema without inventing a new model — which is
 * out of scope for this task (see instructions: do not create a new loan
 * system). This report is therefore explicitly marked unsupported and
 * returns the raw LOAN/ADVANCE adjustments as the closest available data,
 * rather than fabricating loan balances.
 */
export async function generateEmployeeLoanReport(
  prisma: PrismaService,
  query: QueryPayrollReportDto,
  scopedEmployeeId: string | null,
) {
  const page = query.page ?? 1;
  const limit = query.limit ?? 20;

  const payrollItemWhere = buildPayrollItemWhere(query, scopedEmployeeId);
  const where: Prisma.PayrollAdjustmentWhereInput = {
    type: { in: ['LOAN', 'ADVANCE'] },
    payrollItem: payrollItemWhere,
  };

  const [items, total] = await prisma.$transaction([
    prisma.payrollAdjustment.findMany({
      where,
      include: {
        payrollItem: {
          select: {
            employee: {
              select: {
                id: true,
                employeeCode: true,
                firstName: true,
                lastName: true,
                displayName: true,
              },
            },
            payrollRun: { select: { payrollMonth: true, payrollYear: true } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.payrollAdjustment.count({ where }),
  ]);

  const rows = items.map((adjustment) => ({
    employeeId: adjustment.payrollItem.employee.id,
    employeeCode: adjustment.payrollItem.employee.employeeCode,
    employeeName: employeeDisplayName(adjustment.payrollItem.employee),
    loanType: adjustment.type,
    name: adjustment.name,
    currentDeduction: decimalToNumber(adjustment.amount),
    loanStatus: adjustment.status,
    reason: adjustment.reason,
    payrollMonth: adjustment.payrollItem.payrollRun.payrollMonth,
    payrollYear: adjustment.payrollItem.payrollRun.payrollYear,
    // Explicitly null — see the module doc comment above.
    originalAmount: null,
    recoveredAmount: null,
    outstandingAmount: null,
  }));

  return {
    supported: false,
    message:
      'Employee loan tracking is not implemented in the current schema. ' +
      'Only ad-hoc LOAN/ADVANCE payroll adjustments exist (no original ' +
      'amount, recovered total or outstanding balance is tracked). The ' +
      'rows below are the raw adjustments, not a computed loan ledger.',
    items: rows,
    total,
    page,
    limit,
  };
}

export type EmployeeLoanReportRow = Awaited<
  ReturnType<typeof generateEmployeeLoanReport>
>['items'][number];

export const EMPLOYEE_LOAN_CSV_COLUMNS: {
  header: string;
  value: (row: EmployeeLoanReportRow) => string | number;
}[] = [
  { header: 'Employee Code', value: (r) => r.employeeCode },
  { header: 'Employee Name', value: (r) => r.employeeName },
  { header: 'Loan Type', value: (r) => r.loanType },
  { header: 'Name', value: (r) => r.name },
  { header: 'Original Amount', value: () => '' },
  { header: 'Recovered Amount', value: () => '' },
  { header: 'Outstanding Amount', value: () => '' },
  { header: 'Current Deduction', value: (r) => r.currentDeduction },
  { header: 'Loan Status', value: (r) => r.loanStatus },
  { header: 'Payroll Month', value: (r) => r.payrollMonth },
  { header: 'Payroll Year', value: (r) => r.payrollYear },
];
