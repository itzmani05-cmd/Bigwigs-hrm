import { ConflictException, NotFoundException } from '@nestjs/common';
import { PayrollCalculationService } from './payroll-calculation.service';
import { STATUTORY_CODES } from './engine/payroll-calculator';

// Characterization tests for the service that loads a month's attendance,
// leave, overtime, rules and tax declarations, runs the (separately tested)
// engine for each employee and saves the result. Prisma is faked in memory;
// the engine behind it is the real one, so these pin what ends up persisted.

type Row = Record<string, any>;

const RUN = {
  id: 'run-1',
  payrollMonth: 10,
  payrollYear: 2026,
  status: 'DRAFT',
  lopCalculationMethod: 'CALENDAR_DAYS',
};

const component = (
  code: string,
  extra: Row = {},
  type: string = 'EARNING',
): Row => ({
  id: `c-${code}`,
  code,
  name: code,
  type,
  taxable: true,
  pfApplicable: false,
  esiApplicable: true,
  professionalTaxable: true,
  lopApplicable: true,
  isRecurring: true,
  ...extra,
});

const row = (
  comp: Row,
  calculation: string,
  displayOrder: number,
  extra: Row = {},
): Row => ({
  componentId: comp.id,
  component: comp,
  calculation,
  baseComponent: null,
  fixedAmount: null,
  percentage: null,
  displayOrder,
  ...extra,
});

/** The "Standard" structure: basic 50% of gross, HRA 40% of basic, ₹1,600 conveyance, balance special. */
const standardComponents = (): Row[] => [
  row(component('BASIC', { pfApplicable: true }), 'PERCENTAGE_OF_GROSS', 0, {
    percentage: 50,
  }),
  row(component('HRA'), 'PERCENTAGE_OF_BASIC', 1, { percentage: 40 }),
  row(component('CONV'), 'FIXED', 2, { fixedAmount: 1600 }),
  row(component('SPA'), 'BALANCE', 3),
];

const salary = (over: Row = {}): Row => ({
  id: 'sal-1',
  effectiveFrom: new Date('2026-04-01T00:00:00Z'),
  effectiveTo: null,
  monthlyGross: 50000,
  monthlyCtc: 56000,
  components: standardComponents(),
  ...over,
});

const employee = (over: Row = {}): Row => ({
  id: 'emp-1',
  employeeCode: 'E001',
  firstName: 'Priya',
  lastName: 'Raman',
  displayName: null,
  joiningDate: new Date('2025-01-06T00:00:00Z'),
  exitDate: null,
  personalInfo: { state: 'Karnataka' },
  salaries: [salary()],
  ...over,
});

const PF_RULE = {
  type: 'PF',
  ruleVersion: 'EPF-2024',
  employeeRate: 12,
  employerRate: 12,
  wageCeiling: 15000,
};
const ESI_RULE = {
  type: 'ESI',
  ruleVersion: 'ESI-2024',
  employeeRate: 0.75,
  employerRate: 3.25,
  wageCeiling: 21000,
};
const TDS_RULE = {
  type: 'TDS',
  ruleVersion: 'IT-FY2025-26',
  employeeRate: null,
  employerRate: null,
  wageCeiling: null,
};
const PT_KARNATAKA = {
  id: 'pt-ka',
  stateCode: 'KA',
  authorityName: 'Karnataka Tax on Professions Act',
  minimumSalary: 25000,
  maximumSalary: null,
  taxAmount: 200,
  frequency: 'MONTHLY',
};

interface World {
  run?: Row | null;
  employees?: Row[];
  rules?: Row[];
  ptRules?: Row[];
  holidays?: Row[];
  attendance?: Row[];
  leaves?: Row[];
  overtime?: Row[];
  declarations?: Row[];
  /** Items already booked in earlier months of the financial year. */
  priorItems?: Row[];
  /** Items already in this run (their adjustments are carried over). */
  existingItems?: Row[];
}

