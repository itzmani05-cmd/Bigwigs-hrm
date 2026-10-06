import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type {
  PayrollPaymentMethod,
  PayrollRun,
  PayrollRunStatus,
  Prisma,
} from '../../generated/prisma/client';
import { AuditService } from '../audit/audit.service';
import { PrismaService } from '../prisma/prisma.service';
import type {
  CreateAdjustmentDto,
  CreatePayrollRunDto,
  MarkPaymentsPaidDto,
  QueryPayrollItemsDto,
  QueryPayrollRunsDto,
  UpdatePayrollRunDto,
} from './dto/payroll-run.dto';
import { monthLabel, payrollPeriod } from './engine/period';
import { PayrollCalculationService } from './payroll-calculation.service';
import {
  dateKeyOrNull,
  EMPLOYEE_BRIEF_SELECT,
  employeeSearchWhere,
  latestAuditEntries,
  num,
  numOrNull,
  paginate,
  toDate,
  toEmployeeBrief,
} from './payroll.util';

const MONTHS = Array.from({ length: 12 }, (_, i) =>
  new Date(Date.UTC(2000, i, 1)).toLocaleString('en-US', {
    month: 'long',
    timeZone: 'UTC',
  }),
);

const RUN_AUDIT_ACTIONS = {
  created: 'PAYROLL_RUN_CREATED',
  calculated: 'PAYROLL_RUN_CALCULATED',
  approved: 'PAYROLL_RUN_APPROVED',
  reopened: 'PAYROLL_RUN_REOPENED',
  finalized: 'PAYROLL_RUN_FINALIZED',
  cancelled: 'PAYROLL_RUN_CANCELLED',
} as const;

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

