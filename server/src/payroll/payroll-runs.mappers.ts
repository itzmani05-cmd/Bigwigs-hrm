import type {
  PayrollRun,
  PayrollRunStatus,
  Prisma,
} from '../../generated/prisma/client';
import { monthLabel } from './engine/period';
import {
  dateKeyOrNull,
  EMPLOYEE_BRIEF_SELECT,
  num,
  numOrNull,
  toEmployeeBrief,
} from './payroll.util';

// The shapes PayrollRunsService returns, kept apart from its database and
// lifecycle logic so each can be read (and tested) on its own.

export const TIMELINE_STEPS = [
  'PREPARATION',
  'CALCULATION',
  'APPROVAL',
  'FINALIZATION',
  'PAYMENT',
  'PAYSLIP',
] as const;
type TimelineStep = (typeof TIMELINE_STEPS)[number] | 'COMPLETED';

/** Where a run is in the prepare → calculate → approve → finalize → pay → publish flow. */
export const timelineStep = (
  status: PayrollRunStatus | null,
  unpaidPayments: number,
  unpublishedPayslips: number,
): TimelineStep => {
  switch (status) {
    case null:
    case 'DRAFT':
    case 'CANCELLED':
      return 'PREPARATION';
    case 'CALCULATED':
      return 'APPROVAL';
    case 'APPROVED':
      return 'FINALIZATION';
    default:
      if (unpaidPayments > 0) return 'PAYMENT';
      if (unpublishedPayslips > 0) return 'PAYSLIP';
      return 'COMPLETED';
  }
};

export const ITEM_DETAIL_INCLUDE = {
  employee: {
    select: {
      ...EMPLOYEE_BRIEF_SELECT,
      personalInfo: { select: { state: true } },
    },
  },
  lines: {
    orderBy: { displayOrder: 'asc' },
    include: { component: { select: { code: true, name: true } } },
  },
  lopEntries: { orderBy: { date: 'asc' } },
  adjustments: { orderBy: { createdAt: 'asc' } },
  statutoryContributions: true,
  payrollTds: { include: { taxComputation: true } },
  payments: { orderBy: { createdAt: 'desc' } },
  payslip: true,
} as const satisfies Prisma.PayrollItemInclude;

export const ITEM_ROW_INCLUDE = {
  employee: {
    select: {
      ...EMPLOYEE_BRIEF_SELECT,
      shift: { select: { id: true, name: true, code: true } },
    },
  },
  payments: {
    orderBy: { createdAt: 'desc' },
    take: 1,
    select: { id: true, status: true },
  },
  payslip: { select: { id: true, status: true, payslipNumber: true } },
  _count: { select: { adjustments: true } },
} as const satisfies Prisma.PayrollItemInclude;

type PayrollItemDetailSource = Prisma.PayrollItemGetPayload<{
  include: typeof ITEM_DETAIL_INCLUDE;
}>;

type PayrollItemRowSource = Prisma.PayrollItemGetPayload<{
  include: typeof ITEM_ROW_INCLUDE;
}>;

/** One employee's row in a run's item table. */
export const toPayrollItemRow = (item: PayrollItemRowSource) => ({
  id: item.id,
  employee: toEmployeeBrief(item.employee),
  shift: item.employee.shift,
  status: item.status,
  monthlyGross: num(item.monthlyGross),
  paidDays: num(item.paidDays),
  lopDays: num(item.lopDays),
  grossEarnings: num(item.grossEarnings),
  totalEarnings: num(item.totalEarnings),
  totalDeductions: num(item.totalDeductions),
  totalEmployerContributions: num(item.totalEmployerContributions),
  netSalary: num(item.netSalary),
  adjustmentCount: item._count.adjustments,
  payment: item.payments[0] ?? null,
  payslip: item.payslip,
});

