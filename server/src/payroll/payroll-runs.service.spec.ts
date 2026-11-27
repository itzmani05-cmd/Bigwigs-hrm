import { ConflictException, NotFoundException } from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client';
import {
  PayrollRunsService,
  TIMELINE_STEPS,
  timelineStep,
} from './payroll-runs.service';

// Characterization tests: they pin what the service returns today so the
// file can be reorganised without changing behaviour. Output shapes are
// snapshotted; lifecycle rules are asserted explicitly.

const RUN = {
  id: 'run-1',
  payrollMonth: 10,
  payrollYear: 2026,
  periodStart: new Date('2026-10-01T00:00:00.000Z'),
  periodEnd: new Date('2026-10-31T00:00:00.000Z'),
  payDate: new Date('2026-11-01T00:00:00.000Z'),
  status: 'CALCULATED',
  calculatedAt: new Date('2026-10-28T10:00:00.000Z'),
  approvedAt: null,
  finalizedAt: null,
  createdAt: new Date('2026-10-20T10:00:00.000Z'),
  lopCalculationMethod: 'CALENDAR_DAYS',
  statutoryRuleVersion: 'v1',
  notes: null,
};

const ITEM = {
  id: 'item-1',
  payrollRunId: 'run-1',
  status: 'CALCULATED',
  employee: {
    id: 'emp-1',
    employeeCode: 'BW-001',
    firstName: 'Priya',
    lastName: 'Raman',
    displayName: null,
    profilePhotoUrl: null,
    employmentType: 'FULL_TIME',
    employmentStatus: 'ACTIVE',
    user: { email: 'priya@company.com' },
    department: { id: 'dep-1', name: 'Engineering' },
    designation: { id: 'des-1', name: 'Engineer' },
    personalInfo: { state: 'Karnataka' },
  },
  monthlyGross: 50000,
  monthlyCtc: 700000,
  calendarDays: 31,
  workingDays: 22,
  paidDays: 21,
  presentDays: 20,
  absentDays: 1,
  paidLeaveDays: 1,
  unpaidLeaveDays: 0,
  halfDays: 0,
  lopDays: 1,
  lopBaseAmount: 50000,
  lopDailyRate: 2272.73,
  lopAmount: 2272.73,
  lopEntries: [
    {
      date: new Date('2026-10-12T00:00:00.000Z'),
      days: 1,
      source: 'ATTENDANCE',
      reason: 'Absent',
      amount: 2272.73,
    },
  ],
  lines: [
    {
      id: 'l1',
      type: 'EARNING',
      quantity: null,
      rate: null,
      baseAmount: 25000,
      amount: 25000,
      calculationDescription: '50% of CTC',
      component: { code: 'BASIC', name: 'Basic' },
    },
    {
      id: 'l2',
      type: 'REIMBURSEMENT',
      quantity: null,
      rate: null,
      baseAmount: null,
      amount: 1500,
      calculationDescription: null,
      component: { code: 'TRAVEL', name: 'Travel' },
    },
    {
      id: 'l3',
      type: 'DEDUCTION',
      quantity: null,
      rate: 12,
      baseAmount: 15000,
      amount: 1800,
      calculationDescription: 'PF 12%',
      component: { code: 'PF', name: 'Provident Fund' },
    },
    {
      id: 'l4',
      type: 'EMPLOYER_CONTRIBUTION',
      quantity: null,
      rate: 12,
      baseAmount: 15000,
      amount: 1800,
      calculationDescription: null,
      component: { code: 'PF_ER', name: 'PF (Employer)' },
    },
  ],
  adjustments: [
    {
      id: 'a1',
      type: 'BONUS',
      name: 'Diwali bonus',
      amount: 5000,
      isEarning: true,
      taxable: true,
      status: 'APPLIED',
      reason: 'Festival',
    },
  ],
  statutoryContributions: [
    {
      type: 'PF',
      side: 'EMPLOYEE',
      subType: null,
      wageBase: 15000,
      rate: 12,
      amount: 1800,
      calculationDescription: 'PF wage ceiling',
    },
  ],
  payrollTds: {
    amount: 1200,
    financialYear: '2026-27',
    taxableIncomeYtd: 300000,
    taxDeductedYtd: 6000,
    calculationDescription: 'Projected',
    taxComputation: {
      regime: 'NEW',
      annualGross: 600000,
      exemptions: 0,
      deductions: 75000,
      taxableIncome: 525000,
      totalTax: 14400,
      remainingTax: 8400,
    },
  },
  grossEarnings: 51500,
  totalEarnings: 51500,
  totalDeductions: 3000,
  totalEmployerContributions: 1800,
  netSalary: 48500,
  employerCost: 53300,
  pfWage: 15000,
  esiWage: 0,
  taxableIncome: 44000,
  payments: [
    {
      id: 'pay-1',
      amount: 48500,
      method: 'BANK_TRANSFER',
      status: 'PENDING',
      transactionRef: null,
      paidAt: null,
      failedAt: null,
      failureReason: null,
    },
  ],
  payslip: {
    id: 'ps-1',
    status: 'GENERATED',
    payslipNumber: 'PS-202610-BW-001',
  },
};

