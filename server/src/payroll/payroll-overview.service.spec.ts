import { PayrollOverviewService } from './payroll-overview.service';

/**
 * The payroll overview: this month's totals, where the month's run has got to
 * (the pace along prepare → publish) and what still needs doing.
 */
describe('PayrollOverviewService', () => {
  const run = (status: string, id = 'run-oct', month = 10) => ({
    id,
    status,
    payrollMonth: month,
    payrollYear: 2026,
  });

  const totals = (netSalary: number) => ({
    employees: 3,
    grossEarnings: netSalary + 7000,
    totalEarnings: netSalary + 7000,
    totalDeductions: 7000,
    totalEmployerContributions: 5400,
    netSalary,
    employerCost: netSalary + 12_400,
  });

  const build = ({
    current = null,
    history = [],
    pendingPayments = { count: 0, amount: null as number | null },
    unpublished = 0,
    runUnpaid = 0,
    runUnpublished = 0,
  }: {
    current?: ReturnType<typeof run> | null;
    history?: ReturnType<typeof run>[];
    pendingPayments?: { count: number; amount: number | null };
    unpublished?: number;
    runUnpaid?: number;
    runUnpublished?: number;
  } = {}) => {
    const all = [...(current ? [current] : []), ...history];
    const prisma: any = {
      employee: {
        groupBy: jest.fn().mockResolvedValue([
          { employmentStatus: 'ACTIVE', _count: { _all: 8 } },
          { employmentStatus: 'INACTIVE', _count: { _all: 2 } },
        ]),
        count: jest.fn().mockResolvedValue(7),
      },
      payrollRun: {
        findUnique: jest.fn().mockResolvedValue(current),
        findMany: jest.fn(({ take }) =>
          Promise.resolve(
            take
              ? all.slice(0, take)
              : all.filter((r) => r.status !== 'CANCELLED'),
          ),
        ),
      },
      payrollPayment: {
        aggregate: jest.fn().mockResolvedValue({
          _count: { _all: pendingPayments.count },
          _sum: { amount: pendingPayments.amount },
        }),
        count: jest.fn().mockResolvedValue(runUnpaid),
      },
      payslip: {
        count: jest.fn(({ where }) =>
          Promise.resolve(where.payrollItem ? runUnpublished : unpublished),
        ),
      },
    };
    const runs: any = {
      runTotals: jest.fn().mockResolvedValue(
        new Map([
          ['run-oct', totals(150_000)],
          ['run-sep', totals(140_000)],
        ]),
      ),
      emptyTotals: () => ({
        employees: 0,
        grossEarnings: 0,
        totalEarnings: 0,
        totalDeductions: 0,
        totalEmployerContributions: 0,
        netSalary: 0,
        employerCost: 0,
      }),
      toSummary: (r: unknown) => r,
    };
    return new PayrollOverviewService(prisma, runs);
  };

  const types = (reminders: { type: string }[]) => reminders.map((r) => r.type);

  it('reports the month’s net pay, deductions and head counts', async () => {
    const service = build({
      current: run('CALCULATED'),
      pendingPayments: { count: 2, amount: 91_000 },
    });

    const { stats } = await service.get(10, 2026);

    expect(stats).toEqual({
      totalEmployees: 10,
      activeEmployees: 8,
      inactiveEmployees: 2,
      employeesInPayroll: 7,
      payrollThisMonth: 150_000,
      totalDeductions: 7000,
      employerContribution: 5400,
      pendingPayments: 2,
      pendingPaymentAmount: 91_000,
    });
  });

  it('charts the six months ending with the chosen one, zero where there was no run', async () => {
    const service = build({
      current: run('CALCULATED'),
      history: [run('FINALIZED', 'run-sep', 9)],
    });

    const { chart } = await service.get(10, 2026);

    expect(chart.map((c) => [c.month, c.netSalary])).toEqual([
      [5, 0],
      [6, 0],
      [7, 0],
      [8, 0],
      [9, 140_000],
      [10, 150_000],
    ]);
  });

  it('crosses the year boundary when the chart starts in the previous year', async () => {
    const { chart } = await build().get(2, 2026);

    expect(chart.map((c) => `${c.month}/${c.year}`)).toEqual([
      '9/2025',
      '10/2025',
      '11/2025',
      '12/2025',
      '1/2026',
      '2/2026',
    ]);
  });

  it.each([
    [null, 'PREPARATION', 'RUN_NOT_CREATED'],
    ['CANCELLED', 'PREPARATION', 'RUN_NOT_CREATED'],
    ['DRAFT', 'PREPARATION', 'RUN_IN_PROGRESS'],
    ['CALCULATED', 'APPROVAL', 'RUN_IN_PROGRESS'],
    ['APPROVED', 'FINALIZATION', 'RUN_IN_PROGRESS'],
  ])(
    'a %s run sits at %s and reminds with %s',
    async (status, step, reminder) => {
      const service = build({ current: status ? run(status) : null });

      const result = await service.get(10, 2026);

      expect(result.timeline.current).toBe(step);
      expect(types(result.reminders)).toEqual([reminder]);
    },
  );

  it.each([
    [2, 3, 'PAYMENT'],
    [0, 3, 'PAYSLIP'],
    [0, 0, 'COMPLETED'],
  ])(
    'a finalized run with %i unpaid and %i unpublished is at %s',
    async (runUnpaid, runUnpublished, step) => {
      const service = build({
        current: run('FINALIZED'),
        runUnpaid,
        runUnpublished,
      });

      const result = await service.get(10, 2026);

      expect(result.timeline.current).toBe(step);
      expect(types(result.reminders)).not.toContain('RUN_IN_PROGRESS');
    },
  );

  it('reminds about unpaid salaries and unpublished payslips from any month', async () => {
    const service = build({
      current: run('FINALIZED'),
      pendingPayments: { count: 4, amount: 1000 },
      unpublished: 5,
    });

    const { reminders } = await service.get(10, 2026);

    expect(reminders).toEqual([
      expect.objectContaining({ type: 'PENDING_PAYMENTS', count: 4 }),
      expect.objectContaining({ type: 'UNPUBLISHED_PAYSLIPS', count: 5 }),
    ]);
  });
});