const setup = (world: World = {}) => {
  const w: Required<World> = {
    run: RUN,
    employees: [employee()],
    rules: [PF_RULE, ESI_RULE, TDS_RULE],
    ptRules: [],
    holidays: [],
    attendance: [],
    leaves: [],
    overtime: [],
    declarations: [],
    priorItems: [],
    existingItems: [],
    ...world,
  };

  const tx = {
    $executeRaw: jest.fn().mockResolvedValue(0),
    payrollItem: {
      deleteMany: jest.fn().mockResolvedValue({ count: 0 }),
      createMany: jest.fn().mockResolvedValue({}),
    },
    payrollLine: { createMany: jest.fn().mockResolvedValue({}) },
    payrollLOP: { createMany: jest.fn().mockResolvedValue({}) },
    statutoryContribution: { createMany: jest.fn().mockResolvedValue({}) },
    payrollAdjustment: { createMany: jest.fn().mockResolvedValue({}) },
    payrollOvertime: { updateMany: jest.fn().mockResolvedValue({}) },
    taxComputation: {
      findMany: jest.fn().mockResolvedValue([]),
      createMany: jest.fn().mockResolvedValue({}),
      update: jest.fn().mockResolvedValue({}),
    },
    payrollTds: { createMany: jest.fn().mockResolvedValue({}) },
    payrollRun: { update: jest.fn().mockResolvedValue({}) },
  };

  const prisma = {
    payrollRun: { findUnique: jest.fn().mockResolvedValue(w.run) },
    salaryComponent: {
      upsert: jest.fn(({ where }) =>
        Promise.resolve({ id: `c-${where.code}` }),
      ),
    },
    employee: {
      findMany: jest.fn().mockResolvedValue(w.employees),
      count: jest.fn().mockResolvedValue(w.employees.length),
    },
    payrollStatutoryRule: {
      findFirst: jest.fn(({ where }) =>
        Promise.resolve(w.rules.find((r) => r.type === where.type) ?? null),
      ),
    },
    professionalTaxRule: { findMany: jest.fn().mockResolvedValue(w.ptRules) },
    holiday: { findMany: jest.fn().mockResolvedValue(w.holidays) },
    attendance: { findMany: jest.fn().mockResolvedValue(w.attendance) },
    leaveRequest: { findMany: jest.fn().mockResolvedValue(w.leaves) },
    payrollOvertime: { findMany: jest.fn().mockResolvedValue(w.overtime) },
    taxDeclaration: { findMany: jest.fn().mockResolvedValue(w.declarations) },
    // Two different reads: earlier months' totals (by payrollRun) and this
    // run's current items (by payrollRunId).
    payrollItem: {
      findMany: jest.fn(({ where }) =>
        Promise.resolve(where.payrollRunId ? w.existingItems : w.priorItems),
      ),
    },
    $transaction: jest.fn((fn: (t: typeof tx) => Promise<unknown>) => fn(tx)),
  };

  const service = new PayrollCalculationService(prisma as never);

  // Helpers that read what was saved.
  const item = (n = 0) =>
    (tx.payrollItem.createMany.mock.calls[0][0].data as Row[])[n];
  const lines = (n = 0): Record<string, number> => {
    const itemId = item(n).id;
    const data = (
      tx.payrollLine.createMany.mock.calls[0][0].data as Row[]
    ).filter((l) => l.payrollItemId === itemId);
    return Object.fromEntries(
      data.map((l) => [String(l.componentId).replace(/^c-/, ''), l.amount]),
    );
  };
  return { service, prisma, tx, item, lines };
};

