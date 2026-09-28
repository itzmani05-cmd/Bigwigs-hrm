import { Prisma } from '../../../generated/prisma/client';
import { generateEmployeeLoanReport } from './employee-loan.report';

function decimal(value: number) {
  return new Prisma.Decimal(value);
}

describe('generateEmployeeLoanReport', () => {
  const findMany = jest.fn();
  const count = jest.fn();
  const transaction = jest.fn((ops: Promise<unknown>[]) => Promise.all(ops));
  const prisma = {
    payrollAdjustment: { findMany, count },
    $transaction: transaction,
  } as any;

  beforeEach(() => jest.clearAllMocks());

  it('marks the report unsupported and never fabricates an original/recovered/outstanding balance', async () => {
    findMany.mockResolvedValue([
      {
        type: 'LOAN',
        name: 'Salary advance recovery',
        amount: decimal(2000),
        status: 'APPLIED',
        reason: 'Monthly EMI',
        payrollItem: {
          employee: {
            id: 'emp-1',
            employeeCode: 'E001',
            firstName: 'Asha',
            lastName: 'Rao',
            displayName: null,
          },
          payrollRun: { payrollMonth: 3, payrollYear: 2026 },
        },
      },
    ]);
    count.mockResolvedValue(1);

    const result = await generateEmployeeLoanReport(prisma, {}, null);

    expect(result.supported).toBe(false);
    expect(result.items[0].originalAmount).toBeNull();
    expect(result.items[0].recoveredAmount).toBeNull();
    expect(result.items[0].outstandingAmount).toBeNull();
    expect(result.items[0].currentDeduction).toBe(2000);
  });

  it('only queries LOAN/ADVANCE adjustment types', async () => {
    findMany.mockResolvedValue([]);
    count.mockResolvedValue(0);

    await generateEmployeeLoanReport(prisma, {}, null);

    expect(findMany.mock.calls[0][0].where.type).toEqual({
      in: ['LOAN', 'ADVANCE'],
    });
  });
});
