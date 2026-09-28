import { Prisma } from '../../../generated/prisma/client';
import { generateEsiReport } from './esi.report';

function decimal(value: number) {
  return new Prisma.Decimal(value);
}

describe('generateEsiReport', () => {
  const findMany = jest.fn();
  const count = jest.fn();
  const transaction = jest.fn((ops: Promise<unknown>[]) => Promise.all(ops));
  const prisma = {
    payrollItem: { findMany, count },
    $transaction: transaction,
  } as any;

  beforeEach(() => jest.clearAllMocks());

  it('sums employee/employer ESI from calculated contributions without hardcoding any rate', async () => {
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
            wageBase: decimal(18000),
            rate: decimal(0.75),
            amount: decimal(135),
            ruleVersion: 'ESI-2026-1',
          },
          {
            side: 'EMPLOYER',
            subType: null,
            wageBase: decimal(18000),
            rate: decimal(3.25),
            amount: decimal(585),
            ruleVersion: 'ESI-2026-1',
          },
        ],
      },
    ]);
    count.mockResolvedValue(1);

    const result = await generateEsiReport(prisma, {}, null);

    expect(result.items[0]).toMatchObject({
      esiWage: 18000,
      employeeEsi: 135,
      employerEsi: 585,
      totalEsi: 720,
      ruleVersion: 'ESI-2026-1',
    });
  });

  it('scopes self-service callers to their own employeeId', async () => {
    findMany.mockResolvedValue([]);
    count.mockResolvedValue(0);

    await generateEsiReport(prisma, {}, 'emp-self');

    expect(findMany.mock.calls[0][0].where.employeeId).toBe('emp-self');
  });
});