describe('PayrollCalculationService', () => {
  describe('which runs can be calculated', () => {
    it('rejects a run that does not exist', async () => {
      const { service } = setup({ run: null });
      await expect(service.calculate('nope')).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });

    it.each(['DRAFT', 'CALCULATED'])('allows a %s run', async (status) => {
      const { service, tx } = setup({ run: { ...RUN, status } });
      await expect(service.calculate('run-1')).resolves.toMatchObject({
        calculated: 1,
      });
      expect(tx.payrollRun.update).toHaveBeenCalled();
    });

    it.each(['APPROVED', 'FINALIZED', 'CANCELLED'])(
      'refuses a %s run and saves nothing',
      async (status) => {
        const { service, tx, prisma } = setup({ run: { ...RUN, status } });
        await expect(service.calculate('run-1')).rejects.toBeInstanceOf(
          ConflictException,
        );
        expect(prisma.$transaction).not.toHaveBeenCalled();
        expect(tx.payrollItem.createMany).not.toHaveBeenCalled();
      },
    );

    it('tells the user to reopen an approved run', async () => {
      const { service } = setup({ run: { ...RUN, status: 'APPROVED' } });
      await expect(service.calculate('run-1')).rejects.toThrow(
        /reopen it first/,
      );
    });
  });

  describe('who is included', () => {
    it("selects employees who joined by month end, have a salary in the month, and haven't left before it", async () => {
      const { service, prisma } = setup();
      await service.calculate('run-1');

      const where = prisma.employee.findMany.mock.calls[0][0].where;
      expect(where.joiningDate).toEqual({
        lte: new Date('2026-10-31T00:00:00Z'),
      });
      expect(where.salaries.some).toMatchObject({
        isActive: true,
        effectiveFrom: { lte: new Date('2026-10-31T00:00:00Z') },
      });
      expect(JSON.stringify(where.AND)).toContain('ACTIVE');
      expect(JSON.stringify(where.AND)).toContain('ON_LEAVE');
      // A leaver is still paid for the month they left in.
      expect(JSON.stringify(where.AND)).toContain('2026-10-01');
    });

    it('limits the run to the given employees', async () => {
      const { service, prisma } = setup();
      await service.calculate('run-1', ['emp-1']);
      expect(prisma.employee.findMany.mock.calls[0][0].where.id).toEqual({
        in: ['emp-1'],
      });
    });

    it('reports eligible employees and those missing a salary', async () => {
      const { service, prisma } = setup();
      prisma.employee.count.mockResolvedValue(4);
      prisma.employee.findMany.mockResolvedValue([
        {
          id: 'e9',
          employeeCode: 'E009',
          firstName: 'New',
          lastName: 'Joiner',
          displayName: null,
        },
      ]);

      const result = await service.readiness(RUN as never);

      expect(result.eligibleEmployees).toBe(4);
      expect(result.missingSalary).toEqual([
        { employeeId: 'e9', employeeCode: 'E009', name: 'New Joiner' },
      ]);
    });
  });

  describe('a normal full month', () => {
    it('pays the full salary split by the structure', async () => {
      const { service, item, lines } = setup();
      const result = await service.calculate('run-1');

      expect(result).toEqual({ calculated: 1, skipped: [] });
      expect(item()).toMatchObject({
        payrollRunId: 'run-1',
        employeeId: 'emp-1',
        status: 'CALCULATED',
        monthlyGross: 50000,
        calendarDays: 31,
        paidDays: 31,
        lopDays: 0,
        lopAmount: 0,
        grossEarnings: 50000,
      });
      expect(lines()).toMatchObject({
        BASIC: 25000,
        HRA: 10000,
        CONV: 1600,
        SPA: 13400,
      });
    });

    it('deducts PF on the capped wage and adds the employer share', async () => {
      const { service, item, lines } = setup();
      await service.calculate('run-1');

      expect(lines()[STATUTORY_CODES.PF_EMPLOYEE]).toBe(1800);
      expect(lines()[STATUTORY_CODES.PF_EMPLOYER]).toBeGreaterThan(0);
      expect(item().pfWage).toBe(25000);
      // ESI does not apply above its ₹21,000 ceiling.
      expect(lines()[STATUTORY_CODES.ESI_EMPLOYEE]).toBeUndefined();
    });

    it('nets deductions off earnings', async () => {
      const { service, item } = setup();
      await service.calculate('run-1');
      const saved = item();
      expect(saved.netSalary).toBeCloseTo(
        saved.totalEarnings - saved.totalDeductions,
        2,
      );
      expect(saved.employerCost).toBeGreaterThan(saved.totalEarnings);
    });

    it('saves the contribution rows and a tax projection with its TDS entry', async () => {
      const { service, tx } = setup();
      await service.calculate('run-1');

      expect(tx.statutoryContribution.createMany).toHaveBeenCalled();
      expect(tx.taxComputation.createMany).toHaveBeenCalledTimes(1);
      const tds = tx.payrollTds.createMany.mock.calls[0][0].data[0];
      expect(tds).toMatchObject({
        taxComputationId:
          tx.taxComputation.createMany.mock.calls[0][0].data[0].id,
        financialYear: '2026-2027',
      });
    });

    it('marks the run calculated and records the rule versions used', async () => {
      const { service, tx } = setup();
      await service.calculate('run-1');

      expect(tx.payrollRun.update).toHaveBeenCalledWith({
        where: { id: 'run-1' },
        data: {
          status: 'CALCULATED',
          calculatedAt: expect.any(Date),
          statutoryRuleVersion: 'PF:EPF-2024 ESI:ESI-2024 TDS:IT-FY2025-26',
        },
      });
    });

    it('creates the reserved statutory components if they are missing', async () => {
      const { service, prisma } = setup();
      await service.calculate('run-1');

      const codes = prisma.salaryComponent.upsert.mock.calls.map(
        (c) => c[0].where.code,
      );
      expect(codes).toEqual(
        expect.arrayContaining([
          STATUTORY_CODES.PF_EMPLOYEE,
          STATUTORY_CODES.PF_EMPLOYER,
          STATUTORY_CODES.ESI_EMPLOYEE,
          STATUTORY_CODES.ESI_EMPLOYER,
          STATUTORY_CODES.PROFESSIONAL_TAX,
          STATUTORY_CODES.TDS,
          STATUTORY_CODES.OVERTIME,
        ]),
      );
      // Existing components are never overwritten.
      expect(prisma.salaryComponent.upsert.mock.calls[0][0].update).toEqual({});
    });
  });

  describe('statutory rules', () => {
    it('charges ESI when gross is under the ceiling', async () => {
      const { service, lines } = setup({
        employees: [employee({ salaries: [salary({ monthlyGross: 18000 })] })],
      });
      await service.calculate('run-1');
      expect(lines()[STATUTORY_CODES.ESI_EMPLOYEE]).toBe(135);
      expect(lines()[STATUTORY_CODES.ESI_EMPLOYER]).toBeGreaterThan(0);
    });

    it('skips PF, ESI and TDS when no rule is active', async () => {
      const { service, lines, tx, prisma } = setup({
        rules: [],
        employees: [employee({ salaries: [salary({ monthlyGross: 18000 })] })],
      });
      await service.calculate('run-1');

      expect(lines()[STATUTORY_CODES.PF_EMPLOYEE]).toBeUndefined();
      expect(lines()[STATUTORY_CODES.ESI_EMPLOYEE]).toBeUndefined();
      expect(tx.taxComputation.createMany).not.toHaveBeenCalled();
      expect(tx.payrollTds.createMany).not.toHaveBeenCalled();
      expect(
        tx.payrollRun.update.mock.calls[0][0].data.statutoryRuleVersion,
      ).toBe('PF:- ESI:- TDS:-');
      expect(prisma.payrollStatutoryRule.findFirst).toHaveBeenCalledTimes(3);
    });

    it("looks rules up as of the month's last day", async () => {
      const { service, prisma } = setup();
      await service.calculate('run-1');
      const where =
        prisma.payrollStatutoryRule.findFirst.mock.calls[0][0].where;
      expect(where).toMatchObject({
        isActive: true,
        effectiveFrom: { lte: new Date('2026-10-31T00:00:00Z') },
      });
    });

    it("applies Professional Tax from the employee's state", async () => {
      const { service, lines } = setup({ ptRules: [PT_KARNATAKA] });
      await service.calculate('run-1');
      expect(lines()[STATUTORY_CODES.PROFESSIONAL_TAX]).toBe(200);
    });

    it('applies no Professional Tax when the state does not match any rule', async () => {
      const { service, lines } = setup({
        ptRules: [PT_KARNATAKA],
        employees: [employee({ personalInfo: { state: 'Kerala' } })],
      });
      await service.calculate('run-1');
      expect(lines()[STATUTORY_CODES.PROFESSIONAL_TAX]).toBeUndefined();
    });

    it('applies no Professional Tax when the employee has no state on file', async () => {
      const { service, lines } = setup({
        ptRules: [PT_KARNATAKA],
        employees: [employee({ personalInfo: null })],
      });
      await service.calculate('run-1');
      expect(lines()[STATUTORY_CODES.PROFESSIONAL_TAX]).toBeUndefined();
    });
  });

  describe('loss of pay', () => {
    it('cuts pay for a day marked absent', async () => {
      const { service, item, lines, tx } = setup({
        attendance: [
          {
            id: 'att-1',
            employeeId: 'emp-1',
            attendanceDate: new Date('2026-10-08T00:00:00Z'),
            status: 'ABSENT',
          },
        ],
      });
      await service.calculate('run-1');

      expect(item()).toMatchObject({ absentDays: 1, lopDays: 1, paidDays: 30 });
      expect(item().lopAmount).toBeGreaterThan(1500);
      expect(item().grossEarnings).toBeLessThan(50000);
      // BASIC is cut in proportion: 25000 × 30/31.
      expect(lines().BASIC).toBeCloseTo(24193.55, 2);

      const lop = tx.payrollLOP.createMany.mock.calls[0][0].data;
      expect(lop).toHaveLength(1);
      expect(lop[0]).toMatchObject({
        days: 1,
        source: 'ABSENCE',
        attendanceId: 'att-1',
        reason: 'Marked absent',
      });
    });

    it('does not cut pay for a working day with no attendance row', async () => {
      const { service, item, tx } = setup({ attendance: [] });
      await service.calculate('run-1');
      expect(item()).toMatchObject({ lopDays: 0, paidDays: 31 });
      expect(tx.payrollLOP.createMany).not.toHaveBeenCalled();
    });

    it('does not cut pay for a present day', async () => {
      const { service, item } = setup({
        attendance: [
          {
            id: 'a',
            employeeId: 'emp-1',
            attendanceDate: new Date('2026-10-08T00:00:00Z'),
            status: 'PRESENT',
          },
        ],
      });
      await service.calculate('run-1');
      expect(item()).toMatchObject({ lopDays: 0, presentDays: 1 });
    });

    it('cuts pay for approved unpaid leave but not for paid leave', async () => {
      const unpaid = setup({
        leaves: [
          {
            id: 'lv-1',
            employeeId: 'emp-1',
            startDate: new Date('2026-10-12T00:00:00Z'),
            endDate: new Date('2026-10-13T00:00:00Z'),
            isHalfDay: false,
            leaveType: { isPaid: false },
          },
        ],
      });
      await unpaid.service.calculate('run-1');
      expect(unpaid.item()).toMatchObject({ unpaidLeaveDays: 2, lopDays: 2 });
      expect(
        unpaid.tx.payrollLOP.createMany.mock.calls[0][0].data[0],
      ).toMatchObject({ source: 'UNPAID_LEAVE', leaveRequestId: 'lv-1' });

      const paid = setup({
        leaves: [
          {
            id: 'lv-2',
            employeeId: 'emp-1',
            startDate: new Date('2026-10-12T00:00:00Z'),
            endDate: new Date('2026-10-13T00:00:00Z'),
            isHalfDay: false,
            leaveType: { isPaid: true },
          },
        ],
      });
      await paid.service.calculate('run-1');
      expect(paid.item()).toMatchObject({ paidLeaveDays: 2, lopDays: 0 });
    });

    it('only considers approved leave overlapping the month', async () => {
      const { service, prisma } = setup();
      await service.calculate('run-1');
      expect(prisma.leaveRequest.findMany.mock.calls[0][0].where).toMatchObject(
        {
          status: 'APPROVED',
          startDate: { lte: new Date('2026-10-31T00:00:00Z') },
          endDate: { gte: new Date('2026-10-01T00:00:00Z') },
        },
      );
    });

    it("does not count a holiday against the employee's working days", async () => {
      const { service, item } = setup({
        holidays: [{ holidayDate: new Date('2026-10-20T00:00:00Z') }],
        attendance: [
          {
            id: 'a',
            employeeId: 'emp-1',
            attendanceDate: new Date('2026-10-20T00:00:00Z'),
            status: 'ABSENT',
          },
        ],
      });
      await service.calculate('run-1');
      expect(item()).toMatchObject({ absentDays: 0, lopDays: 0 });
    });

    it('divides by working days when the run uses that method', async () => {
      const { service, item } = setup({
        run: { ...RUN, lopCalculationMethod: 'WORKING_DAYS' },
        attendance: [
          {
            id: 'a',
            employeeId: 'emp-1',
            attendanceDate: new Date('2026-10-08T00:00:00Z'),
            status: 'ABSENT',
          },
        ],
      });
      await service.calculate('run-1');
      // October 2026 has 22 working days: one absence is 1/22 of the month.
      expect(item()).toMatchObject({
        workingDays: 22,
        lopDays: 1,
        paidDays: 21,
      });
    });
  });

  describe('joiners, leavers and salary changes inside the month', () => {
    it('pays a mid-month joiner only from the joining date', async () => {
      const { service, item, tx } = setup({
        employees: [
          employee({
            joiningDate: new Date('2026-10-10T00:00:00Z'),
            salaries: [
              salary({ effectiveFrom: new Date('2026-10-10T00:00:00Z') }),
            ],
          }),
        ],
      });
      await service.calculate('run-1');

      expect(item()).toMatchObject({ lopDays: 9, paidDays: 22 });
      const lop = tx.payrollLOP.createMany.mock.calls[0][0].data;
      expect(lop).toHaveLength(9);
      expect(lop[0].reason).toBe('Not yet on payroll');
    });

    it('pays a leaver up to their exit date, and not after', async () => {
      const { service, item, tx } = setup({
        employees: [employee({ exitDate: new Date('2026-10-20T00:00:00Z') })],
      });
      await service.calculate('run-1');

      expect(item()).toMatchObject({ lopDays: 11, paidDays: 20 });
      expect(tx.payrollLOP.createMany.mock.calls[0][0].data[0].reason).toBe(
        'No longer on payroll',
      );
    });

    it('stops paying when the salary itself ends mid-month', async () => {
      const { service, item } = setup({
        employees: [
          employee({
            salaries: [
              salary({ effectiveTo: new Date('2026-10-15T00:00:00Z') }),
            ],
          }),
        ],
      });
      await service.calculate('run-1');
      expect(item()).toMatchObject({ lopDays: 16, paidDays: 15 });
    });

    it('uses the later salary when the salary was revised during the month', async () => {
      const before = salary({
        id: 'sal-old',
        monthlyGross: 40000,
        effectiveFrom: new Date('2026-04-01T00:00:00Z'),
        effectiveTo: new Date('2026-10-14T00:00:00Z'),
      });
      const after = salary({
        id: 'sal-new',
        monthlyGross: 60000,
        effectiveFrom: new Date('2026-10-15T00:00:00Z'),
        effectiveTo: null,
      });
      const { service, item } = setup({
        employees: [employee({ salaries: [before, after] })],
      });
      await service.calculate('run-1');

      expect(item().monthlyGross).toBe(60000);
      expect(item().lopDays).toBe(0);
    });
  });

  describe('overtime', () => {
    const overtime = [
      { id: 'ot-1', employeeId: 'emp-1', amount: 1200 },
      { id: 'ot-2', employeeId: 'emp-1', amount: 300 },
    ];

    it('pays approved overtime as its own line and links it to the item', async () => {
      const { service, lines, item, tx } = setup({ overtime });
      await service.calculate('run-1');

      expect(lines()[STATUTORY_CODES.OVERTIME]).toBe(1500);
      expect(item().totalEarnings).toBe(item().grossEarnings + 1500);
      expect(tx.payrollOvertime.updateMany).toHaveBeenCalledWith({
        where: { id: { in: ['ot-1', 'ot-2'] } },
        data: { payrollItemId: expect.any(String) },
      });
    });

    it('loads only approved overtime that is unpaid or already in this run', async () => {
      const { service, prisma } = setup();
      await service.calculate('run-1');

      const where = prisma.payrollOvertime.findMany.mock.calls[0][0].where;
      expect(where.isApproved).toBe(true);
      expect(where.OR).toEqual([
        { payrollItemId: null },
        { payrollItem: { payrollRunId: 'run-1' } },
      ]);
    });

    it('adds no overtime line and links nothing when there is none', async () => {
      const { service, lines, tx } = setup();
      await service.calculate('run-1');
      expect(lines()[STATUTORY_CODES.OVERTIME]).toBeUndefined();
      expect(tx.payrollOvertime.updateMany).not.toHaveBeenCalled();
    });
  });

  describe('adjustments carried over on recalculation', () => {
    const bonus = {
      type: 'BONUS',
      name: 'Diwali bonus',
      amount: 5000,
      isEarning: true,
      taxable: true,
      reason: 'Festival',
    };

    it('re-applies earlier adjustments to the new item', async () => {
      const { service, item, tx } = setup({
        existingItems: [{ employeeId: 'emp-1', adjustments: [bonus] }],
      });
      await service.calculate('run-1');

      expect(tx.payrollAdjustment.createMany).toHaveBeenCalledWith({
        data: [
          expect.objectContaining({
            name: 'Diwali bonus',
            amount: 5000,
            status: 'APPLIED',
            approvedAt: expect.any(Date),
          }),
        ],
      });
      expect(item().totalEarnings).toBe(item().grossEarnings + 5000);
    });

    it('does not carry over cancelled adjustments', async () => {
      const { service, prisma } = setup();
      await service.calculate('run-1');

      const call = prisma.payrollItem.findMany.mock.calls.find(
        (c) => c[0].where.payrollRunId,
      )!;
      expect(call[0].select.adjustments.where).toEqual({
        status: { not: 'CANCELLED' },
      });
    });

    it('lowers net pay for a deduction adjustment', async () => {
      const base = setup();
      await base.service.calculate('run-1');

      const withDeduction = setup({
        existingItems: [
          {
            employeeId: 'emp-1',
            adjustments: [
              {
                type: 'DEDUCTION',
                name: 'Advance recovery',
                amount: 2000,
                isEarning: false,
                taxable: false,
                reason: null,
              },
            ],
          },
        ],
      });
      await withDeduction.service.calculate('run-1');

      expect(withDeduction.item().netSalary).toBeLessThan(
        base.item().netSalary,
      );
      expect(withDeduction.item().totalDeductions).toBeGreaterThanOrEqual(
        base.item().totalDeductions + 2000,
      );
    });
  });

  describe('income tax', () => {
    const highEarner = () =>
      employee({ salaries: [salary({ monthlyGross: 110000 })] });
    // April: all 12 months of the year are still ahead, so the projection is a full year.
    const april = { ...RUN, payrollMonth: 4 };

    it('uses the new regime when the employee has no declaration', async () => {
      const { service, tx } = setup({
        run: april,
        employees: [highEarner()],
      });
      await service.calculate('run-1');

      const data = tx.taxComputation.createMany.mock.calls[0][0].data[0];
      expect(data).toMatchObject({
        employeeId: 'emp-1',
        financialYear: '2026-2027',
        regime: 'NEW',
        taxDeclarationId: null,
        status: 'CALCULATED',
      });
      expect(data.totalTax).toBeGreaterThan(0);
    });

    it('uses the regime and amounts from a submitted or verified declaration', async () => {
      const declaration = {
        id: 'decl-1',
        employeeId: 'emp-1',
        taxRegime: 'OLD',
        rentPaid: 180000,
        investments: 120000,
        medicalInsurance: 20000,
      };
      const neu = setup({ run: april, employees: [highEarner()] });
      await neu.service.calculate('run-1');
      const old = setup({
        run: april,
        employees: [highEarner()],
        declarations: [declaration],
      });
      await old.service.calculate('run-1');

      const create = old.tx.taxComputation.createMany.mock.calls[0][0].data[0];
      expect(create).toMatchObject({
        regime: 'OLD',
        taxDeclarationId: 'decl-1',
      });
      expect(create.totalTax).not.toBe(
        neu.tx.taxComputation.createMany.mock.calls[0][0].data[0].totalTax,
      );
      expect(old.prisma.taxDeclaration.findMany.mock.calls[0][0].where).toEqual(
        {
          employeeId: { in: ['emp-1'] },
          financialYear: '2026-2027',
          status: { in: ['SUBMITTED', 'VERIFIED'] },
        },
      );
    });

    it('projects the year only from months it has data for (no earlier items means a low projection)', async () => {
      // Pinned behaviour: an October run with nothing booked for April–September
      // sees only the six months still ahead (₹6.6L), which is under the
      // tax-free limit. Real runs are done month by month, so history exists.
      const { service, lines, tx } = setup({ employees: [highEarner()] });
      await service.calculate('run-1');

      expect(lines()[STATUTORY_CODES.TDS]).toBeUndefined();
      expect(
        tx.taxComputation.createMany.mock.calls[0][0].data[0].annualGross,
      ).toBe(660000);
    });

    it('charges no TDS to a low earner', async () => {
      const { service, lines, tx } = setup();
      await service.calculate('run-1');
      expect(lines()[STATUTORY_CODES.TDS]).toBeUndefined();
      // The projection is still saved, with a zero TDS entry.
      expect(tx.payrollTds.createMany.mock.calls[0][0].data[0].amount).toBe(0);
    });

    it("deducts TDS for a high earner and records it against the year's total", async () => {
      const { service, lines, tx } = setup({
        run: april,
        employees: [highEarner()],
      });
      await service.calculate('run-1');

      const tds = lines()[STATUTORY_CODES.TDS];
      expect(tds).toBeGreaterThan(0);
      const entry = tx.payrollTds.createMany.mock.calls[0][0].data[0];
      expect(entry.amount).toBe(tds);
      expect(entry.taxDeductedYtd).toBe(tds);
    });

    it('reads earlier months only, and adds what they already withheld', async () => {
      const first = setup({ employees: [highEarner()] });
      await first.service.calculate('run-1');
      const firstTds = first.lines()[STATUTORY_CODES.TDS];

      const later = setup({
        employees: [highEarner()],
        priorItems: [
          {
            employeeId: 'emp-1',
            taxableIncome: 600000,
            payrollTds: { amount: 20000 },
          },
        ],
      });
      await later.service.calculate('run-1');

      const prior = later.prisma.payrollItem.findMany.mock.calls.find(
        (c) => c[0].where.payrollRun,
      )!;
      const months = prior[0].where.payrollRun.OR;
      expect(months).toHaveLength(6); // Apr–Sep before October
      expect(months[0]).toEqual({ payrollMonth: 4, payrollYear: 2026 });
      expect(prior[0].where.payrollRun.status).toEqual({ not: 'CANCELLED' });

      const entry = later.tx.payrollTds.createMany.mock.calls[0][0].data[0];
      expect(entry.taxableIncomeYtd).toBeGreaterThan(600000);
      expect(
        later.tx.taxComputation.createMany.mock.calls[0][0].data[0],
      ).toMatchObject({ taxAlreadyDeducted: 20000 });
      // Withholding already done lowers what is still due this month.
      expect(later.lines()[STATUTORY_CODES.TDS] ?? 0).not.toBe(firstTds);
    });

    it('does not look back for earlier months in the first month of the year', async () => {
      const { service, prisma } = setup({ run: { ...RUN, payrollMonth: 4 } });
      await service.calculate('run-1');
      const prior = prisma.payrollItem.findMany.mock.calls.find(
        (c) => c[0].where.payrollRun,
      );
      expect(prior).toBeUndefined();
    });

    it('treats January to March as part of the previous financial year', async () => {
      const { service, tx } = setup({
        run: { ...RUN, payrollMonth: 2, payrollYear: 2027 },
        employees: [highEarner()],
      });
      await service.calculate('run-1');
      expect(
        tx.taxComputation.createMany.mock.calls[0][0].data[0].financialYear,
      ).toBe('2026-2027');
    });
  });

  describe('taking turns with other calculations of the same run', () => {
    it('locks the run before touching its items', async () => {
      const { service, tx } = setup();
      await service.calculate('run-1');

      expect(tx.$executeRaw).toHaveBeenCalledTimes(1);
      expect(tx.$executeRaw.mock.calls[0].slice(1)).toEqual([
        'payroll-run:run-1',
      ]);
      expect(tx.$executeRaw.mock.invocationCallOrder[0]).toBeLessThan(
        tx.payrollItem.deleteMany.mock.invocationCallOrder[0],
      );
    });

    it('does not lock again when the caller already holds the lock', async () => {
      const { service, tx } = setup();
      await service.calculate('run-1', undefined, { alreadyLocked: true });
      expect(tx.$executeRaw).not.toHaveBeenCalled();
      expect(tx.payrollItem.createMany).toHaveBeenCalled();
    });
  });

  describe('replacing items on recalculation', () => {
    it('clears the whole run when calculating everyone', async () => {
      const { service, tx } = setup();
      await service.calculate('run-1');
      expect(tx.payrollItem.deleteMany).toHaveBeenCalledWith({
        where: { payrollRunId: 'run-1' },
      });
    });

    it('clears only the chosen employees when recalculating some', async () => {
      const { service, tx } = setup();
      await service.calculate('run-1', ['emp-1']);
      expect(tx.payrollItem.deleteMany).toHaveBeenCalledWith({
        where: { payrollRunId: 'run-1', employeeId: { in: ['emp-1'] } },
      });
    });

    it('deletes before it creates, in one transaction', async () => {
      const { service, tx, prisma } = setup();
      await service.calculate('run-1');

      expect(prisma.$transaction).toHaveBeenCalledTimes(1);
      const order = [
        tx.payrollItem.deleteMany.mock.invocationCallOrder[0],
        tx.payrollItem.createMany.mock.invocationCallOrder[0],
        tx.payrollRun.update.mock.invocationCallOrder[0],
      ];
      expect(order).toEqual([...order].sort((a, b) => a - b));
    });
  });

  describe('employees that cannot be calculated', () => {
    const overdrawn = {
      type: 'DEDUCTION',
      name: 'Recovery',
      amount: 999999,
      isEarning: false,
      taxable: false,
      reason: null,
    };
    const two = () => [
      employee(),
      employee({ id: 'emp-2', employeeCode: 'E002', firstName: 'Ravi' }),
    ];

    it('skips an employee whose deductions exceed pay, and still calculates the rest', async () => {
      const { service, tx } = setup({
        employees: two(),
        existingItems: [{ employeeId: 'emp-2', adjustments: [overdrawn] }],
      });
      const result = await service.calculate('run-1');

      expect(result.calculated).toBe(1);
      expect(result.skipped).toEqual([
        {
          employeeId: 'emp-2',
          employeeCode: 'E002',
          name: 'Ravi Raman',
          reason: expect.stringContaining('Deductions exceed earnings'),
        },
      ]);
      expect(tx.payrollItem.createMany).toHaveBeenCalledTimes(1);
      expect(
        tx.payrollItem.createMany.mock.calls[0][0].data[0].employeeId,
      ).toBe('emp-1');
    });

    it('drops a failed employee from the run by default', async () => {
      const { service, tx } = setup({
        employees: two(),
        existingItems: [{ employeeId: 'emp-2', adjustments: [overdrawn] }],
      });
      await service.calculate('run-1');
      // No employee filter: the whole run is cleared, so the failed one is gone.
      expect(tx.payrollItem.deleteMany).toHaveBeenCalledWith({
        where: { payrollRunId: 'run-1' },
      });
    });

    it('keeps a failed employee’s previous item when asked to', async () => {
      const { service, tx } = setup({
        employees: two(),
        existingItems: [{ employeeId: 'emp-2', adjustments: [overdrawn] }],
      });
      await service.calculate('run-1', undefined, { keepFailed: true });
      // Only the employee that was recalculated successfully is replaced.
      expect(tx.payrollItem.deleteMany).toHaveBeenCalledWith({
        where: { payrollRunId: 'run-1', employeeId: { in: ['emp-1'] } },
      });
    });

    it('does not swallow unexpected errors', async () => {
      const { service, prisma } = setup();
      prisma.leaveRequest.findMany.mockRejectedValue(new Error('db down'));
      await expect(service.calculate('run-1')).rejects.toThrow('db down');
    });
  });

  describe('several employees', () => {
    it('calculates each one separately from their own data', async () => {
      const { service, tx } = setup({
        employees: [
          employee(),
          employee({
            id: 'emp-2',
            employeeCode: 'E002',
            salaries: [salary({ monthlyGross: 30000 })],
          }),
        ],
        attendance: [
          {
            id: 'a-2',
            employeeId: 'emp-2',
            attendanceDate: new Date('2026-10-08T00:00:00Z'),
            status: 'ABSENT',
          },
        ],
      });
      const result = await service.calculate('run-1');

      expect(result.calculated).toBe(2);
      const [first, second] = tx.payrollItem.createMany.mock.calls[0][0].data;
      expect(first).toMatchObject({
        employeeId: 'emp-1',
        monthlyGross: 50000,
        lopDays: 0,
      });
      expect(second).toMatchObject({
        employeeId: 'emp-2',
        monthlyGross: 30000,
        lopDays: 1,
      });
    });

    it('fetches attendance, leave and overtime once for everyone', async () => {
      const { service, prisma } = setup({
        employees: [
          employee(),
          employee({ id: 'emp-2', employeeCode: 'E002' }),
        ],
      });
      await service.calculate('run-1');

      expect(prisma.attendance.findMany).toHaveBeenCalledTimes(1);
      expect(
        prisma.attendance.findMany.mock.calls[0][0].where.employeeId,
      ).toEqual({
        in: ['emp-1', 'emp-2'],
      });
      expect(prisma.leaveRequest.findMany).toHaveBeenCalledTimes(1);
      expect(prisma.payrollOvertime.findMany).toHaveBeenCalledTimes(1);
    });
  });
});
