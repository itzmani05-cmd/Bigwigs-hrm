import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { monthLabel } from './engine/period';
import { PayrollRunsService } from './payroll-runs.service';
import { employeeName, num } from './payroll.util';

const shortLabel = (month: number, year: number) =>
  new Date(Date.UTC(year, month - 1, 1)).toLocaleString('en-US', {
    month: 'short',
    year: '2-digit',
    timeZone: 'UTC',
  });

const monthsBack = (month: number, year: number, count: number) =>
  Array.from({ length: count }, (_, i) => {
    const d = new Date(Date.UTC(year, month - 1 - (count - 1 - i), 1));
    return { month: d.getUTCMonth() + 1, year: d.getUTCFullYear() };
  });

/** Net-salary bands (₹ per month) for the distribution chart. */
const BANDS = [
  { label: 'Under ₹20k', min: 0, max: 20000 },
  { label: '₹20–30k', min: 20000, max: 30000 },
  { label: '₹30–40k', min: 30000, max: 40000 },
  { label: '₹40–60k', min: 40000, max: 60000 },
  { label: '₹60–80k', min: 60000, max: 80000 },
  { label: '₹80k–1L', min: 80000, max: 100000 },
  { label: '₹1L+', min: 100000, max: Infinity },
];

const round = (n: number) => Math.round(n * 100) / 100;

@Injectable()
export class PayrollAnalyticsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly runs: PayrollRunsService,
  ) {}

  async get(month: number, year: number, months = 12) {
    const window = monthsBack(month, year, months);
    const [trendRuns, run] = await Promise.all([
      this.prisma.payrollRun.findMany({
        where: {
          status: { not: 'CANCELLED' },
          OR: window.map((w) => ({
            payrollMonth: w.month,
            payrollYear: w.year,
          })),
        },
      }),
      this.prisma.payrollRun.findUnique({
        where: {
          payrollMonth_payrollYear: { payrollMonth: month, payrollYear: year },
        },
      }),
    ]);
    const totals = await this.runs.runTotals(trendRuns.map((r) => r.id));

    const trend = window.map((w) => {
      const r = trendRuns.find(
        (x) => x.payrollMonth === w.month && x.payrollYear === w.year,
      );
      const t = (r && totals.get(r.id)) || this.runs.emptyTotals();
      return {
        month: w.month,
        year: w.year,
        label: shortLabel(w.month, w.year),
        hasRun: Boolean(r),
        employees: t.employees,
        gross: t.totalEarnings,
        net: t.netSalary,
        deductions: t.totalDeductions,
        employerContribution: t.totalEmployerContributions,
        employerCost: t.employerCost,
      };
    });

    const index = trend.length - 1;
    const current = trend[index];
    const previous = trend[index - 1];
    const change = (
      key: 'gross' | 'net' | 'deductions' | 'employerCost' | 'employees',
    ) =>
      previous && previous[key] > 0
        ? Number(
            (((current[key] - previous[key]) / previous[key]) * 100).toFixed(1),
          )
        : null;

    const base = {
      month,
      year,
      label: monthLabel(month, year),
      runId: run && run.status !== 'CANCELLED' ? run.id : null,
      runStatus: run?.status ?? null,
      trend,
      changes: {
        gross: change('gross'),
        net: change('net'),
        deductions: change('deductions'),
        employerCost: change('employerCost'),
        employees: change('employees'),
      },
    };
    if (!run || run.status === 'CANCELLED') {
      return {
        ...base,
        departments: [],
        composition: [],
        distribution: BANDS.map((b) => ({ band: b.label, count: 0 })),
        topNet: [],
        topLop: [],
      };
    }

    const items = await this.prisma.payrollItem.findMany({
      where: { payrollRunId: run.id, status: { not: 'CANCELLED' } },
      select: {
        totalEarnings: true,
        totalDeductions: true,
        totalEmployerContributions: true,
        netSalary: true,
        lopDays: true,
        lopAmount: true,
        employee: {
          select: {
            employeeCode: true,
            firstName: true,
            lastName: true,
            displayName: true,
            department: { select: { name: true } },
          },
        },
      },
    });

    const byDepartment = new Map<
      string,
      { employees: number; gross: number; net: number; deductions: number }
    >();
    for (const item of items) {
      const key = item.employee.department?.name ?? 'No department';
      const row = byDepartment.get(key) ?? {
        employees: 0,
        gross: 0,
        net: 0,
        deductions: 0,
      };
      row.employees += 1;
      row.gross += num(item.totalEarnings);
      row.net += num(item.netSalary);
      row.deductions += num(item.totalDeductions);
      byDepartment.set(key, row);
    }

    const sum = (pick: (i: (typeof items)[number]) => number) =>
      items.reduce((acc, i) => acc + pick(i), 0);

    const person = (i: (typeof items)[number]) => ({
      code: i.employee.employeeCode,
      name: employeeName(i.employee),
      department: i.employee.department?.name ?? null,
    });

    return {
      ...base,
      departments: [...byDepartment]
        .map(([department, v]) => ({
          department,
          employees: v.employees,
          gross: round(v.gross),
          net: round(v.net),
          deductions: round(v.deductions),
          avgNet: round(v.net / v.employees),
        }))
        .sort((a, b) => b.gross - a.gross),
      composition: [
        { name: 'Net salary', value: round(sum((i) => num(i.netSalary))) },
        {
          name: 'Deductions',
          value: round(sum((i) => num(i.totalDeductions))),
        },
        {
          name: 'Employer contributions',
          value: round(sum((i) => num(i.totalEmployerContributions))),
        },
      ],
      distribution: BANDS.map((b) => ({
        band: b.label,
        count: items.filter((i) => {
          const n = num(i.netSalary);
          return n >= b.min && n < b.max;
        }).length,
      })),
      topNet: [...items]
        .sort((a, b) => num(b.netSalary) - num(a.netSalary))
        .slice(0, 10)
        .map((i) => ({ ...person(i), value: round(num(i.netSalary)) })),
      topLop: [...items]
        .filter((i) => num(i.lopDays) > 0)
        .sort((a, b) => num(b.lopDays) - num(a.lopDays))
        .slice(0, 10)
        .map((i) => ({
          ...person(i),
          days: num(i.lopDays),
          value: round(num(i.lopAmount)),
        })),
    };
  }
}
