import {
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import type {
  PayrollAdjustmentType,
  PayrollRun,
  Prisma,
  SalaryComponentType,
} from '../../generated/prisma/client';
import { dateToKey } from '../common/calendar-days';
import { PrismaService } from '../prisma/prisma.service';
import { round2 } from './engine/money';
import {
  calculatePayrollItem,
  STATUTORY_CODES,
  type CalculationResult,
  type CalculatorComponent,
} from './engine/payroll-calculator';
import {
  financialYearMonths,
  financialYearOf,
  monthIndexInFinancialYear,
  payrollPeriod,
  type PayrollPeriod,
} from './engine/period';
import { SalaryRuleError } from './engine/salary-components';
import {
  stateMatches,
  type ProfessionalTaxSlab,
  type RateRule,
} from './engine/statutory';
import {
  EMPLOYEE_SALARY_INCLUDE,
  employeeRuleRows,
  type EmployeeSalaryWithComponents,
} from './payroll-employees.service';
import { employeeName, lockKey, num, numOrNull, toDate } from './payroll.util';

/** Components the engine writes lines for, created on first use. */
const RESERVED_COMPONENTS: Array<{
  code: string;
  name: string;
  type: SalaryComponentType;
  flags?: Partial<Prisma.SalaryComponentCreateInput>;
}> = [
  {
    code: STATUTORY_CODES.PF_EMPLOYEE,
    name: 'Provident Fund (Employee)',
    type: 'DEDUCTION',
    flags: { pfApplicable: true },
  },
  {
    code: STATUTORY_CODES.PF_EMPLOYER,
    name: 'Provident Fund (Employer)',
    type: 'EMPLOYER_CONTRIBUTION',
    flags: { pfApplicable: true },
  },
  {
    code: STATUTORY_CODES.ESI_EMPLOYEE,
    name: 'ESI (Employee)',
    type: 'DEDUCTION',
    flags: { esiApplicable: true },
  },
  {
    code: STATUTORY_CODES.ESI_EMPLOYER,
    name: 'ESI (Employer)',
    type: 'EMPLOYER_CONTRIBUTION',
    flags: { esiApplicable: true },
  },
  {
    code: STATUTORY_CODES.PROFESSIONAL_TAX,
    name: 'Professional Tax',
    type: 'DEDUCTION',
    flags: { professionalTaxable: true },
  },
  {
    code: STATUTORY_CODES.TDS,
    name: 'TDS (Income Tax)',
    type: 'DEDUCTION',
    flags: { tdsApplicable: true },
  },
  {
    code: STATUTORY_CODES.OVERTIME,
    name: 'Overtime',
    type: 'EARNING',
    flags: {
      taxable: true,
      tdsApplicable: true,
      isRecurring: false,
      lopApplicable: false,
    },
  },
];

export interface SkippedEmployee {
  employeeId: string;
  employeeCode: string;
  name: string;
  reason: string;
}

interface CarriedAdjustment {
  type: PayrollAdjustmentType;
  name: string;
  amount: number;
  isEarning: boolean;
  taxable: boolean;
  reason: string | null;
}

const maxKey = (a: string, b: string | null) => (b && b > a ? b : a);
const minKey = (a: string | null, b: string | null) =>
  a === null ? b : b === null ? a : a < b ? a : b;

/** Rule in force on `on`, among active rows. */
const activeOn = (on: Date) => ({
  isActive: true,
  effectiveFrom: { lte: on },
  OR: [{ effectiveTo: null }, { effectiveTo: { gte: on } }],
});

@Injectable()
export class PayrollCalculationService {
  constructor(private readonly prisma: PrismaService) {}

  /** Employees who would be in this run, and those left out for lack of a salary. */
  async readiness(run: PayrollRun) {
    const period = payrollPeriod(run.payrollMonth, run.payrollYear);
    const [eligible, missing] = await Promise.all([
      this.prisma.employee.count({ where: this.eligibleWhere(period) }),
      this.prisma.employee.findMany({
        where: {
          employmentStatus: { in: ['ACTIVE', 'ON_LEAVE'] },
          joiningDate: { lte: toDate(period.end) },
          salaries: { none: this.salaryOverlapWhere(period) },
        },
        select: {
          id: true,
          employeeCode: true,
          firstName: true,
          lastName: true,
          displayName: true,
        },
        orderBy: { employeeCode: 'asc' },
      }),
    ]);
    return {
      eligibleEmployees: eligible,
      missingSalary: missing.map((e) => ({
        employeeId: e.id,
        employeeCode: e.employeeCode,
        name: employeeName(e),
      })),
    };
  }

  /**
   * (Re)calculates a run — every eligible employee, or only `employeeIds`.
   * Existing items for those employees are replaced; their adjustments are
   * carried over to the new items. With `keepFailed`, an employee whose
   * calculation fails keeps their previous item instead of dropping out.
   * Calculations of one run take turns; a caller that already holds the run's
   * lock passes `alreadyLocked` (waiting for it again would deadlock).
   */
  async calculate(
    runId: string,
    employeeIds?: string[],
    options: { keepFailed?: boolean; alreadyLocked?: boolean } = {},
  ) {
    const run = await this.prisma.payrollRun.findUnique({
      where: { id: runId },
    });
    if (!run) throw new NotFoundException('Payroll run not found');
    if (run.status !== 'DRAFT' && run.status !== 'CALCULATED') {
      throw new ConflictException(
        `A ${run.status.toLowerCase()} payroll run can't be recalculated${run.status === 'APPROVED' ? '; reopen it first' : ''}`,
      );
    }

    const period = payrollPeriod(run.payrollMonth, run.payrollYear);
    const periodEnd = toDate(period.end);
    const financialYear = financialYearOf(run.payrollMonth, run.payrollYear);
    const componentIds = await this.ensureReservedComponents();

    const employees = await this.prisma.employee.findMany({
      where: {
        ...this.eligibleWhere(period),
        ...(employeeIds ? { id: { in: employeeIds } } : {}),
      },
      select: {
        id: true,
        employeeCode: true,
        firstName: true,
        lastName: true,
        displayName: true,
        joiningDate: true,
        exitDate: true,
        personalInfo: { select: { state: true } },
        salaries: {
          where: this.salaryOverlapWhere(period),
          orderBy: { effectiveFrom: 'asc' },
          include: EMPLOYEE_SALARY_INCLUDE,
        },
      },
      orderBy: { employeeCode: 'asc' },
    });
    const ids = employees.map((e) => e.id);

    const [
      pfRule,
      esiRule,
      tdsRule,
      ptRules,
      holidays,
      attendance,
      leaves,
      pendingLeaves,
      overtime,
      priorItems,
      existingItems,
    ] = await Promise.all([
      this.prisma.payrollStatutoryRule.findFirst({
        where: { type: 'PF', ...activeOn(periodEnd) },
      }),
      this.prisma.payrollStatutoryRule.findFirst({
        where: { type: 'ESI', ...activeOn(periodEnd) },
      }),
      this.prisma.payrollStatutoryRule.findFirst({
        where: { type: 'TDS', ...activeOn(periodEnd) },
      }),
      this.prisma.professionalTaxRule.findMany({ where: activeOn(periodEnd) }),
      this.prisma.holiday.findMany({
        where: {
          isActive: true,
          isOptional: false,
          holidayDate: { gte: toDate(period.start), lte: periodEnd },
        },
        select: { holidayDate: true },
      }),
      this.prisma.attendance.findMany({
        where: {
          employeeId: { in: ids },
          attendanceDate: { gte: toDate(period.start), lte: periodEnd },
        },
        select: {
          id: true,
          employeeId: true,
          attendanceDate: true,
          status: true,
        },
      }),
      this.prisma.leaveRequest.findMany({
        where: {
          employeeId: { in: ids },
          status: 'APPROVED',
          startDate: { lte: periodEnd },
          endDate: { gte: toDate(period.start) },
        },
        select: {
          id: true,
          employeeId: true,
          startDate: true,
          endDate: true,
          isHalfDay: true,
          startHalfDay: true,
          endHalfDay: true,
          leaveType: { select: { isPaid: true } },
        },
      }),
      this.prisma.leaveRequest.findMany({
        where: {
          employeeId: { in: ids },
          status: 'PENDING',
          startDate: { lte: periodEnd },
          endDate: { gte: toDate(period.start) },
        },
        select: { employeeId: true, startDate: true, endDate: true },
      }),
      this.prisma.payrollOvertime.findMany({
        where: {
          employeeId: { in: ids },
          isApproved: true,
          overtimeDate: { gte: toDate(period.start), lte: periodEnd },
          OR: [
            { payrollItemId: null },
            { payrollItem: { payrollRunId: runId } },
          ],
        },
        select: { id: true, employeeId: true, amount: true },
      }),
      this.priorItemsInFinancialYear(ids, run, financialYear),
      this.prisma.payrollItem.findMany({
        where: { payrollRunId: runId, employeeId: { in: ids } },
        select: {
          employeeId: true,
          adjustments: { where: { status: { not: 'CANCELLED' } } },
        },
      }),
    ]);

    const holidayKeys = new Set(holidays.map((h) => dateToKey(h.holidayDate)));
    const byEmployee = <T extends { employeeId: string }>(rows: T[]) => {
      const map = new Map<string, T[]>();
      for (const row of rows) {
        map.set(row.employeeId, [...(map.get(row.employeeId) ?? []), row]);
      }
      return map;
    };
    const attendanceBy = byEmployee(attendance);
    const leavesBy = byEmployee(leaves);
    const pendingLeavesBy = byEmployee(pendingLeaves);
    const overtimeBy = byEmployee(overtime);
    const priorBy = byEmployee(priorItems);
    const adjustmentsBy = new Map<string, CarriedAdjustment[]>(
      existingItems.map((item) => [
        item.employeeId,
        item.adjustments.map((a) => ({
          type: a.type,
          name: a.name,
          amount: num(a.amount),
          isEarning: a.isEarning,
          taxable: a.taxable,
          reason: a.reason,
        })),
      ]),
    );

    const rateRule = (rule: typeof pfRule): RateRule | null =>
      rule
        ? {
            ruleVersion: rule.ruleVersion,
            employeeRate: numOrNull(rule.employeeRate),
            employerRate: numOrNull(rule.employerRate),
            wageCeiling: numOrNull(rule.wageCeiling),
          }
        : null;
    const monthsLeft = 12 - monthIndexInFinancialYear(run.payrollMonth);

    const results: Array<{
      employeeId: string;
      salary: EmployeeSalaryWithComponents;
      adjustments: CarriedAdjustment[];
      overtimeIds: string[];
      declarationId: string | null;
      ytdTaxableIncome: number;
      result: CalculationResult;
    }> = [];
    const skipped: SkippedEmployee[] = [];

    for (const employee of employees) {
      // The salary in force latest in the month sets the rate; the window
      // covered by any salary bounds the payable days.
      const salary = employee.salaries[employee.salaries.length - 1];
      const firstSalary = employee.salaries[0];
      const lastEnd = salary.effectiveTo ? dateToKey(salary.effectiveTo) : null;
      const payableFrom = maxKey(
        dateToKey(employee.joiningDate),
        dateToKey(firstSalary.effectiveFrom),
      );
      const payableTo = minKey(
        employee.exitDate ? dateToKey(employee.exitDate) : null,
        lastEnd,
      );

      const prior = priorBy.get(employee.id) ?? [];
      const adjustments = adjustmentsBy.get(employee.id) ?? [];
      const overtimeRows = overtimeBy.get(employee.id) ?? [];
      const ptRule = ptRules.find((rule) =>
        stateMatches(employee.personalInfo?.state, rule),
      );
      const professionalTax: ProfessionalTaxSlab | null = ptRule
        ? {
            ruleId: ptRule.id,
            stateCode: ptRule.stateCode,
            minimumSalary: num(ptRule.minimumSalary),
            maximumSalary: numOrNull(ptRule.maximumSalary),
            taxAmount: num(ptRule.taxAmount),
            frequency: ptRule.frequency,
          }
        : null;

      const ytdTaxableIncome = round2(
        prior.reduce((s, p) => s + p.taxableIncome, 0),
      );
      try {
        const result = calculatePayrollItem({
          ledger: {
            period,
            method: run.lopCalculationMethod,
            joiningDate: payableFrom,
            exitDate: payableTo,
            holidays: holidayKeys,
            attendance: (attendanceBy.get(employee.id) ?? []).map((a) => ({
              id: a.id,
              date: dateToKey(a.attendanceDate),
              status: a.status,
            })),
            leaves: (leavesBy.get(employee.id) ?? []).map((l) => ({
              id: l.id,
              start: dateToKey(l.startDate),
              end: dateToKey(l.endDate),
              isHalfDay: l.isHalfDay,
              startHalfDay: l.startHalfDay,
              endHalfDay: l.endHalfDay,
              isPaid: l.leaveType.isPaid,
            })),
            pendingLeaves: (pendingLeavesBy.get(employee.id) ?? []).map(
              (l) => ({
                start: dateToKey(l.startDate),
                end: dateToKey(l.endDate),
              }),
            ),
          },
          salary: {
            monthlyGross: num(salary.monthlyGross),
            components: this.calculatorComponents(salary),
          },
          adjustments,
          overtimeAmount: round2(
            overtimeRows.reduce((s, o) => s + num(o.amount), 0),
          ),
          statutory: {
            pf: rateRule(pfRule),
            esi: rateRule(esiRule),
            professionalTax,
            tdsEnabled: tdsRule !== null,
          },
          tax: {
            // Tax declarations were removed: everyone is taxed under the new regime with no declared deductions.
            regime: 'NEW',
            declaration: null,
            ytdTaxableIncome,
            ytdTds: round2(prior.reduce((s, p) => s + p.tds, 0)),
            monthsLeftIncludingCurrent: monthsLeft,
          },
        });
        results.push({
          employeeId: employee.id,
          salary,
          adjustments,
          overtimeIds: overtimeRows.map((o) => o.id),
          declarationId: null,
          ytdTaxableIncome,
          result,
        });
      } catch (error) {
        if (!(error instanceof SalaryRuleError)) throw error;
        skipped.push({
          employeeId: employee.id,
          employeeCode: employee.employeeCode,
          name: employeeName(employee),
          reason: error.message,
        });
      }
    }

    const held = results.filter(
      (r) => r.result.ledger.heldLeaveDates.length > 0,
    );
    if (held.length > 0) {
      new Logger(PayrollCalculationService.name).warn(
        `Payroll run ${runId}: absences not charged because a leave request is still undecided — ${held
          .map(
            (r) =>
              `${r.employeeId} (${r.result.ledger.heldLeaveDates.join(', ')})`,
          )
          .join('; ')}. Decide those requests and recalculate.`,
      );
    }

    const ruleVersion = [
      `PF:${pfRule?.ruleVersion ?? '-'}`,
      `ESI:${esiRule?.ruleVersion ?? '-'}`,
      `TDS:${tdsRule?.ruleVersion ?? '-'}`,
    ]
      .join(' ')
      .slice(0, 50);

    await this.prisma.$transaction(
      async (tx) => {
        if (!options.alreadyLocked) await lockKey(tx, `payroll-run:${runId}`);
        const replaced = options.keepFailed
          ? results.map((r) => r.employeeId)
          : employeeIds;
        await tx.payrollItem.deleteMany({
          where: {
            payrollRunId: runId,
            ...(replaced ? { employeeId: { in: replaced } } : {}),
          },
        });
        await this.persistItems(tx, run, financialYear, componentIds, results);
        await tx.payrollRun.update({
          where: { id: runId },
          data: {
            status: 'CALCULATED',
            calculatedAt: new Date(),
            statutoryRuleVersion: ruleVersion,
          },
        });
      },
      { timeout: 120_000 },
    );

    return { calculated: results.length, skipped };
  }

  /**
   * Writes every item of the run with one bulk insert per table rather than
   * several queries per employee, so the transaction stays short on big runs.
   */
  private async persistItems(
    tx: Prisma.TransactionClient,
    run: PayrollRun,
    financialYear: string,
    componentIds: Map<string, string>,
    entries: Array<{
      employeeId: string;
      salary: EmployeeSalaryWithComponents;
      adjustments: CarriedAdjustment[];
      overtimeIds: string[];
      declarationId: string | null;
      ytdTaxableIncome: number;
      result: CalculationResult;
    }>,
  ) {
    if (entries.length === 0) return;
    const withIds = entries.map((entry) => ({ entry, itemId: randomUUID() }));

    await tx.payrollItem.createMany({
      data: withIds.map(({ entry: { employeeId, salary, result }, itemId }) => {
        const { ledger } = result;
        return {
          id: itemId,
          payrollRunId: run.id,
          employeeId,
          status: 'CALCULATED' as const,
          monthlyGross: num(salary.monthlyGross),
          monthlyCtc: salary.monthlyCtc,
          calendarDays: ledger.calendarDays,
          workingDays: ledger.workingDays,
          paidDays: ledger.paidDays,
          presentDays: ledger.presentDays,
          absentDays: ledger.absentDays,
          paidLeaveDays: ledger.paidLeaveDays,
          unpaidLeaveDays: ledger.unpaidLeaveDays,
          halfDays: ledger.halfDays,
          lopDays: ledger.lopDays,
          lopBaseAmount: result.lopBaseAmount,
          lopDailyRate: result.lopDailyRate,
          lopAmount: result.lopAmount,
          grossEarnings: result.grossEarnings,
          totalEarnings: result.totalEarnings,
          totalDeductions: result.totalDeductions,
          totalEmployerContributions: result.totalEmployerContributions,
          netSalary: result.netSalary,
          employerCost: result.employerCost,
          pfWage: result.pfWage,
          esiWage: result.esiWage,
          taxableIncome: result.taxableIncome,
        };
      }),
    });

    const lines = withIds.flatMap(({ entry, itemId }) =>
      entry.result.lines.map((line) => ({
        payrollItemId: itemId,
        componentId: line.componentId ?? componentIds.get(line.code)!,
        type: line.type,
        quantity: line.quantity,
        rate: line.rate,
        baseAmount: line.baseAmount,
        amount: line.amount,
        calculationDescription: line.description,
        displayOrder: line.displayOrder,
      })),
    );
    if (lines.length) await tx.payrollLine.createMany({ data: lines });

    const lops = withIds.flatMap(({ entry: { result }, itemId }) =>
      result.ledger.lopEntries.map((lop) => ({
        payrollItemId: itemId,
        date: toDate(lop.date),
        days: lop.days,
        source: lop.source,
        attendanceId: lop.attendanceId,
        leaveRequestId: lop.leaveRequestId,
        reason: lop.reason,
        baseAmount: result.lopBaseAmount,
        dailyRate: result.lopDailyRate,
        amount: round2(result.lopDailyRate * lop.days),
      })),
    );
    if (lops.length) await tx.payrollLOP.createMany({ data: lops });

    const contributions = withIds.flatMap(({ entry, itemId }) =>
      entry.result.contributions.map((c) => ({ payrollItemId: itemId, ...c })),
    );
    if (contributions.length) {
      await tx.statutoryContribution.createMany({ data: contributions });
    }

    const approvedAt = new Date();
    const adjustments = withIds.flatMap(({ entry, itemId }) =>
      entry.adjustments.map((a) => ({
        payrollItemId: itemId,
        ...a,
        status: 'APPLIED' as const,
        approvedAt,
      })),
    );
    if (adjustments.length) {
      await tx.payrollAdjustment.createMany({ data: adjustments });
    }

    // Each overtime set points at a different item, so these stay per item.
    for (const { entry, itemId } of withIds) {
      if (!entry.overtimeIds.length) continue;
      await tx.payrollOvertime.updateMany({
        where: { id: { in: entry.overtimeIds } },
        data: { payrollItemId: itemId },
      });
    }

    await this.persistTax(tx, financialYear, withIds);
  }

  private async persistTax(
    tx: Prisma.TransactionClient,
    financialYear: string,
    items: Array<{
      itemId: string;
      entry: {
        employeeId: string;
        declarationId: string | null;
        ytdTaxableIncome: number;
        result: CalculationResult;
      };
    }>,
  ) {
    const taxed = items.filter(({ entry }) => entry.result.tax);
    if (taxed.length === 0) return;

    const existing = await tx.taxComputation.findMany({
      where: {
        financialYear,
        employeeId: { in: taxed.map(({ entry }) => entry.employeeId) },
      },
      select: { id: true, employeeId: true },
    });
    const computationIds = new Map(existing.map((c) => [c.employeeId, c.id]));
    const calculatedAt = new Date();

    const dataFor = ({ entry }: (typeof taxed)[number]) => {
      const tax = entry.result.tax!;
      return {
        taxDeclarationId: entry.declarationId,
        regime: tax.regime,
        annualGross: tax.annualGross,
        exemptions: tax.exemptions,
        deductions: tax.deductions,
        taxableIncome: tax.taxableIncome,
        taxBeforeRebate: tax.taxBeforeRebate,
        rebate: tax.rebate,
        surcharge: tax.surcharge,
        cess: tax.cess,
        totalTax: tax.totalTax,
        taxAlreadyDeducted: tax.taxAlreadyDeducted,
        remainingTax: tax.remainingTax,
        monthlyTds: tax.monthlyTds,
        status: 'CALCULATED' as const,
        ruleVersion: tax.ruleVersion,
        calculatedAt,
      };
    };

    const created = taxed.filter(
      ({ entry }) => !computationIds.has(entry.employeeId),
    );
    if (created.length) {
      await tx.taxComputation.createMany({
        data: created.map((item) => {
          const id = randomUUID();
          computationIds.set(item.entry.employeeId, id);
          return {
            id,
            employeeId: item.entry.employeeId,
            financialYear,
            ...dataFor(item),
          };
        }),
      });
    }
    // Existing computations each carry different values, so they update singly.
    for (const item of taxed) {
      if (created.includes(item)) continue;
      await tx.taxComputation.update({
        where: { id: computationIds.get(item.entry.employeeId)! },
        data: dataFor(item),
      });
    }

    await tx.payrollTds.createMany({
      data: taxed.map(({ entry, itemId }) => {
        const { result } = entry;
        const tax = result.tax!;
        return {
          payrollItemId: itemId,
          taxComputationId: computationIds.get(entry.employeeId)!,
          financialYear,
          taxableIncomeYtd: round2(
            entry.ytdTaxableIncome + result.taxableIncome,
          ),
          taxDeductedYtd: round2(tax.taxAlreadyDeducted + result.tdsAmount),
          amount: result.tdsAmount,
          calculationDescription: `Projected annual tax ${tax.totalTax} (${tax.regime.toLowerCase()} regime); ${tax.taxAlreadyDeducted} deducted earlier this year`,
        };
      }),
    });
  }

  /** Taxable income and TDS already booked this financial year, before this run's month. */
  private async priorItemsInFinancialYear(
    employeeIds: string[],
    run: PayrollRun,
    financialYear: string,
  ) {
    const months = financialYearMonths(financialYear);
    const currentIndex = monthIndexInFinancialYear(run.payrollMonth);
    const earlier = months.slice(0, currentIndex);
    if (earlier.length === 0 || employeeIds.length === 0) return [];
    const items = await this.prisma.payrollItem.findMany({
      where: {
        employeeId: { in: employeeIds },
        payrollRun: {
          status: { not: 'CANCELLED' },
          OR: earlier.map((m) => ({
            payrollMonth: m.month,
            payrollYear: m.year,
          })),
        },
      },
      select: {
        employeeId: true,
        taxableIncome: true,
        payrollTds: { select: { amount: true } },
      },
    });
    return items.map((item) => ({
      employeeId: item.employeeId,
      taxableIncome: num(item.taxableIncome),
      tds: num(item.payrollTds?.amount),
    }));
  }

  private calculatorComponents(
    salary: EmployeeSalaryWithComponents,
  ): CalculatorComponent[] {
    return employeeRuleRows(salary).map((row) => ({
      componentId: row.componentId,
      code: row.component.code,
      name: row.component.name,
      type: row.component.type,
      calculation: row.calculation,
      baseComponentId: row.baseComponentId,
      fixedAmount: row.fixedAmount,
      percentage: row.percentage,
      displayOrder: row.displayOrder,
      taxable: row.component.taxable,
      pfApplicable: row.component.pfApplicable,
      esiApplicable: row.component.esiApplicable,
      professionalTaxable: row.component.professionalTaxable,
      lopApplicable: row.component.lopApplicable,
      isRecurring: row.component.isRecurring,
    }));
  }

  private async ensureReservedComponents() {
    const ids = new Map<string, string>();
    for (const reserved of RESERVED_COMPONENTS) {
      const component = await this.prisma.salaryComponent.upsert({
        where: { code: reserved.code },
        update: {},
        create: {
          code: reserved.code,
          name: reserved.name,
          type: reserved.type,
          lopApplicable: false,
          ...reserved.flags,
        },
      });
      ids.set(reserved.code, component.id);
    }
    return ids;
  }

  private salaryOverlapWhere(
    period: PayrollPeriod,
  ): Prisma.EmployeeSalaryWhereInput {
    return {
      isActive: true,
      effectiveFrom: { lte: toDate(period.end) },
      OR: [
        { effectiveTo: null },
        { effectiveTo: { gte: toDate(period.start) } },
      ],
    };
  }

  /**
   * Current employees, plus anyone who left during (or after) this month —
   * their final month is still paid — as long as they have a salary in it.
   */
  private eligibleWhere(period: PayrollPeriod): Prisma.EmployeeWhereInput {
    return {
      joiningDate: { lte: toDate(period.end) },
      salaries: { some: this.salaryOverlapWhere(period) },
      AND: [
        {
          OR: [{ exitDate: null }, { exitDate: { gte: toDate(period.start) } }],
        },
        {
          OR: [
            { employmentStatus: { in: ['ACTIVE', 'ON_LEAVE'] } },
            { exitDate: { gte: toDate(period.start) } },
          ],
        },
      ],
    };
  }
}
