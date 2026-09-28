import { Prisma } from '../../../generated/prisma/client';
import { generatePayslipReport } from './payslip.report';

function decimal(value: number) {
  return new Prisma.Decimal(value);
}

describe('generatePayslipReport', () => {
  const findMany = jest.fn();
  const count = jest.fn();
  const transaction = jest.fn((ops: Promise<unknown>[]) => Promise.all(ops));
  const prisma = {
    payrollItem: { findMany, count },
    $transaction: transaction,
  } as any;

  beforeEach(() => jest.clearAllMocks());

  const item = {
    employee: {
      id: 'emp-1',
      employeeCode: 'E001',
      firstName: 'Asha',
      lastName: 'Rao',
      displayName: null,
      department: { name: 'Engineering' },
      designation: { name: 'SDE II' },
    },
    payrollRun: {
      id: 'run-1',
      payrollMonth: 3,
      payrollYear: 2026,
      periodStart: new Date('2026-03-01'),
      periodEnd: new Date('2026-03-31'),
      payDate: new Date('2026-04-01'),
    },
    lines: [
      {
        type: 'EARNING',
        amount: decimal(30000),
        calculationDescription: null,
        component: { code: 'BASIC', name: 'Basic' },
      },
      {
        type: 'DEDUCTION',
        amount: decimal(200),
        calculationDescription: null,
        component: { code: 'PT', name: 'Professional Tax' },
      },
      {
        type: 'EMPLOYER_CONTRIBUTION',
        amount: decimal(1800),
        calculationDescription: null,
        component: { code: 'PF_ER', name: 'Employer PF' },
      },
    ],
    adjustments: [],
    statutoryContributions: [],
    lopEntries: [],
    lopDays: decimal(0),
    lopAmount: decimal(0),
    payrollTds: null,
    payslip: {
      payslipNumber: 'PS-001',
      status: 'PUBLISHED',
      generatedAt: new Date(),
      publishedAt: new Date(),
      filePath: null,
    },
    grossEarnings: decimal(30000),
    totalEarnings: decimal(30000),
    totalDeductions: decimal(200),
    totalEmployerContributions: decimal(1800),
    netSalary: decimal(29800),
    monthlyCtc: decimal(31800),
  };

  it('groups payroll lines by type into earnings/deductions/employer contributions', async () => {
    findMany.mockResolvedValue([item]);
    count.mockResolvedValue(1);

    const result = await generatePayslipReport(prisma, {}, null, true);

    expect(result.items[0].earnings).toEqual([
      { code: 'BASIC', name: 'Basic', amount: 30000, description: null },
    ]);
    expect(result.items[0].deductions).toEqual([
      { code: 'PT', name: 'Professional Tax', amount: 200, description: null },
    ]);
    expect(result.items[0].employerContributions).toEqual([
      { code: 'PF_ER', name: 'Employer PF', amount: 1800, description: null },
    ]);
    expect(result.items[0].netSalary).toBe(29800);
  });

  it('restricts a self-service (non-elevated) caller to published payslips only', async () => {
    findMany.mockResolvedValue([]);
    count.mockResolvedValue(0);

    await generatePayslipReport(prisma, {}, 'emp-1', false);

    const where = findMany.mock.calls[0][0].where;
    expect(where.payslip).toEqual({ status: 'PUBLISHED' });
    expect(where.employeeId).toBe('emp-1');
  });

  it('does not filter by payslip status for an elevated (HR/Payroll Admin) caller', async () => {
    findMany.mockResolvedValue([]);
    count.mockResolvedValue(0);

    await generatePayslipReport(prisma, {}, null, true);

    const where = findMany.mock.calls[0][0].where;
    expect(where.payslip).toBeUndefined();
  });
});
