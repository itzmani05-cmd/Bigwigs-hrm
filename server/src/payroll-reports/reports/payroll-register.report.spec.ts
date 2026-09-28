import { Prisma } from '../../../generated/prisma/client';
import { generatePayrollRegister } from './payroll-register.report';

function decimal(value: number) {
  return new Prisma.Decimal(value);
}

describe('generatePayrollRegister', () => {
  const findMany = jest.fn();
  const count = jest.fn();
  const aggregate = jest.fn();
  const transaction = jest.fn((ops: Promise<unknown>[]) => Promise.all(ops));

  const prisma = {
    payrollItem: { findMany, count, aggregate },
    $transaction: transaction,
  } as any;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  const baseItem = {
    calendarDays: 30,
    workingDays: decimal(26),
    paidDays: decimal(25),
    presentDays: decimal(24),
    absentDays: decimal(1),
    paidLeaveDays: decimal(1),
    unpaidLeaveDays: decimal(0),
    halfDays: decimal(0),
    lopDays: decimal(1),
    grossEarnings: decimal(50000),
    totalEarnings: decimal(50000),
    totalDeductions: decimal(6000),
    totalEmployerContributions: decimal(4000),
    netSalary: decimal(44000),
    employerCost: decimal(54000),
    employee: {
      id: 'emp-1',
      employeeCode: 'E001',
      firstName: 'Asha',
      lastName: 'Rao',
      displayName: null,
      employmentType: 'FULL_TIME',
      employmentStatus: 'ACTIVE',
      workLocation: null,
      department: { id: 'dept-1', name: 'Engineering', code: 'ENG' },
      designation: { id: 'des-1', name: 'SDE II', code: 'SDE2' },
    },
    payrollRun: {
      id: 'run-1',
      payrollMonth: 3,
      payrollYear: 2026,
      periodStart: new Date('2026-03-01'),
      periodEnd: new Date('2026-03-31'),
      payDate: new Date('2026-04-01'),
      status: 'FINALIZED',
    },
    lines: [
      {
        amount: decimal(30000),
        type: 'EARNING',
        component: { code: 'BASIC', name: 'Basic' },
      },
      {
        amount: decimal(20000),
        type: 'EARNING',
        component: { code: 'HRA', name: 'HRA' },
      },
    ],
    statutoryContributions: [
      { type: 'PF', side: 'EMPLOYEE', amount: decimal(1800) },
      { type: 'PF', side: 'EMPLOYER', amount: decimal(1800) },
      { type: 'ESI', side: 'EMPLOYEE', amount: decimal(200) },
      { type: 'ESI', side: 'EMPLOYER', amount: decimal(400) },
      { type: 'PROFESSIONAL_TAX', side: 'EMPLOYEE', amount: decimal(200) },
    ],
    payrollTds: { amount: decimal(1000) },
    payments: [
      {
        status: 'PAID',
        paidAt: new Date('2026-04-01'),
        createdAt: new Date('2026-04-01'),
      },
    ],
  };

  it('derives basic salary, statutory splits and other deductions from finalized snapshot values without recalculating them', async () => {
    findMany.mockResolvedValue([baseItem]);
    count.mockResolvedValue(1);
    aggregate.mockResolvedValue({
      _sum: {
        grossEarnings: decimal(50000),
        totalEarnings: decimal(50000),
        totalDeductions: decimal(6000),
        totalEmployerContributions: decimal(4000),
        netSalary: decimal(44000),
        employerCost: decimal(54000),
      },
    });

    const result = await generatePayrollRegister(prisma, {}, null);

    expect(result.items).toHaveLength(1);
    const row = result.items[0];
    expect(row.basicSalary).toBe(30000);
    expect(row.employeePf).toBe(1800);
    expect(row.employerPf).toBe(1800);
    expect(row.employeeEsi).toBe(200);
    expect(row.employerEsi).toBe(400);
    expect(row.professionalTax).toBe(200);
    expect(row.tds).toBe(1000);
    // totalDeductions(6000) - employeePf(1800) - employeeEsi(200) - PT(200) - tds(1000)
    expect(row.otherDeductions).toBe(2800);
    expect(row.paymentStatus).toBe('PAID');
    expect(row.netSalary).toBe(44000);
    expect(result.summary.netSalary).toBe(44000);
  });

  it("scopes to the caller's own employeeId when provided, ignoring a different requested employeeId", async () => {
    findMany.mockResolvedValue([]);
    count.mockResolvedValue(0);
    aggregate.mockResolvedValue({ _sum: {} });

    await generatePayrollRegister(
      prisma,
      { employeeId: 'someone-else' },
      'emp-self',
    );

    const where = findMany.mock.calls[0][0].where;
    expect(where.employeeId).toBe('emp-self');
  });

  it('returns an empty, zeroed result for a payroll run with no items', async () => {
    findMany.mockResolvedValue([]);
    count.mockResolvedValue(0);
    aggregate.mockResolvedValue({ _sum: {} });

    const result = await generatePayrollRegister(prisma, {}, null);

    expect(result.items).toEqual([]);
    expect(result.total).toBe(0);
    expect(result.summary).toEqual({
      grossEarnings: 0,
      totalEarnings: 0,
      totalDeductions: 0,
      totalEmployerContributions: 0,
      netSalary: 0,
      employerCost: 0,
    });
  });

  it('rejects an unwhitelisted sort field', async () => {
    await expect(
      generatePayrollRegister(
        prisma,
        { sortBy: '1; DROP TABLE payroll_items' } as any,
        null,
      ),
    ).rejects.toThrow(/Invalid sortBy/);
  });
});
