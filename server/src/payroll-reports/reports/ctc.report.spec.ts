import { Prisma } from '../../../generated/prisma/client';
import { generateCtcReport } from './ctc.report';

function decimal(value: number) {
  return new Prisma.Decimal(value);
}

describe('generateCtcReport', () => {
  const findMany = jest.fn();
  const count = jest.fn();
  const transaction = jest.fn((ops: Promise<unknown>[]) => Promise.all(ops));
  const prisma = {
    payrollItem: { findMany, count },
    $transaction: transaction,
  } as any;

  beforeEach(() => jest.clearAllMocks());

  it('derives employer PF/ESI and "other" employer contributions from the finalized item\'s employer-side StatutoryContributions', async () => {
    findMany.mockResolvedValue([
      {
        employee: {
          id: 'emp-1',
          employeeCode: 'E001',
          firstName: 'Asha',
          lastName: 'Rao',
          displayName: null,
          department: { name: 'Engineering' },
          salaries: [
            { annualGross: decimal(600000), annualCtc: decimal(696000) },
          ],
        },
        monthlyGross: decimal(50000),
        monthlyCtc: decimal(58000),
        employerCost: decimal(58000),
        totalEmployerContributions: decimal(8000),
        statutoryContributions: [
          { type: 'PF', amount: decimal(1800) },
          { type: 'ESI', amount: decimal(400) },
        ],
      },
    ]);
    count.mockResolvedValue(1);

    const result = await generateCtcReport(prisma, {}, null);

    expect(result.items[0]).toMatchObject({
      monthlyGross: 50000,
      annualGross: 600000,
      monthlyCtc: 58000,
      annualCtc: 696000,
      employerPf: 1800,
      employerEsi: 400,
      otherEmployerContributions: 5800,
      totalEmployerContributions: 8000,
      totalEmployerCost: 58000,
    });
  });

  it('returns null annual figures when the employee has no active EmployeeSalary record', async () => {
    findMany.mockResolvedValue([
      {
        employee: {
          id: 'emp-1',
          employeeCode: 'E001',
          firstName: 'Asha',
          lastName: 'Rao',
          displayName: null,
          department: null,
          salaries: [],
        },
        monthlyGross: decimal(50000),
        monthlyCtc: null,
        employerCost: decimal(50000),
        totalEmployerContributions: decimal(0),
        statutoryContributions: [],
      },
    ]);
    count.mockResolvedValue(1);

    const result = await generateCtcReport(prisma, {}, null);

    expect(result.items[0].annualGross).toBeNull();
    expect(result.items[0].annualCtc).toBeNull();
    expect(result.items[0].monthlyCtc).toBeNull();
  });
});