const ITEM_DETAIL_INCLUDE = {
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

@Injectable()
export class PayrollRunsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly calculation: PayrollCalculationService,
    private readonly audit: AuditService,
  ) {}

  async list(query: QueryPayrollRunsDto) {
    const search = query.search?.trim().toLowerCase();
    const searchMonths = search
      ? MONTHS.flatMap((name, i) =>
          name.toLowerCase().startsWith(search) ? [i + 1] : [],
        )
      : [];
    const searchYear =
      search && /^\d{4}$/.test(search) ? Number(search) : undefined;
    const where: Prisma.PayrollRunWhereInput = {
      status: query.status,
      payrollYear: query.year ?? searchYear,
      ...(search && !searchYear ? { payrollMonth: { in: searchMonths } } : {}),
    };

    const [runs, total, byStatus] = await this.prisma.$transaction([
      this.prisma.payrollRun.findMany({
        where,
        orderBy: [{ payrollYear: 'desc' }, { payrollMonth: 'desc' }],
        ...paginate(query.page, query.limit),
      }),
      this.prisma.payrollRun.count({ where }),
      this.prisma.payrollRun.groupBy({
        by: ['status'],
        orderBy: { status: 'asc' },
        _count: { _all: true },
      }),
    ]);

    const [totals, creators] = await Promise.all([
      this.runTotals(runs.map((r) => r.id)),
      latestAuditEntries(
        this.prisma,
        'PayrollRun',
        runs.map((r) => r.id),
        [RUN_AUDIT_ACTIONS.created],
      ),
    ]);
    const counts = Object.fromEntries(
      byStatus.map((row) => [
        row.status,
        (row._count as { _all: number })._all,
      ]),
    );

    return {
      items: runs.map((run) => ({
        ...this.toSummary(run),
        ...(totals.get(run.id) ?? this.emptyTotals()),
        createdBy: creators.get(run.id)?.actorName ?? null,
      })),
      total,
      page: query.page ?? 1,
      limit: query.limit ?? 20,
      stats: {
        total: Object.values(counts).reduce((a, b) => a + b, 0),
        draft: counts.DRAFT ?? 0,
        calculated: counts.CALCULATED ?? 0,
        approved: counts.APPROVED ?? 0,
        finalized: counts.FINALIZED ?? 0,
        cancelled: counts.CANCELLED ?? 0,
      },
    };
  }

  async get(id: string) {
    const run = await this.findOrThrow(id);
    const [totals, itemCounts, payments, payslips, history, readiness] =
      await Promise.all([
        this.runTotals([id]),
        this.prisma.payrollItem.groupBy({
          by: ['status'],
          where: { payrollRunId: id },
          orderBy: { status: 'asc' },
          _count: { _all: true },
        }),
        this.prisma.payrollPayment.groupBy({
          by: ['status'],
          where: { payrollItem: { payrollRunId: id } },
          orderBy: { status: 'asc' },
          _count: { _all: true },
          _sum: { amount: true },
        }),
        this.prisma.payslip.groupBy({
          by: ['status'],
          where: { payrollItem: { payrollRunId: id } },
          orderBy: { status: 'asc' },
          _count: { _all: true },
        }),
        this.runHistory(id),
        run.status === 'DRAFT' || run.status === 'CALCULATED'
          ? this.calculation.readiness(run)
          : Promise.resolve(null),
      ]);

    const countOf = (
      rows: Array<{ status: string; _count: unknown }>,
      status: string,
    ) =>
      (
        rows.find((r) => r.status === status)?._count as
          { _all: number } | undefined
      )?._all ?? 0;
    const paymentAmount = (status: string) =>
      num(payments.find((p) => p.status === status)?._sum.amount);
    const unpaid = ['PENDING', 'PROCESSING', 'FAILED'].reduce(
      (s, st) => s + countOf(payments, st),
      0,
    );
    const unpublished =
      countOf(payslips, 'GENERATED') + countOf(payslips, 'REGENERATED');

    return {
      ...this.toSummary(run),
      ...(totals.get(id) ?? this.emptyTotals()),
      lopCalculationMethod: run.lopCalculationMethod,
      statutoryRuleVersion: run.statutoryRuleVersion,
      notes: run.notes,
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
        current: timelineStep(run.status, unpaid, unpublished),
      },
      history,
      readiness,
    };
  }

  async items(id: string, query: QueryPayrollItemsDto) {
    await this.findOrThrow(id);
    const where: Prisma.PayrollItemWhereInput = {
      payrollRunId: id,
      status: query.status,
      employee: {
        departmentId: query.departmentId,
        ...(employeeSearchWhere(query.search) ?? {}),
      },
    };
    const [items, total] = await this.prisma.$transaction([
      this.prisma.payrollItem.findMany({
        where,
        include: {
          employee: { select: EMPLOYEE_BRIEF_SELECT },
          payments: {
            orderBy: { createdAt: 'desc' },
            take: 1,
            select: { id: true, status: true },
          },
          payslip: { select: { id: true, status: true, payslipNumber: true } },
          _count: { select: { adjustments: true } },
        },
        orderBy: { employee: { employeeCode: 'asc' } },
        ...paginate(query.page, query.limit ?? 50),
      }),
      this.prisma.payrollItem.count({ where }),
    ]);
    return {
      items: items.map((item) => ({
        id: item.id,
        employee: toEmployeeBrief(item.employee),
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
      })),
      total,
      page: query.page ?? 1,
      limit: query.limit ?? 50,
    };
  }

  async item(id: string, itemId: string) {
    const item = await this.prisma.payrollItem.findFirst({
      where: { id: itemId, payrollRunId: id },
      include: ITEM_DETAIL_INCLUDE,
    });
    if (!item) throw new NotFoundException('Payroll item not found');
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
  }

  // --- Lifecycle ------------------------------------------------------------

  async create(dto: CreatePayrollRunDto, actorId: string) {
    const period = payrollPeriod(dto.payrollMonth, dto.payrollYear);
    const existing = await this.prisma.payrollRun.findUnique({
      where: {
        payrollMonth_payrollYear: {
          payrollMonth: dto.payrollMonth,
          payrollYear: dto.payrollYear,
        },
      },
    });
    if (existing && existing.status !== 'CANCELLED') {
      throw new ConflictException(
        `A payroll run for ${monthLabel(dto.payrollMonth, dto.payrollYear)} already exists`,
      );
    }
    const data = {
      periodStart: toDate(period.start),
      periodEnd: toDate(period.end),
      payDate: dto.payDate ? toDate(dto.payDate) : null,
      lopCalculationMethod: dto.lopCalculationMethod ?? 'CALENDAR_DAYS',
      notes: dto.notes ?? null,
      status: 'DRAFT' as const,
      calculatedAt: null,
      approvedAt: null,
      finalizedAt: null,
      statutoryRuleVersion: null,
    };

    // Month/year is unique even across cancelled runs, so a cancelled run is
    // reused as the new draft rather than blocking the month forever.
    const run = existing
      ? await this.prisma.$transaction(async (tx) => {
          await tx.payrollItem.deleteMany({
            where: { payrollRunId: existing.id },
          });
          return tx.payrollRun.update({ where: { id: existing.id }, data });
        })
      : await this.prisma.payrollRun.create({
          data: {
            payrollMonth: dto.payrollMonth,
            payrollYear: dto.payrollYear,
            ...data,
          },
        });

    await this.log(actorId, RUN_AUDIT_ACTIONS.created, run);
    return this.get(run.id);
  }

  async update(id: string, dto: UpdatePayrollRunDto, actorId: string) {
    const run = await this.findOrThrow(id);
    this.assertStatus(run, ['DRAFT', 'CALCULATED'], 'edited');
    const methodChanged =
      dto.lopCalculationMethod !== undefined &&
      dto.lopCalculationMethod !== run.lopCalculationMethod;
    await this.prisma.payrollRun.update({
      where: { id },
      data: {
        payDate:
          dto.payDate !== undefined
            ? dto.payDate
              ? toDate(dto.payDate)
              : null
            : undefined,
        lopCalculationMethod: dto.lopCalculationMethod,
        notes: dto.notes,
      },
    });
    if (methodChanged && run.status === 'CALCULATED') {
      await this.calculation.calculate(id);
      await this.log(actorId, RUN_AUDIT_ACTIONS.calculated, run, {
        reason: 'LOP method changed',
      });
    }
    return this.get(id);
  }

  async calculate(id: string, actorId: string) {
    const run = await this.findOrThrow(id);
    const result = await this.calculation.calculate(id);
    await this.log(actorId, RUN_AUDIT_ACTIONS.calculated, run, {
      calculated: result.calculated,
      skipped: result.skipped.length,
    });
    return { run: await this.get(id), ...result };
  }

  async approve(id: string, actorId: string) {
    const run = await this.findOrThrow(id);
    this.assertStatus(run, ['CALCULATED'], 'approved');
    const items = await this.prisma.payrollItem.count({
      where: { payrollRunId: id },
    });
    if (items === 0) {
      throw new ConflictException(
        'This run has no employees to pay; calculate it first',
      );
    }
    await this.prisma.payrollRun.update({
      where: { id },
      data: { status: 'APPROVED', approvedAt: new Date() },
    });
    await this.log(actorId, RUN_AUDIT_ACTIONS.approved, run);
    return this.get(id);
  }

  async reopen(id: string, actorId: string) {
    const run = await this.findOrThrow(id);
    this.assertStatus(run, ['APPROVED'], 'reopened');
    await this.prisma.payrollRun.update({
      where: { id },
      data: { status: 'CALCULATED', approvedAt: null },
    });
    await this.log(actorId, RUN_AUDIT_ACTIONS.reopened, run);
    return this.get(id);
  }

  /**
   * Locks the run (the database refuses any later change to its items) and
   * queues a payment and payslip for every employee not on hold.
   */
  async finalize(
    id: string,
    paymentMethod: PayrollPaymentMethod | undefined,
    actorId: string,
  ) {
    const run = await this.findOrThrow(id);
    this.assertStatus(run, ['APPROVED'], 'finalized');
    const items = await this.prisma.payrollItem.findMany({
      where: { payrollRunId: id, status: { not: 'HOLD' } },
      select: {
        id: true,
        netSalary: true,
        employee: { select: { employeeCode: true } },
      },
    });

    await this.prisma.$transaction(async (tx) => {
      await tx.payrollPayment.createMany({
        data: items.map((item) => ({
          payrollItemId: item.id,
          amount: item.netSalary,
          method: paymentMethod ?? 'BANK_TRANSFER',
        })),
      });
      await tx.payslip.createMany({
        data: items.map((item) => ({
          payrollItemId: item.id,
          payslipNumber: this.payslipNumber(run, item.employee.employeeCode),
        })),
        skipDuplicates: true,
      });
      // Must be last: once FINALIZED, triggers block writes to the items.
      await tx.payrollRun.update({
        where: { id },
        data: { status: 'FINALIZED', finalizedAt: new Date() },
      });
    });
    await this.log(actorId, RUN_AUDIT_ACTIONS.finalized, run, {
      employees: items.length,
    });
    return this.get(id);
  }

  async cancel(id: string, actorId: string) {
    const run = await this.findOrThrow(id);
    this.assertStatus(run, ['DRAFT', 'CALCULATED', 'APPROVED'], 'cancelled');
    await this.prisma.$transaction([
      this.prisma.payrollItem.deleteMany({ where: { payrollRunId: id } }),
      this.prisma.payrollRun.update({
        where: { id },
        data: { status: 'CANCELLED', calculatedAt: null, approvedAt: null },
      }),
    ]);
    await this.log(actorId, RUN_AUDIT_ACTIONS.cancelled, run);
    return this.get(id);
  }

  async remove(id: string) {
    const run = await this.findOrThrow(id);
    this.assertStatus(run, ['DRAFT', 'CANCELLED'], 'deleted');
    await this.prisma.payrollRun.delete({ where: { id } });
  }

  // --- Items ----------------------------------------------------------------

  async hold(id: string, itemId: string) {
    const run = await this.findOrThrow(id);
    this.assertStatus(run, ['CALCULATED', 'APPROVED'], 'changed');
    const item = await this.findItem(id, itemId);
    if (item.status === 'HOLD') return this.item(id, itemId);
    await this.prisma.payrollItem.update({
      where: { id: itemId },
      data: { status: 'HOLD' },
    });
    return this.item(id, itemId);
  }

  /**
   * Takes an employee off hold. Before finalization that just flips the item
   * back; after, the item is locked, so releasing queues its payment and
   * payslip instead.
   */
  async release(id: string, itemId: string, actorId: string) {
    const run = await this.findOrThrow(id);
    this.assertStatus(run, ['CALCULATED', 'APPROVED', 'FINALIZED'], 'changed');
    const item = await this.prisma.payrollItem.findFirst({
      where: { id: itemId, payrollRunId: id },
      include: {
        employee: { select: { employeeCode: true } },
        payslip: true,
        payments: true,
      },
    });
    if (!item) throw new NotFoundException('Payroll item not found');
    if (item.status !== 'HOLD') {
      throw new ConflictException('This employee is not on hold');
    }

    if (run.status !== 'FINALIZED') {
      await this.prisma.payrollItem.update({
        where: { id: itemId },
        data: { status: 'CALCULATED' },
      });
    } else {
      if (item.payments.length > 0) {
        throw new ConflictException(
          "This employee's held salary has already been released",
        );
      }
      await this.prisma.$transaction([
        this.prisma.payrollPayment.create({
          data: {
            payrollItemId: itemId,
            amount: item.netSalary,
            method: 'BANK_TRANSFER',
          },
        }),
        ...(item.payslip
          ? []
          : [
              this.prisma.payslip.create({
                data: {
                  payrollItemId: itemId,
                  payslipNumber: this.payslipNumber(
                    run,
                    item.employee.employeeCode,
                  ),
                },
              }),
            ]),
      ]);
      await this.audit.log({
        actorId,
        action: 'PAYROLL_ITEM_RELEASED',
        entityType: 'PayrollItem',
        entityId: itemId,
        metadata: { payrollRunId: id },
      });
    }
    return this.item(id, itemId);
  }

  async addAdjustment(
    id: string,
    itemId: string,
    dto: CreateAdjustmentDto,
    actorId: string,
  ) {
    const run = await this.findOrThrow(id);
    this.assertAdjustable(run);
    const item = await this.findItem(id, itemId);
    const adjustment = await this.prisma.payrollAdjustment.create({
      data: {
        payrollItemId: itemId,
        type: dto.type,
        name: dto.name,
        amount: dto.amount,
        isEarning: dto.isEarning,
        taxable: dto.taxable ?? dto.isEarning,
        reason: dto.reason,
        status: 'APPLIED',
        approvedAt: new Date(),
      },
    });
    const { skipped } = await this.calculation.calculate(
      id,
      [item.employeeId],
      {
        keepFailed: true,
      },
    );
    if (skipped.length) {
      // The adjustment would make the item invalid (e.g. negative net pay).
      // The previous item was kept, so removing the adjustment restores it.
      await this.prisma.payrollAdjustment.delete({
        where: { id: adjustment.id },
      });
      throw new BadRequestException(
        `${skipped[0].reason}. The adjustment was not applied.`,
      );
    }
    await this.audit.log({
      actorId,
      action: 'PAYROLL_ADJUSTMENT_ADDED',
      entityType: 'PayrollItem',
      entityId: itemId,
      metadata: {
        payrollRunId: id,
        type: dto.type,
        amount: dto.amount,
        isEarning: dto.isEarning,
      },
    });
    return this.currentItem(id, item.employeeId);
  }

  async removeAdjustment(
    id: string,
    itemId: string,
    adjustmentId: string,
    actorId: string,
  ) {
    const run = await this.findOrThrow(id);
    this.assertAdjustable(run);
    const item = await this.findItem(id, itemId);
    const adjustment = await this.prisma.payrollAdjustment.findFirst({
      where: { id: adjustmentId, payrollItemId: itemId },
    });
    if (!adjustment) throw new NotFoundException('Adjustment not found');
    await this.prisma.payrollAdjustment.delete({ where: { id: adjustmentId } });
    const { skipped } = await this.calculation.calculate(
      id,
      [item.employeeId],
      {
        keepFailed: true,
      },
    );
    if (skipped.length) {
      // e.g. removing a bonus leaves a recovery larger than pay; put it back.
      const { id: _id, createdAt: _c, updatedAt: _u, ...rest } = adjustment;
      void _id;
      void _c;
      void _u;
      await this.prisma.payrollAdjustment.create({ data: rest });
      throw new BadRequestException(
        `${skipped[0].reason}. The adjustment was kept.`,
      );
    }
    await this.audit.log({
      actorId,
      action: 'PAYROLL_ADJUSTMENT_REMOVED',
      entityType: 'PayrollItem',
      entityId: itemId,
      metadata: {
        payrollRunId: id,
        type: adjustment.type,
        amount: num(adjustment.amount),
      },
    });
    return this.currentItem(id, item.employeeId);
  }

  // --- Payments & payslips --------------------------------------------------

  async markPaid(id: string, dto: MarkPaymentsPaidDto, actorId: string) {
    const run = await this.findOrThrow(id);
    this.assertStatus(run, ['FINALIZED'], 'paid');
    const { count } = await this.prisma.payrollPayment.updateMany({
      where: {
        payrollItem: { payrollRunId: id },
        id: dto.paymentIds ? { in: dto.paymentIds } : undefined,
        status: { in: ['PENDING', 'PROCESSING', 'FAILED'] },
      },
      data: {
        status: 'PAID',
        method: dto.method,
        transactionRef: dto.transactionRef,
        paidAt: dto.paidAt ? new Date(dto.paidAt) : new Date(),
        failedAt: null,
        failureReason: null,
      },
    });
    await this.audit.log({
      actorId,
      action: 'PAYROLL_PAYMENTS_MARKED_PAID',
      entityType: 'PayrollRun',
      entityId: id,
      metadata: { count, transactionRef: dto.transactionRef ?? null },
    });
    return { updated: count, run: await this.get(id) };
  }

  async failPayment(
    id: string,
    paymentId: string,
    reason: string,
    actorId: string,
  ) {
    const payment = await this.prisma.payrollPayment.findFirst({
      where: { id: paymentId, payrollItem: { payrollRunId: id } },
    });
    if (!payment) throw new NotFoundException('Payment not found');
    if (payment.status === 'PAID' || payment.status === 'REVERSED') {
      throw new ConflictException(
        `A ${payment.status.toLowerCase()} payment can't be marked failed`,
      );
    }
    await this.prisma.payrollPayment.update({
      where: { id: paymentId },
      data: { status: 'FAILED', failedAt: new Date(), failureReason: reason },
    });
    await this.audit.log({
      actorId,
      action: 'PAYROLL_PAYMENT_FAILED',
      entityType: 'PayrollPayment',
      entityId: paymentId,
      metadata: { payrollRunId: id, reason },
    });
    return this.get(id);
  }

  async publishPayslips(
    id: string,
    payrollItemIds: string[] | undefined,
    actorId: string,
  ) {
    const run = await this.findOrThrow(id);
    this.assertStatus(run, ['FINALIZED'], 'published');
    const { count } = await this.prisma.payslip.updateMany({
      where: {
        payrollItem: { payrollRunId: id },
        payrollItemId: payrollItemIds ? { in: payrollItemIds } : undefined,
        status: { in: ['GENERATED', 'REGENERATED'] },
      },
      data: { status: 'PUBLISHED', publishedAt: new Date() },
    });
    await this.audit.log({
      actorId,
      action: 'PAYSLIPS_PUBLISHED',
      entityType: 'PayrollRun',
      entityId: id,
      metadata: { count },
    });
    return { published: count, run: await this.get(id) };
  }

  // --- helpers --------------------------------------------------------------

  async runTotals(runIds: string[]) {
    const totals = new Map<
      string,
      ReturnType<PayrollRunsService['emptyTotals']>
    >();
    if (runIds.length === 0) return totals;
    const rows = await this.prisma.payrollItem.groupBy({
      by: ['payrollRunId'],
      where: { payrollRunId: { in: runIds } },
      orderBy: { payrollRunId: 'asc' },
      _count: { _all: true },
      _sum: {
        grossEarnings: true,
        totalEarnings: true,
        totalDeductions: true,
        totalEmployerContributions: true,
        netSalary: true,
        employerCost: true,
      },
    });
    for (const row of rows) {
      const s = row._sum;
      totals.set(row.payrollRunId, {
        employees: row._count._all,
        grossEarnings: num(s.grossEarnings),
        totalEarnings: num(s.totalEarnings),
        totalDeductions: num(s.totalDeductions),
        totalEmployerContributions: num(s.totalEmployerContributions),
        netSalary: num(s.netSalary),
        employerCost: num(s.employerCost),
      });
    }
    return totals;
  }

  emptyTotals() {
    return {
      employees: 0,
      grossEarnings: 0,
      totalEarnings: 0,
      totalDeductions: 0,
      totalEmployerContributions: 0,
      netSalary: 0,
      employerCost: 0,
    };
  }

  toSummary(run: PayrollRun) {
    return {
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
    };
  }

  private async runHistory(id: string) {
    const entries = await this.prisma.auditLog.findMany({
      where: { entityType: 'PayrollRun', entityId: id },
      orderBy: { createdAt: 'asc' },
      include: { actor: { select: { fullName: true, email: true } } },
    });
    return entries.map((e) => ({
      action: e.action,
      at: e.createdAt,
      by: e.actor ? (e.actor.fullName ?? e.actor.email) : null,
    }));
  }

  /** Payslip numbers are unique per employee per month. */
  private payslipNumber(run: PayrollRun, employeeCode: string) {
    return `PS-${run.payrollYear}${String(run.payrollMonth).padStart(2, '0')}-${employeeCode}`;
  }

  /** After a recalculation the item has a new id; look it up by employee. */
  private async currentItem(runId: string, employeeId: string) {
    const item = await this.prisma.payrollItem.findUnique({
      where: { payrollRunId_employeeId: { payrollRunId: runId, employeeId } },
      select: { id: true },
    });
    if (!item)
      throw new NotFoundException('Payroll item not found after recalculation');
    return this.item(runId, item.id);
  }

  private assertAdjustable(run: PayrollRun) {
    if (run.status !== 'CALCULATED') {
      throw new ConflictException(
        run.status === 'APPROVED'
          ? 'Reopen the approved run to change adjustments'
          : `Adjustments can only be changed on a calculated run (this one is ${run.status.toLowerCase()})`,
      );
    }
  }

  private assertStatus(
    run: PayrollRun,
    allowed: PayrollRunStatus[],
    action: string,
  ) {
    if (!allowed.includes(run.status)) {
      throw new ConflictException(
        `A ${run.status.toLowerCase()} payroll run can't be ${action}`,
      );
    }
  }

  private async findOrThrow(id: string) {
    const run = await this.prisma.payrollRun.findUnique({ where: { id } });
    if (!run) throw new NotFoundException('Payroll run not found');
    return run;
  }

  private async findItem(runId: string, itemId: string) {
    const item = await this.prisma.payrollItem.findFirst({
      where: { id: itemId, payrollRunId: runId },
    });
    if (!item) throw new NotFoundException('Payroll item not found');
    return item;
  }

  private log(
    actorId: string,
    action: string,
    run: PayrollRun,
    metadata: Record<string, unknown> = {},
  ) {
    return this.audit.log({
      actorId,
      action,
      entityType: 'PayrollRun',
      entityId: run.id,
      metadata: {
        payrollMonth: run.payrollMonth,
        payrollYear: run.payrollYear,
        ...metadata,
      },
    });
  }
}
