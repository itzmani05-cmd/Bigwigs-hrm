import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client';
import { toCsv, type CsvColumn } from '../payroll-reports/util/csv.util';
import type {
  PayrollPaymentMethod,
  PayrollRun,
  PayrollRunStatus,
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
  emptyRunTotals,
  ITEM_DETAIL_INCLUDE,
  ITEM_ROW_INCLUDE,
  summarizeRunProgress,
  toPayrollItemDetail,
  toPayrollItemRow,
  toRunSummary,
} from './payroll-runs.mappers';
import {
  employeeSearchWhere,
  latestAuditEntries,
  num,
  paginate,
  toDate,
  withAdvisoryLock,
} from './payroll.util';

export { TIMELINE_STEPS, timelineStep } from './payroll-runs.mappers';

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

/**
 * Makes calls on the same payroll run take turns. Two people approving,
 * finalizing or adjusting one run at once used to collide in the database and
 * fail with a 500; now the second waits, then sees the run's new state and
 * gets the proper 4xx. The first argument must be the run id.
 */
function OneAtATimePerRun() {
  return <A extends unknown[], R>(
    _target: PayrollRunsService,
    _key: string,
    descriptor: TypedPropertyDescriptor<(id: string, ...args: A) => Promise<R>>,
  ) => {
    const original = descriptor.value!;
    descriptor.value = function (
      this: PayrollRunsService,
      id: string,
      ...args: A
    ) {
      return this.withRunLock(
        id,
        () => original.call(this, id, ...args) as Promise<R>,
      );
    };
  };
}

