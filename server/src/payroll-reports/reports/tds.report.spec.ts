import { Prisma } from '../../../generated/prisma/client';
import { generateTdsReport } from './tds.report';

function decimal(value: number) {
  return new Prisma.Decimal(value);
}

describe('generateTdsReport', () => {
  const findMany = jest.fn();
  const count = jest.fn();
  const transaction = jest.fn((ops: Promise<unknown>[]) => Promise.all(ops));
  const prisma = {
    taxComputation: { findMany, count },
    $transaction: transaction,
  } as any;

  beforeEach(() => jest.clearAllMocks());

  it("reports the annual tax computation plus the current month's PayrollTds entry without recomputing tax", async () => {
    findMany.mockResolvedValue([
      {
        employee: {
          id: 'emp-1',
          employeeCode: 'E001',
          firstName: 'Asha',
          lastName: 'Rao',
          displayName: null,
        },
        financialYear: '2025-2026',
        regime: 'NEW',
        taxableIncome: decimal(800000),
        taxBeforeRebate: decimal(60000),
        rebate: decimal(0),
        surcharge: decimal(0),
        cess: decimal(2400),
        totalTax: decimal(62400),
        taxAlreadyDeducted: decimal(31200),
        remainingTax: decimal(31200),
        ruleVersion: 'IT-2025-26',
        payrollTdsEntries: [
          {
            amount: decimal(5200),
            taxDeductedYtd: decimal(31200),
            taxableIncomeYtd: decimal(400000),
          },
        ],
      },
    ]);
    count.mockResolvedValue(1);

    const result = await generateTdsReport(
      prisma,
      { financialYear: '2025-2026' },
      null,
    );

    expect(result.items[0]).toMatchObject({
      financialYear: '2025-2026',
      taxRegime: 'NEW',
      totalTax: 62400,
      currentPayrollTds: 5200,
      ytdTaxDeducted: 31200,
      ruleVersion: 'IT-2025-26',
    });
  });

  it('falls back to the annual taxAlreadyDeducted for YTD when no PayrollTds entry exists yet for the requested run', async () => {
    findMany.mockResolvedValue([
      {
        employee: {
          id: 'emp-1',
          employeeCode: 'E001',
          firstName: 'Asha',
          lastName: 'Rao',
          displayName: null,
        },
        financialYear: '2025-2026',
        regime: 'OLD',
        taxableIncome: decimal(500000),
        taxBeforeRebate: decimal(0),
        rebate: decimal(0),
        surcharge: decimal(0),
        cess: decimal(0),
        totalTax: decimal(0),
        taxAlreadyDeducted: decimal(0),
        remainingTax: decimal(0),
        ruleVersion: null,
        payrollTdsEntries: [],
      },
    ]);
    count.mockResolvedValue(1);

    const result = await generateTdsReport(prisma, {}, null);

    expect(result.items[0].currentPayrollTds).toBe(0);
    expect(result.items[0].ytdTaxDeducted).toBe(0);
  });

  it('scopes self-service callers to their own employeeId regardless of the requested filter', async () => {
    findMany.mockResolvedValue([]);
    count.mockResolvedValue(0);

    await generateTdsReport(prisma, { employeeId: 'someone-else' }, 'emp-self');

    expect(findMany.mock.calls[0][0].where.employeeId).toBe('emp-self');
  });
});