const makeService = (run: object | null = RUN) => {
  const prisma = {
    payrollRun: {
      findUnique: jest.fn().mockResolvedValue(run),
      update: jest.fn().mockResolvedValue({}),
      delete: jest.fn().mockResolvedValue({}),
    },
    payrollItem: {
      findFirst: jest.fn().mockResolvedValue(ITEM),
      findMany: jest.fn().mockResolvedValue([]),
      groupBy: jest.fn().mockResolvedValue([]),
      count: jest.fn().mockResolvedValue(3),
      deleteMany: jest.fn().mockResolvedValue({}),
      update: jest.fn().mockResolvedValue({}),
    },
    payrollPayment: { groupBy: jest.fn().mockResolvedValue([]) },
    employeeBankDetail: { findMany: jest.fn().mockResolvedValue([]) },
    payslip: { groupBy: jest.fn().mockResolvedValue([]) },
    auditLog: { findMany: jest.fn().mockResolvedValue([]) },
    $transaction: jest.fn((arg: unknown) =>
      Array.isArray(arg)
        ? Promise.all(arg)
        : Promise.resolve(
            (arg as (tx: unknown) => unknown)({
              $executeRaw: jest.fn().mockResolvedValue(0),
            }),
          ),
    ),
  };
  const calculation = {
    readiness: jest.fn().mockResolvedValue({ ready: true }),
    calculate: jest.fn().mockResolvedValue({ calculated: 0, skipped: [] }),
  };
  const audit = { log: jest.fn().mockResolvedValue(undefined) };
  const service = new PayrollRunsService(
    prisma as never,
    calculation as never,
    audit as never,
  );
  return { service, prisma, audit, calculation };
};

describe('timelineStep', () => {
  it('walks prepare → calculate → approve → finalize → pay → publish', () => {
    expect(TIMELINE_STEPS).toEqual([
      'PREPARATION',
      'CALCULATION',
      'APPROVAL',
      'FINALIZATION',
      'PAYMENT',
      'PAYSLIP',
    ]);
    expect(timelineStep(null, 0, 0)).toBe('PREPARATION');
    expect(timelineStep('DRAFT', 0, 0)).toBe('PREPARATION');
    expect(timelineStep('CANCELLED', 0, 0)).toBe('PREPARATION');
    expect(timelineStep('CALCULATED', 0, 0)).toBe('APPROVAL');
    expect(timelineStep('APPROVED', 0, 0)).toBe('FINALIZATION');
    expect(timelineStep('FINALIZED', 2, 5)).toBe('PAYMENT');
    expect(timelineStep('FINALIZED', 0, 5)).toBe('PAYSLIP');
    expect(timelineStep('FINALIZED', 0, 0)).toBe('COMPLETED');
  });
});

