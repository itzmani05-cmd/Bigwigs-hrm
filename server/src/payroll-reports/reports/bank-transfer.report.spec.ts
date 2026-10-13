import { Prisma } from '../../../generated/prisma/client';
import { encryptAccountNumber } from '../../bank-details/bank-crypto';
import {
  BANK_TRANSFER_CSV_COLUMNS,
  generateBankTransferReport,
} from './bank-transfer.report';
import { toCsv } from '../util/csv.util';

function decimal(value: number) {
  return new Prisma.Decimal(value);
}

describe('generateBankTransferReport', () => {
  const findMany = jest.fn();
  const count = jest.fn();
  const aggregate = jest.fn();
  const bankFindMany = jest.fn();
  const transaction = jest.fn((ops: Promise<unknown>[]) => Promise.all(ops));
  const prisma = {
    payrollPayment: { findMany, count, aggregate },
    employeeBankDetail: { findMany: bankFindMany },
    $transaction: transaction,
  } as any;

  beforeEach(() => {
    jest.clearAllMocks();
    bankFindMany.mockResolvedValue([]);
  });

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

  const bankDetail = {
    employeeId: 'emp-1',
    accountHolderName: 'Asha Rao',
    bankName: 'HDFC Bank',
    branchName: 'Indiranagar',
    accountNumberEnc: encryptAccountNumber('50100123456789'),
    accountLast4: '6789',
    ifsc: 'HDFC0001234',
    accountType: 'SAVINGS',
  };

  it('puts the approved account number and IFSC in the transfer file', async () => {
    findMany.mockResolvedValue([payment]);
    count.mockResolvedValue(1);
    aggregate.mockResolvedValue({ _sum: { amount: decimal(44000) } });
    bankFindMany.mockResolvedValue([bankDetail]);

    const result = await generateBankTransferReport(prisma, {});
    const row = result.items[0];

    expect(row.accountNumber).toBe('50100123456789');
    expect(row.ifsc).toBe('HDFC0001234');
    expect(row.bankDetailsStatus).toBe('OK');
    // The payment's own snapshot of the last 4 digits wins when present.
    expect(row.bankAccountLast4).toBe('4321');

    const csv = toCsv(result.items, BANK_TRANSFER_CSV_COLUMNS);
    expect(csv).toContain('Account Number');
    expect(csv).toContain('50100123456789');
    expect(csv).toContain('HDFC0001234');
  });

  it('never exposes the encrypted value, and only reads approved details', async () => {
    findMany.mockResolvedValue([payment]);
    count.mockResolvedValue(1);
    aggregate.mockResolvedValue({ _sum: { amount: decimal(44000) } });
    bankFindMany.mockResolvedValue([bankDetail]);

    const result = await generateBankTransferReport(prisma, {});

    expect(JSON.stringify(result)).not.toContain('v1:');
    expect(bankFindMany.mock.calls[0][0].where).toEqual({
      employeeId: { in: ['emp-1'] },
    });
  });

  it('flags an employee with no approved bank details so they are not paid blind', async () => {
    findMany.mockResolvedValue([{ ...payment, bankAccountLast4: null }]);
    count.mockResolvedValue(1);
    aggregate.mockResolvedValue({ _sum: { amount: decimal(44000) } });

    const result = await generateBankTransferReport(prisma, {});
    const row = result.items[0];

    expect(row.bankDetailsStatus).toBe('MISSING');
    expect(row.accountNumber).toBeNull();
    expect(toCsv(result.items, BANK_TRANSFER_CSV_COLUMNS)).toContain(
      'MISSING - do not pay',
    );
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
