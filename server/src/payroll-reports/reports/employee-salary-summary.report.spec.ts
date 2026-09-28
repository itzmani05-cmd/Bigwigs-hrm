import { Prisma } from '../../../generated/prisma/client';
import { generateEmployeeSalarySummary } from './employee-salary-summary.report';

function decimal(value: number) {
  return new Prisma.Decimal(value);
}

describe('generateEmployeeSalarySummary', () => {
  const findMany = jest.fn();
  const count = jest.fn();
  const transaction = jest.fn((ops: Promise<unknown>[]) => Promise.all(ops));
  const prisma = {
    employeeSalary: { findMany, count },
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
      employmentType: 'FULL_TIME',
      department: { name: 'Engineering' },
      designation: { name: 'SDE II' },
    },
    salaryStructure: { id: 'ss-1', name: 'Standard', code: 'STD' },
    monthlyGross: decimal(50000),
    annualGross: decimal(600000),
    monthlyCtc: decimal(58000),
    annualCtc: decimal(696000),
    effectiveFrom: new Date('2026-01-01'),
    effectiveTo: null,
    isActive: true,
  };

  it('maps salary structure assignment fields and derives a readable status', async () => {
    findMany.mockResolvedValue([item]);
    count.mockResolvedValue(1);

    const result = await generateEmployeeSalarySummary(prisma, {}, null);

    expect(result.items[0]).toMatchObject({
      employeeCode: 'E001',
      salaryStructure: 'Standard',
      monthlyGross: 50000,
      annualCtc: 696000,
      status: 'ACTIVE',
    });
  });

  it("scopes to the caller's own employeeId for self-service access", async () => {
    findMany.mockResolvedValue([]);
    count.mockResolvedValue(0);

    await generateEmployeeSalarySummary(
      prisma,
      { employeeId: 'someone-else' },
      'emp-self',
    );

    expect(findMany.mock.calls[0][0].where.employeeId).toBe('emp-self');
  });

  it('returns an empty list when the employee has no salary records', async () => {
    findMany.mockResolvedValue([]);
    count.mockResolvedValue(0);

    const result = await generateEmployeeSalarySummary(prisma, {}, 'emp-1');
    expect(result).toEqual({ items: [], total: 0, page: 1, limit: 20 });
  });
});