describe('PayrollRunsService output shapes', () => {
  it('item() — the full payroll item detail', async () => {
    const { service } = makeService();
    expect(await service.item('run-1', 'item-1')).toMatchSnapshot();
  });

  it('item() — a plain item without tax computation, adjustments or payslip', async () => {
    const { service, prisma } = makeService();
    prisma.payrollItem.findFirst.mockResolvedValue({
      ...ITEM,
      adjustments: [],
      lopEntries: [],
      statutoryContributions: [],
      payrollTds: null,
      payments: [],
      payslip: null,
      monthlyCtc: null,
    });
    expect(await service.item('run-1', 'item-1')).toMatchSnapshot();
  });

  it('item() — 404 when the item is not in the run', async () => {
    const { service, prisma } = makeService();
    prisma.payrollItem.findFirst.mockResolvedValue(null);
    await expect(service.item('run-1', 'nope')).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('items() — the paged employee rows', async () => {
    const { service, prisma } = makeService();
    prisma.payrollItem.findMany.mockResolvedValue([
      { ...ITEM, _count: { adjustments: 1 } },
    ]);
    expect(
      await service.items('run-1', { page: 1, limit: 50 }),
    ).toMatchSnapshot();
  });

  it('get() — the run overview with payment, payslip and timeline state', async () => {
    const { service, prisma } = makeService({ ...RUN, status: 'FINALIZED' });
    prisma.payrollItem.groupBy.mockImplementation(({ by }: { by: string[] }) =>
      Promise.resolve(
        by[0] === 'status'
          ? [
              { status: 'CALCULATED', _count: { _all: 3 } },
              { status: 'HOLD', _count: { _all: 1 } },
            ]
          : [
              {
                payrollRunId: 'run-1',
                _count: { _all: 4 },
                _sum: {
                  grossEarnings: 200000,
                  totalEarnings: 200000,
                  totalDeductions: 12000,
                  totalEmployerContributions: 7000,
                  netSalary: 188000,
                  employerCost: 207000,
                },
              },
            ],
      ),
    );
    prisma.payrollPayment.groupBy.mockResolvedValue([
      { status: 'PAID', _count: { _all: 2 }, _sum: { amount: 90000 } },
      { status: 'PENDING', _count: { _all: 1 }, _sum: { amount: 40000 } },
      { status: 'FAILED', _count: { _all: 1 }, _sum: { amount: 58000 } },
    ]);
    prisma.payslip.groupBy.mockResolvedValue([
      { status: 'GENERATED', _count: { _all: 2 } },
      { status: 'REGENERATED', _count: { _all: 1 } },
      { status: 'PUBLISHED', _count: { _all: 1 } },
    ]);
    prisma.auditLog.findMany.mockResolvedValue([
      {
        action: 'PAYROLL_RUN_CREATED',
        createdAt: new Date('2026-10-20T10:00:00.000Z'),
        actor: { fullName: 'Asha', email: 'asha@x.com' },
      },
      {
        action: 'PAYROLL_RUN_FINALIZED',
        createdAt: new Date('2026-10-30T10:00:00.000Z'),
        actor: null,
      },
    ]);
    expect(await service.get('run-1')).toMatchSnapshot();
  });

  it('get() — readiness is only computed for draft or calculated runs', async () => {
    const calculated = makeService({ ...RUN, status: 'CALCULATED' });
    await calculated.service.get('run-1');
    const approved = makeService({ ...RUN, status: 'APPROVED' });
    const result = await approved.service.get('run-1');
    expect(result.readiness).toBeNull();
  });

  it('toSummary() and emptyTotals()', () => {
    const { service } = makeService();
    expect(service.toSummary(RUN as never)).toMatchSnapshot();
    expect(service.emptyTotals()).toMatchSnapshot();
  });
});

describe('PayrollRunsService lifecycle rules', () => {
  it('refuses to act on a run that does not exist', async () => {
    const { service } = makeService(null);
    await expect(service.approve('x', 'u1')).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('approves only a calculated run that has employees', async () => {
    const { service, prisma, audit } = makeService({
      ...RUN,
      status: 'CALCULATED',
    });
    await service.approve('run-1', 'u1');
    expect(prisma.payrollRun.update).toHaveBeenCalledWith({
      where: { id: 'run-1' },
      data: { status: 'APPROVED', approvedAt: expect.any(Date) },
    });
    expect(audit.log).toHaveBeenCalledWith(
      expect.objectContaining({
        action: 'PAYROLL_RUN_APPROVED',
        actorId: 'u1',
      }),
    );

    const draft = makeService({ ...RUN, status: 'DRAFT' });
    await expect(draft.service.approve('run-1', 'u1')).rejects.toThrow(
      "A draft payroll run can't be approved",
    );

    const empty = makeService({ ...RUN, status: 'CALCULATED' });
    empty.prisma.payrollItem.count.mockResolvedValue(0);
    await expect(empty.service.approve('run-1', 'u1')).rejects.toBeInstanceOf(
      ConflictException,
    );
    expect(empty.prisma.payrollRun.update).not.toHaveBeenCalled();
  });

  it('reopens only an approved run', async () => {
    const ok = makeService({ ...RUN, status: 'APPROVED' });
    await ok.service.reopen('run-1', 'u1');
    expect(ok.prisma.payrollRun.update).toHaveBeenCalledWith({
      where: { id: 'run-1' },
      data: { status: 'CALCULATED', approvedAt: null },
    });

    const bad = makeService({ ...RUN, status: 'FINALIZED' });
    await expect(bad.service.reopen('run-1', 'u1')).rejects.toThrow(
      "A finalized payroll run can't be reopened",
    );
  });

  it('cancels draft, calculated or approved runs but never finalized ones', async () => {
    for (const status of ['DRAFT', 'CALCULATED', 'APPROVED']) {
      const { service, prisma } = makeService({ ...RUN, status });
      await service.cancel('run-1', 'u1');
      expect(prisma.payrollItem.deleteMany).toHaveBeenCalledWith({
        where: { payrollRunId: 'run-1' },
      });
    }
    const finalized = makeService({ ...RUN, status: 'FINALIZED' });
    await expect(
      finalized.service.cancel('run-1', 'u1'),
    ).rejects.toBeInstanceOf(ConflictException);
    expect(finalized.prisma.payrollItem.deleteMany).not.toHaveBeenCalled();
  });

  it('deletes only draft or cancelled runs', async () => {
    const ok = makeService({ ...RUN, status: 'CANCELLED' });
    await ok.service.remove('run-1');
    expect(ok.prisma.payrollRun.delete).toHaveBeenCalledWith({
      where: { id: 'run-1' },
    });

    const bad = makeService({ ...RUN, status: 'APPROVED' });
    await expect(bad.service.remove('run-1')).rejects.toThrow(
      "A approved payroll run can't be deleted",
    );
  });

  it('finalizes by queueing a payment and payslip per employee not on hold, then locking the run', async () => {
    const { service, prisma } = makeService({ ...RUN, status: 'APPROVED' });
    prisma.payrollItem.findMany.mockResolvedValue([
      {
        id: 'item-1',
        employeeId: 'emp-1',
        netSalary: 48500,
        employee: { employeeCode: 'BW-001' },
      },
      {
        id: 'item-2',
        employeeId: 'emp-2',
        netSalary: 30000,
        employee: { employeeCode: 'BW-002' },
      },
    ]);
    // Only the first employee has approved bank details.
    prisma.employeeBankDetail.findMany.mockResolvedValue([
      { employeeId: 'emp-1', accountLast4: '6789' },
    ]);
    const order: string[] = [];
    const tx = {
      $executeRaw: jest.fn().mockResolvedValue(0),
      payrollPayment: {
        createMany: jest.fn(() => Promise.resolve(order.push('payments'))),
      },
      payslip: {
        createMany: jest.fn(() => Promise.resolve(order.push('payslips'))),
      },
      payrollRun: {
        update: jest.fn(() => Promise.resolve(order.push('lock'))),
      },
    };
    prisma.$transaction.mockImplementation((fn: (t: typeof tx) => unknown) =>
      Promise.resolve(fn(tx)),
    );

    await service.finalize('run-1', undefined, 'u1');

    expect(prisma.payrollItem.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { payrollRunId: 'run-1', status: { not: 'HOLD' } },
      }),
    );
    expect(tx.payrollPayment.createMany).toHaveBeenCalledWith({
      data: [
        {
          payrollItemId: 'item-1',
          amount: 48500,
          method: 'BANK_TRANSFER',
          bankAccountLast4: '6789',
        },
        {
          payrollItemId: 'item-2',
          amount: 30000,
          method: 'BANK_TRANSFER',
          bankAccountLast4: null,
        },
      ],
    });
    expect(tx.payslip.createMany).toHaveBeenCalledWith({
      data: [
        { payrollItemId: 'item-1', payslipNumber: 'PS-202610-BW-001' },
        { payrollItemId: 'item-2', payslipNumber: 'PS-202610-BW-002' },
      ],
      skipDuplicates: true,
    });
    // Locking must come last: once FINALIZED the database refuses item writes.
    expect(order).toEqual(['payments', 'payslips', 'lock']);
  });

  it('holds an item only while the run is calculated or approved', async () => {
    const ok = makeService({ ...RUN, status: 'CALCULATED' });
    await ok.service.hold('run-1', 'item-1');
    expect(ok.prisma.payrollItem.update).toHaveBeenCalledWith({
      where: { id: 'item-1' },
      data: { status: 'HOLD' },
    });

    const bad = makeService({ ...RUN, status: 'FINALIZED' });
    await expect(bad.service.hold('run-1', 'item-1')).rejects.toBeInstanceOf(
      ConflictException,
    );
    expect(bad.prisma.payrollItem.update).not.toHaveBeenCalled();
  });

  it('does not touch an item that is already on hold', async () => {
    const { service, prisma } = makeService({ ...RUN, status: 'CALCULATED' });
    prisma.payrollItem.findFirst.mockResolvedValue({ ...ITEM, status: 'HOLD' });
    await service.hold('run-1', 'item-1');
    expect(prisma.payrollItem.update).not.toHaveBeenCalled();
  });
});

describe('PayrollRunsService taking turns', () => {
  /** Makes every transaction run its callback, and records each advisory lock taken. */
  const recordLocks = (prisma: ReturnType<typeof makeService>['prisma']) => {
    const keys: unknown[] = [];
    prisma.$transaction.mockImplementation((arg: unknown) =>
      Array.isArray(arg)
        ? Promise.all(arg)
        : Promise.resolve(
            (arg as (tx: unknown) => unknown)({
              $executeRaw: jest.fn((_sql: unknown, key: unknown) => {
                keys.push(key);
                return Promise.resolve(0);
              }),
            }),
          ),
    );
    return keys;
  };

  it.each([
    ['approve', (s: PayrollRunsService) => s.approve('run-1', 'u1')],
    ['reopen', (s: PayrollRunsService) => s.reopen('run-1', 'u1')],
    ['cancel', (s: PayrollRunsService) => s.cancel('run-1', 'u1')],
    ['delete', (s: PayrollRunsService) => s.remove('run-1')],
    ['hold', (s: PayrollRunsService) => s.hold('run-1', 'item-1')],
    ['release', (s: PayrollRunsService) => s.release('run-1', 'item-1', 'u1')],
    ['calculate', (s: PayrollRunsService) => s.calculate('run-1', 'u1')],
    [
      'finalize',
      (s: PayrollRunsService) => s.finalize('run-1', undefined, 'u1'),
    ],
    [
      'add an adjustment',
      (s: PayrollRunsService) =>
        s.addAdjustment(
          'run-1',
          'item-1',
          { type: 'BONUS', name: 'x', amount: 5, isEarning: true },
          'u1',
        ),
    ],
    [
      'remove an adjustment',
      (s: PayrollRunsService) =>
        s.removeAdjustment('run-1', 'item-1', 'adj-1', 'u1'),
    ],
    ['update', (s: PayrollRunsService) => s.update('run-1', {}, 'u1')],
  ])('%s waits for other work on the same run', async (_name, call) => {
    const { service, prisma } = makeService({ ...RUN, status: 'CALCULATED' });
    const keys = recordLocks(prisma);

    await call(service).catch(() => undefined);

    expect(keys[0]).toBe('payroll-run:run-1');
  });

  it('lets different runs go at the same time (different lock keys)', async () => {
    const { service, prisma } = makeService({ ...RUN, status: 'CALCULATED' });
    const keys = recordLocks(prisma);

    await service.hold('run-1', 'item-1');
    await service.hold('run-2', 'item-1');

    expect(keys).toEqual(['payroll-run:run-1', 'payroll-run:run-2']);
  });

  it('tells the nested calculation the lock is already held', async () => {
    const { service, calculation } = makeService({
      ...RUN,
      status: 'CALCULATED',
    });
    await service.calculate('run-1', 'u1');
    // Waiting for a lock it already holds would deadlock.
    expect(calculation.calculate).toHaveBeenCalledWith('run-1', undefined, {
      alreadyLocked: true,
    });
  });

  it('creates one run per month at a time', async () => {
    const { service, prisma } = makeService(null);
    const keys = recordLocks(prisma);
    Object.assign(prisma.payrollRun, {
      findUnique: jest.fn().mockResolvedValue(null),
      create: jest.fn().mockResolvedValue({ id: 'new-run' }),
    });

    await service
      .create({ payrollMonth: 5, payrollYear: 2026 }, 'u1')
      .catch(() => undefined);

    expect(keys[0]).toBe('payroll-run-month:2026-5');
  });

  it('answers 409, not 500, if the insert still collides with another instance', async () => {
    const { service, prisma } = makeService(null);
    recordLocks(prisma);
    Object.assign(prisma.payrollRun, {
      findUnique: jest.fn().mockResolvedValue(null),
      create: jest.fn().mockRejectedValue(
        new Prisma.PrismaClientKnownRequestError('dup', {
          code: 'P2002',
          clientVersion: 'x',
        }),
      ),
    });

    await expect(
      service.create({ payrollMonth: 5, payrollYear: 2026 }, 'u1'),
    ).rejects.toBeInstanceOf(ConflictException);
  });
});

describe('PayrollRunsService finalize rules', () => {
  it.each(['DRAFT', 'CALCULATED', 'FINALIZED', 'CANCELLED'])(
    'refuses to finalize a %s run and queues no money',
    async (status) => {
      const { service, prisma } = makeService({ ...RUN, status });

      await expect(
        service.finalize('run-1', undefined, 'u1'),
      ).rejects.toBeInstanceOf(ConflictException);
      expect(prisma.payrollItem.findMany).not.toHaveBeenCalled();
      expect(prisma.payrollRun.update).not.toHaveBeenCalled();
    },
  );
});

describe('PayrollRunsService net pay totals', () => {
  it('turns the database sums of each run into numbers', async () => {
    const { service, prisma } = makeService();
    prisma.payrollItem.groupBy = jest.fn().mockResolvedValue([
      {
        payrollRunId: 'run-1',
        _count: { _all: 2 },
        _sum: {
          grossEarnings: new Prisma.Decimal('90000.50'),
          totalEarnings: new Prisma.Decimal('91500.50'),
          totalDeductions: new Prisma.Decimal('13000.25'),
          totalEmployerContributions: new Prisma.Decimal('5400'),
          netSalary: new Prisma.Decimal('78500.25'),
          employerCost: new Prisma.Decimal('96900.50'),
        },
      },
    ]);

    const totals = await service.runTotals(['run-1', 'run-empty']);

    expect(totals.get('run-1')).toEqual({
      employees: 2,
      grossEarnings: 90000.5,
      totalEarnings: 91500.5,
      totalDeductions: 13000.25,
      totalEmployerContributions: 5400,
      netSalary: 78500.25,
      employerCost: 96900.5,
    });
    // A run with no items has no entry; callers fall back to emptyTotals().
    expect(totals.has('run-empty')).toBe(false);
  });

  it('does not query when there are no runs', async () => {
    const { service, prisma } = makeService();
    prisma.payrollItem.groupBy = jest.fn();

    await expect(service.runTotals([])).resolves.toEqual(new Map());
    expect(prisma.payrollItem.groupBy).not.toHaveBeenCalled();
  });
});
