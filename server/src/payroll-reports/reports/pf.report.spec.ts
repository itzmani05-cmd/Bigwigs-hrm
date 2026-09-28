import { Prisma } from '../../../generated/prisma/client';
import { generatePfReport } from './pf.report';

function decimal(value: number) {
  return new Prisma.Decimal(value);
}

describe('generatePfReport', () => {
  const findMany = jest.fn();
  const count = jest.fn();
  const transaction = jest.fn((ops: Promise<unknown>[]) => Promise.all(ops));
  const prisma = {
    payrollItem: { findMany, count },
    $transaction: transaction,
  } as any;

  beforeEach(() => jest.clearAllMocks());

  it('splits employee/employer PF and surfaces EPS/EDLI sub-types from already-calculated contributions', async () => {
    findMany.mockResolvedValue([
      {
        employee: {
          id: 'emp-1',
          employeeCode: 'E001',
          firstName: 'Asha',
          lastName: 'Rao',
          displayName: null,
        },
        payrollRun: { id: 'run-1', payrollMonth: 3, payrollYear: 2026 },
        statutoryContributions: [
          {
            side: 'EMPLOYEE',
            subType: null,
            wageBase: decimal(15000),
            rate: decimal(12),
            amount: decimal(1800),
            ruleVersion: 'PF-2026-1',
          },
          {
            side: 'EMPLOYER',
            subType: 'EPS',
            wageBase: decimal(15000),
            rate: decimal(8.33),
            amount: decimal(1250),
            ruleVersion: 'PF-2026-1',
          },
          {
            side: 'EMPLOYER',
            subType: 'EDLI',
            wageBase: decimal(15000),
            rate: decimal(0.5),
            amount: decimal(75),
            ruleVersion: 'PF-2026-1',
          },
        ],
      },
    ]);
    count.mockResolvedValue(1);

    const result = await generatePfReport(prisma, {}, null);

    expect(result.items[0]).toMatchObject({
      pfWage: 15000,
      employeePf: 1800,
      employerPf: 1325,
      eps: 1250,
      edli: 75,
      totalPfContribution: 3125,
      ruleVersion: 'PF-2026-1',
    });
  });

  it('only queries payroll items that actually have a PF contribution', async () => {
    findMany.mockResolvedValue([]);
    count.mockResolvedValue(0);

    await generatePfReport(prisma, {}, null);

    const where = findMany.mock.calls[0][0].where;
    expect(where.statutoryContributions).toEqual({ some: { type: 'PF' } });
  });
});
