import { Prisma } from '../../../generated/prisma/client';
import { generateProfessionalTaxReport } from './professional-tax.report';

function decimal(value: number) {
  return new Prisma.Decimal(value);
}

describe('generateProfessionalTaxReport', () => {
  const findMany = jest.fn();
  const count = jest.fn();
  const transaction = jest.fn((ops: Promise<unknown>[]) => Promise.all(ops));
  const prisma = {
    payrollItem: { findMany, count },
    $transaction: transaction,
  } as any;

  beforeEach(() => jest.clearAllMocks());

  it("reads state from the employee's personal info and the amount from the already-calculated contribution, without hardcoding any state slab", async () => {
    findMany.mockResolvedValue([
      {
        employee: {
          id: 'emp-1',
          employeeCode: 'E001',
          firstName: 'Asha',
          lastName: 'Rao',
          displayName: null,
          personalInfo: { state: 'Karnataka' },
        },
        payrollRun: { id: 'run-1', payrollMonth: 3, payrollYear: 2026 },
        statutoryContributions: [
          {
            side: 'EMPLOYEE',
            subType: null,
            wageBase: decimal(50000),
            rate: decimal(0),
            amount: decimal(200),
            ruleVersion: 'PT-KA-2026',
            calculationDescription: 'Karnataka slab >= 25000',
          },
        ],
      },
    ]);
    count.mockResolvedValue(1);

    const result = await generateProfessionalTaxReport(prisma, {}, null);

    expect(result.items[0]).toMatchObject({
      state: 'Karnataka',
      wageBasis: 50000,
      professionalTax: 200,
      applicableRule: 'Karnataka slab >= 25000',
      ruleVersion: 'PT-KA-2026',
    });
  });

  it('leaves state/rule null when the employee has no personal info or contribution row on record', async () => {
    findMany.mockResolvedValue([
      {
        employee: {
          id: 'emp-1',
          employeeCode: 'E001',
          firstName: 'Asha',
          lastName: 'Rao',
          displayName: null,
          personalInfo: null,
        },
        payrollRun: { id: 'run-1', payrollMonth: 3, payrollYear: 2026 },
        statutoryContributions: [],
      },
    ]);
    count.mockResolvedValue(1);

    const result = await generateProfessionalTaxReport(prisma, {}, null);

    expect(result.items[0].state).toBeNull();
    expect(result.items[0].professionalTax).toBe(0);
  });
});
