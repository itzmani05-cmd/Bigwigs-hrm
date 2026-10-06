import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import {
  currentFinancialYear,
  monthLabel,
  payrollPeriod,
} from './engine/period';
import { salaryOnDate } from './payroll-employees.service';
import {
  PayrollRunsService,
  timelineStep,
  TIMELINE_STEPS,
} from './payroll-runs.service';
import { num, toDate } from './payroll.util';

const CHART_MONTHS = 6;

const previousMonths = (month: number, year: number, count: number) =>
  Array.from({ length: count }, (_, i) => {
    const d = new Date(Date.UTC(year, month - 1 - (count - 1 - i), 1));
    return { month: d.getUTCMonth() + 1, year: d.getUTCFullYear() };
  });

@Injectable()
export class PayrollOverviewService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly runs: PayrollRunsService,
  ) {}

  async get(month?: number, year?: number) {
    const now = new Date();
    const m = month ?? now.getUTCMonth() + 1;
    const y = year ?? now.getUTCFullYear();
    const period = payrollPeriod(m, y);
    const financialYear = currentFinancialYear(toDate(period.end));
    const onPayroll = salaryOnDate(toDate(period.end));
    const chartMonths = previousMonths(m, y, CHART_MONTHS);

    const [
      byStatus,
      inPayroll,
      run,
      chartRuns,
      recentRuns,
      pendingPayments,
      unpublishedPayslips,
      declarationsDone,
    ] = await Promise.all([
      this.prisma.employee.groupBy({
        by: ['employmentStatus'],
        orderBy: { employmentStatus: 'asc' },
        _count: { _all: true },
      }),
      this.prisma.employee.count({ where: { salaries: { some: onPayroll } } }),
      this.prisma.payrollRun.findUnique({
        where: {
          payrollMonth_payrollYear: { payrollMonth: m, payrollYear: y },
        },
      }),
      this.prisma.payrollRun.findMany({
        where: {
          status: { not: 'CANCELLED' },
          OR: chartMonths.map((c) => ({
            payrollMonth: c.month,
            payrollYear: c.year,
          })),
        },
      }),
      this.prisma.payrollRun.findMany({
        orderBy: [{ payrollYear: 'desc' }, { payrollMonth: 'desc' }],
        take: 5,
      }),
      this.prisma.payrollPayment.aggregate({
        where: { status: { in: ['PENDING', 'PROCESSING', 'FAILED'] } },
        _count: { _all: true },
        _sum: { amount: true },
      }),
      this.prisma.payslip.count({
        where: { status: { in: ['GENERATED', 'REGENERATED'] } },
      }),
      this.prisma.employee.count({
        where: {
          salaries: { some: onPayroll },
          taxDeclarations: {
            some: { financialYear, status: { in: ['SUBMITTED', 'VERIFIED'] } },
          },
        },
      }),
    ]);

    const runIds = [
      ...new Set(
        [...chartRuns, ...recentRuns, ...(run ? [run] : [])].map((r) => r.id),
      ),
    ];
    const totals = await this.runs.runTotals(runIds);
    const totalsOf = (id: string | undefined) =>
      (id && totals.get(id)) || this.runs.emptyTotals();

    const counts = Object.fromEntries(
      byStatus.map((row) => [row.employmentStatus, row._count._all]),
    );
    const totalEmployees = Object.values(counts).reduce((a, b) => a + b, 0);
    const current = totalsOf(run?.id);

    let runPayments = { unpaid: 0, unpublished: 0 };
    if (run?.status === 'FINALIZED') {
      const [unpaid, unpublished] = await Promise.all([
        this.prisma.payrollPayment.count({
          where: {
            payrollItem: { payrollRunId: run.id },
            status: { in: ['PENDING', 'PROCESSING', 'FAILED'] },
          },
        }),
        this.prisma.payslip.count({
          where: {
            payrollItem: { payrollRunId: run.id },
            status: { in: ['GENERATED', 'REGENERATED'] },
          },
        }),
      ]);
      runPayments = { unpaid, unpublished };
    }

    const pendingDeclarations = Math.max(inPayroll - declarationsDone, 0);
    const reminders: Array<{
      type: string;
      label: string;
      description: string;
      count?: number;
    }> = [];
    if (!run || run.status === 'CANCELLED') {
      reminders.push({
        type: 'RUN_NOT_CREATED',
        label: `Process ${monthLabel(m, y)} payroll`,
        description: 'Payroll is not yet created for this month',
      });
    } else if (run.status !== 'FINALIZED') {
      reminders.push({
        type: 'RUN_IN_PROGRESS',
        label: `Complete ${monthLabel(m, y)} payroll`,
        description: `The run is ${run.status.toLowerCase()}`,
      });
    }
    if (pendingDeclarations > 0) {
      reminders.push({
        type: 'TAX_DECLARATIONS',
        label: 'Collect tax declarations',
        description: `${pendingDeclarations} employee(s) yet to submit for FY ${financialYear}`,
        count: pendingDeclarations,
      });
    }
    const pendingCount = pendingPayments._count._all;
    if (pendingCount > 0) {
      reminders.push({
        type: 'PENDING_PAYMENTS',
        label: 'Complete salary payments',
        description: `${pendingCount} payment(s) not yet marked paid`,
        count: pendingCount,
      });
    }
    if (unpublishedPayslips > 0) {
      reminders.push({
        type: 'UNPUBLISHED_PAYSLIPS',
        label: 'Publish payslips',
        description: `${unpublishedPayslips} payslip(s) generated but not published`,
        count: unpublishedPayslips,
      });
    }

    return {
      month: m,
      year: y,
      label: monthLabel(m, y),
      stats: {
        totalEmployees,
        activeEmployees: counts.ACTIVE ?? 0,
        inactiveEmployees: totalEmployees - (counts.ACTIVE ?? 0),
        employeesInPayroll: inPayroll,
        payrollThisMonth: current.netSalary,
        totalDeductions: current.totalDeductions,
        employerContribution: current.totalEmployerContributions,
        pendingPayments: pendingCount,
        pendingPaymentAmount: num(pendingPayments._sum.amount),
      },
      currentRun: run ? { ...this.runs.toSummary(run), ...current } : null,
      timeline: {
        steps: TIMELINE_STEPS,
        current: timelineStep(
          run && run.status !== 'CANCELLED' ? run.status : null,
          runPayments.unpaid,
          runPayments.unpublished,
        ),
      },
      chart: chartMonths.map(({ month: cm, year: cy }) => {
        const chartRun = chartRuns.find(
          (r) => r.payrollMonth === cm && r.payrollYear === cy,
        );
        const t = totalsOf(chartRun?.id);
        return {
          month: cm,
          year: cy,
          label: new Date(Date.UTC(cy, cm - 1, 1)).toLocaleString('en-US', {
            month: 'short',
            year: 'numeric',
            timeZone: 'UTC',
          }),
          netSalary: t.netSalary,
          deductions: t.totalDeductions,
          employerContribution: t.totalEmployerContributions,
        };
      }),
      recentRuns: recentRuns.map((r) => ({
        ...this.runs.toSummary(r),
        ...totalsOf(r.id),
      })),
      reminders,
    };
  }
}
