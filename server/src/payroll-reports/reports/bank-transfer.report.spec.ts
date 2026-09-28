import { Prisma } from '../../../generated/prisma/client';
import { generateBankTransferReport } from './bank-transfer.report';

function decimal(value: number) {
  return new Prisma.Decimal(value);
}

describe('generateBankTransferReport', () => {
  const findMany = jest.fn();
  const count = jest.fn();
  const aggregate = jest.fn();
  const transaction = jest.fn((ops: Promise<unknown>[]) => Promise.all(ops));
  const prisma = {
    payrollPayment: { findMany, count, aggregate },
    $transaction: transaction,
  } as any;

  beforeEach(() => jest.clearAllMocks());

  const payment = {
    payrollItem: {
      employee: {
        id: 'emp-1',
        employeeCode: 'E001',
        firstName: 'Asha',
        lastName: 'Rao',
        displayName: null,
      },
      payrollRun: { id: 'run-1', payrollMonth: 3, payrollYear: 2026 },
    },
    bankAccountLast4: '4321',
    amount: decimal(44000),
    method: 'BANK_TRANSFER',
    transactionRef: 'TXN-1',
    status: 'PENDING',
  };

  it('never exposes more than the last 4 digits of the bank account', async () => {
    findMany.mockResolvedValue([payment]);
    count.mockResolvedValue(1);
    aggregate.mockResolvedValue({ _sum: { amount: decimal(44000) } });

    const result = await generateBankTransferReport(prisma, {});

    expect(result.items[0].bankAccountLast4).toBe('4321');
    expect(JSON.stringify(result.items[0])).not.toMatch(/\d{6,}/);
  });

  it('defaults to PENDING/PROCESSING/PAID only, excluding FAILED and REVERSED records', async () => {
    findMany.mockResolvedValue([]);
    count.mockResolvedValue(0);
    aggregate.mockResolvedValue({ _sum: {} });

    await generateBankTransferReport(prisma, {});

    const where = findMany.mock.calls[0][0].where;
    expect(where.method).toBe('BANK_TRANSFER');
    expect(where.status).toEqual({ in: ['PENDING', 'PROCESSING', 'PAID'] });
  });

  it('honours an explicit paymentStatus filter over the default set', async () => {
    findMany.mockResolvedValue([]);
    count.mockResolvedValue(0);
    aggregate.mockResolvedValue({ _sum: {} });

    await generateBankTransferReport(prisma, { paymentStatus: 'PAID' } as any);

    expect(findMany.mock.calls[0][0].where.status).toBe('PAID');
  });

  it('never marks a payment as paid — this report only reads existing PayrollPayment rows', async () => {
    findMany.mockResolvedValue([payment]);
    count.mockResolvedValue(1);
    aggregate.mockResolvedValue({ _sum: { amount: decimal(44000) } });

    await generateBankTransferReport(prisma, {});

    expect(prisma.payrollPayment.findMany).toHaveBeenCalled();
    expect(prisma.payrollPayment).not.toHaveProperty('update');
  });
});