/** Everything about one employee's payroll in a run. */
export const toPayrollItemDetail = (item: PayrollItemDetailSource) => {
  const lines = item.lines.map((line) => ({
    id: line.id,
    code: line.component.code,
    name: line.component.name,
    type: line.type,
    quantity: numOrNull(line.quantity),
    rate: numOrNull(line.rate),
    baseAmount: numOrNull(line.baseAmount),
    amount: num(line.amount),
    description: line.calculationDescription,
  }));
  const tax = item.payrollTds?.taxComputation;
  return {
    id: item.id,
    payrollRunId: item.payrollRunId,
    employee: {
      ...toEmployeeBrief(item.employee),
      state: item.employee.personalInfo?.state ?? null,
    },
    status: item.status,
    monthlyGross: num(item.monthlyGross),
    monthlyCtc: numOrNull(item.monthlyCtc),
    attendance: {
      calendarDays: item.calendarDays,
      workingDays: num(item.workingDays),
      paidDays: num(item.paidDays),
      presentDays: num(item.presentDays),
      absentDays: num(item.absentDays),
      paidLeaveDays: num(item.paidLeaveDays),
      unpaidLeaveDays: num(item.unpaidLeaveDays),
      halfDays: num(item.halfDays),
    },
    lop: {
      days: num(item.lopDays),
      baseAmount: num(item.lopBaseAmount),
      dailyRate: num(item.lopDailyRate),
      amount: num(item.lopAmount),
      entries: item.lopEntries.map((entry) => ({
        date: dateKeyOrNull(entry.date),
        days: num(entry.days),
        source: entry.source,
        reason: entry.reason,
        amount: num(entry.amount),
      })),
    },
    earnings: lines.filter(
      (l) => l.type === 'EARNING' || l.type === 'REIMBURSEMENT',
    ),
    deductions: lines.filter((l) => l.type === 'DEDUCTION'),
    employerContributions: lines.filter(
      (l) => l.type === 'EMPLOYER_CONTRIBUTION',
    ),
    adjustments: item.adjustments.map((a) => ({
      id: a.id,
      type: a.type,
      name: a.name,
      amount: num(a.amount),
      isEarning: a.isEarning,
      taxable: a.taxable,
      status: a.status,
      reason: a.reason,
    })),
    statutoryContributions: item.statutoryContributions.map((c) => ({
      type: c.type,
      side: c.side,
      subType: c.subType,
      wageBase: num(c.wageBase),
      rate: num(c.rate),
      amount: num(c.amount),
      description: c.calculationDescription,
    })),
    tds: item.payrollTds
      ? {
          amount: num(item.payrollTds.amount),
          financialYear: item.payrollTds.financialYear,
          taxableIncomeYtd: num(item.payrollTds.taxableIncomeYtd),
          taxDeductedYtd: num(item.payrollTds.taxDeductedYtd),
          description: item.payrollTds.calculationDescription,
          computation: tax
            ? {
                regime: tax.regime,
                annualGross: num(tax.annualGross),
                exemptions: num(tax.exemptions),
                deductions: num(tax.deductions),
                taxableIncome: num(tax.taxableIncome),
                totalTax: num(tax.totalTax),
                remainingTax: num(tax.remainingTax),
              }
            : null,
        }
      : null,
    totals: {
      grossEarnings: num(item.grossEarnings),
      totalEarnings: num(item.totalEarnings),
      totalDeductions: num(item.totalDeductions),
      totalEmployerContributions: num(item.totalEmployerContributions),
      netSalary: num(item.netSalary),
      employerCost: num(item.employerCost),
      pfWage: num(item.pfWage),
      esiWage: num(item.esiWage),
      taxableIncome: num(item.taxableIncome),
    },
    payments: item.payments.map((p) => ({
      id: p.id,
      amount: num(p.amount),
      method: p.method,
      status: p.status,
      transactionRef: p.transactionRef,
      paidAt: p.paidAt,
      failedAt: p.failedAt,
      failureReason: p.failureReason,
    })),
    payslip: item.payslip,
  };
};

export const emptyRunTotals = () => ({
  employees: 0,
  grossEarnings: 0,
  totalEarnings: 0,
  totalDeductions: 0,
  totalEmployerContributions: 0,
  netSalary: 0,
  employerCost: 0,
});

export const toRunSummary = (run: PayrollRun) => ({
  id: run.id,
  payrollMonth: run.payrollMonth,
  payrollYear: run.payrollYear,
  label: monthLabel(run.payrollMonth, run.payrollYear),
  periodStart: dateKeyOrNull(run.periodStart),
  periodEnd: dateKeyOrNull(run.periodEnd),
  payDate: dateKeyOrNull(run.payDate),
  status: run.status,
  calculatedAt: run.calculatedAt,
  approvedAt: run.approvedAt,
  finalizedAt: run.finalizedAt,
  createdAt: run.createdAt,
});

type CountRow = { status: string; _count: unknown };

const countOf = (rows: CountRow[], status: string) =>
  (
    rows.find((r) => r.status === status)?._count as
      { _all: number } | undefined
  )?._all ?? 0;

/**
 * Item, payment and payslip progress for a run's overview, plus where it
 * sits on the timeline.
 */
export const summarizeRunProgress = (
  runStatus: PayrollRunStatus,
  itemCounts: CountRow[],
  payments: Array<CountRow & { _sum: { amount: unknown } }>,
  payslips: CountRow[],
) => {
  const paymentAmount = (status: string) =>
    num(
      payments.find((p) => p.status === status)?._sum.amount as
        Prisma.Decimal | number | null | undefined,
    );
  const unpaid = ['PENDING', 'PROCESSING', 'FAILED'].reduce(
    (sum, status) => sum + countOf(payments, status),
    0,
  );
  const unpublished =
    countOf(payslips, 'GENERATED') + countOf(payslips, 'REGENERATED');

  return {
    itemCounts: {
      calculated: countOf(itemCounts, 'CALCULATED'),
      hold: countOf(itemCounts, 'HOLD'),
    },
    payments: {
      pending: countOf(payments, 'PENDING') + countOf(payments, 'PROCESSING'),
      failed: countOf(payments, 'FAILED'),
      paid: countOf(payments, 'PAID'),
      pendingAmount:
        paymentAmount('PENDING') +
        paymentAmount('PROCESSING') +
        paymentAmount('FAILED'),
      paidAmount: paymentAmount('PAID'),
    },
    payslips: {
      generated: unpublished,
      published: countOf(payslips, 'PUBLISHED'),
    },
    timeline: {
      steps: TIMELINE_STEPS,
      current: timelineStep(runStatus, unpaid, unpublished),
    },
  };
};