@Injectable()
export class PayrollRunsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly calculation: PayrollCalculationService,
    private readonly audit: AuditService,
  ) {}

  /** Runs `fn` once any other operation on this run has finished. */
  withRunLock<T>(id: string, fn: () => Promise<T>): Promise<T> {
    return withAdvisoryLock(this.prisma, `payroll-run:${id}`, fn);
  }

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

    const progress = summarizeRunProgress(
      run.status,
      itemCounts,
      payments,
      payslips,
    );

    return {
      ...this.toSummary(run),
      ...(totals.get(id) ?? this.emptyTotals()),
      lopCalculationMethod: run.lopCalculationMethod,
      statutoryRuleVersion: run.statutoryRuleVersion,
      notes: run.notes,
      ...progress,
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
        include: ITEM_ROW_INCLUDE,
        orderBy: { employee: { employeeCode: 'asc' } },
        ...paginate(query.page, query.limit ?? 50),
      }),
      this.prisma.payrollItem.count({ where }),
    ]);
    return {
      items: items.map(toPayrollItemRow),
      total,
      page: query.page ?? 1,
      limit: query.limit ?? 50,
    };
  }

  /** Every employee in the run, with all pay components, as one CSV. */
  async exportCsv(id: string) {
    const run = await this.findOrThrow(id);
    const items = await this.prisma.payrollItem.findMany({
      where: { payrollRunId: id },
      include: ITEM_DETAIL_INCLUDE,
      orderBy: { employee: { employeeCode: 'asc' } },
    });
    const shifts = new Map(
      (
        await this.prisma.employee.findMany({
          where: { id: { in: items.map((i) => i.employeeId) } },
          select: { id: true, shift: { select: { name: true } } },
        })
      ).map((e) => [e.id, e.shift?.name ?? '']),
    );
    const rows = items.map((item) => ({
      detail: toPayrollItemDetail(item),
      shift: shifts.get(item.employeeId) ?? '',
    }));
    type Row = (typeof rows)[number];

    // One column per component, in first-seen order, so every employee lines up.
    const componentColumns = (
      key: 'earnings' | 'deductions' | 'employerContributions',
      suffix: string,
    ): CsvColumn<Row>[] => {
      const names = new Map<string, string>();
      for (const row of rows)
        for (const line of row.detail[key]) names.set(line.code, line.name);
      return [...names].map(([code, name]) => ({
        header: `${name} (${suffix})`,
        value: (row) =>
          row.detail[key].find((l) => l.code === code)?.amount ?? 0,
      }));
    };

    const columns: CsvColumn<Row>[] = [
      {
        header: 'Payroll Month',
        value: () => monthLabel(run.payrollMonth, run.payrollYear),
      },
      { header: 'Run Status', value: () => run.status },
      { header: 'Employee ID', value: (r) => r.detail.employee.employeeCode },
      { header: 'Employee Name', value: (r) => r.detail.employee.name },
      { header: 'Email', value: (r) => r.detail.employee.email },
      {
        header: 'Department',
        value: (r) => r.detail.employee.department?.name,
      },
      {
        header: 'Designation',
        value: (r) => r.detail.employee.designation?.name,
      },
      { header: 'Shift', value: (r) => r.shift },
      {
        header: 'Employment Type',
        value: (r) => r.detail.employee.employmentType,
      },
      { header: 'Item Status', value: (r) => r.detail.status },
      {
        header: 'Calendar Days',
        value: (r) => r.detail.attendance.calendarDays,
      },
      { header: 'Working Days', value: (r) => r.detail.attendance.workingDays },
      { header: 'Present Days', value: (r) => r.detail.attendance.presentDays },
      { header: 'Absent Days', value: (r) => r.detail.attendance.absentDays },
      {
        header: 'Paid Leave Days',
        value: (r) => r.detail.attendance.paidLeaveDays,
      },
      {
        header: 'Unpaid Leave Days',
        value: (r) => r.detail.attendance.unpaidLeaveDays,
      },
      { header: 'Paid Days', value: (r) => r.detail.attendance.paidDays },
      { header: 'LOP Days', value: (r) => r.detail.lop.days },
      { header: 'LOP Amount', value: (r) => r.detail.lop.amount },
      { header: 'Monthly Gross', value: (r) => r.detail.monthlyGross },
      ...componentColumns('earnings', 'Earning'),
      { header: 'Total Earnings', value: (r) => r.detail.totals.totalEarnings },
      ...componentColumns('deductions', 'Deduction'),
      { header: 'TDS', value: (r) => r.detail.tds?.amount ?? 0 },
      {
        header: 'Total Deductions',
        value: (r) => r.detail.totals.totalDeductions,
      },
      { header: 'Net Salary', value: (r) => r.detail.totals.netSalary },
      ...componentColumns('employerContributions', 'Employer'),
      {
        header: 'Total Employer Contributions',
        value: (r) => r.detail.totals.totalEmployerContributions,
      },
      { header: 'Employer Cost', value: (r) => r.detail.totals.employerCost },
      {
        header: 'Adjustments',
        value: (r) =>
          r.detail.adjustments
            .map((a) => `${a.name}: ${a.isEarning ? '' : '-'}${a.amount}`)
            .join('; '),
      },
      { header: 'Payment Status', value: (r) => r.detail.payments[0]?.status },
      { header: 'Payment Method', value: (r) => r.detail.payments[0]?.method },
      {
        header: 'Transaction Ref',
        value: (r) => r.detail.payments[0]?.transactionRef,
      },
      {
        header: 'Paid At',
        value: (r) => r.detail.payments[0]?.paidAt?.toISOString(),
      },
      {
        header: 'Payslip Number',
        value: (r) => r.detail.payslip?.payslipNumber,
      },
      { header: 'Payslip Status', value: (r) => r.detail.payslip?.status },
    ];
    return {
      csv: toCsv(rows, columns),
      fileName: `payroll-${run.payrollYear}-${String(run.payrollMonth).padStart(2, '0')}.csv`,
    };
  }

  async item(id: string, itemId: string) {
    const item = await this.prisma.payrollItem.findFirst({
      where: { id: itemId, payrollRunId: id },
      include: ITEM_DETAIL_INCLUDE,
    });
    if (!item) throw new NotFoundException('Payroll item not found');
    return toPayrollItemDetail(item);
  }

  // --- Lifecycle ------------------------------------------------------------

  create(dto: CreatePayrollRunDto, actorId: string) {
    return withAdvisoryLock(
      this.prisma,
      `payroll-run-month:${dto.payrollYear}-${dto.payrollMonth}`,
      () => this.createUnlocked(dto, actorId),
    );
  }

  private async createUnlocked(dto: CreatePayrollRunDto, actorId: string) {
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
      : await this.prisma.payrollRun
          .create({
            data: {
              payrollMonth: dto.payrollMonth,
              payrollYear: dto.payrollYear,
              ...data,
            },
          })
          .catch((error: unknown) => {
            // Another server instance created it between our check and insert.
            if (
              error instanceof Prisma.PrismaClientKnownRequestError &&
              error.code === 'P2002'
            ) {
              throw new ConflictException(
                `A payroll run for ${monthLabel(dto.payrollMonth, dto.payrollYear)} already exists`,
              );
            }
            throw error;
          });

    await this.log(actorId, RUN_AUDIT_ACTIONS.created, run);
    return this.get(run.id);
  }

  @OneAtATimePerRun()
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
      await this.calculation.calculate(id, undefined, {
        alreadyLocked: true,
      });
      await this.log(actorId, RUN_AUDIT_ACTIONS.calculated, run, {
        reason: 'LOP method changed',
      });
    }
    return this.get(id);
  }

  @OneAtATimePerRun()
  async calculate(id: string, actorId: string) {
    const run = await this.findOrThrow(id);
    const result = await this.calculation.calculate(id, undefined, {
      alreadyLocked: true,
    });
    await this.log(actorId, RUN_AUDIT_ACTIONS.calculated, run, {
      calculated: result.calculated,
      skipped: result.skipped.length,
    });
    return { run: await this.get(id), ...result };
  }

  @OneAtATimePerRun()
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

  @OneAtATimePerRun()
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
  @OneAtATimePerRun()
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
        employeeId: true,
        netSalary: true,
        employee: { select: { employeeCode: true } },
      },
    });
    // Where the money goes is recorded (last 4 digits only) as a snapshot.
    const bankLast4 = new Map(
      (
        await this.prisma.employeeBankDetail.findMany({
          where: { employeeId: { in: items.map((item) => item.employeeId) } },
          select: { employeeId: true, accountLast4: true },
        })
      ).map((detail) => [detail.employeeId, detail.accountLast4]),
    );

    await this.prisma.$transaction(async (tx) => {
      await tx.payrollPayment.createMany({
        data: items.map((item) => ({
          payrollItemId: item.id,
          amount: item.netSalary,
          method: paymentMethod ?? 'BANK_TRANSFER',
          bankAccountLast4: bankLast4.get(item.employeeId) ?? null,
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

  @OneAtATimePerRun()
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

  @OneAtATimePerRun()
  async remove(id: string) {
    const run = await this.findOrThrow(id);
    this.assertStatus(run, ['DRAFT', 'CANCELLED'], 'deleted');
    await this.prisma.payrollRun.delete({ where: { id } });
  }

  // --- Items ----------------------------------------------------------------

  @OneAtATimePerRun()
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
  @OneAtATimePerRun()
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

  @OneAtATimePerRun()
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
        alreadyLocked: true,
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

  @OneAtATimePerRun()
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
        alreadyLocked: true,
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
    return emptyRunTotals();
  }

  toSummary(run: PayrollRun) {
    return toRunSummary(run);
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
