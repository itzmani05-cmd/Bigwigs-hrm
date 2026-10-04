import { Prisma } from '../../generated/prisma/client';
import { toDbDate } from './billing.util';
import { InvoiceLedgerService } from './invoice-ledger.service';

const d = (value: number) => new Prisma.Decimal(value);

describe('InvoiceLedgerService.sync', () => {
  const findMany = jest.fn();
  const groupBy = jest.fn();
  const update = jest.fn();
  const db = {
    invoice: { findMany, update },
    paymentAllocation: { groupBy },
  } as any;
  const ledger = new InvoiceLedgerService({} as any);
  const now = new Date('2026-10-03T06:00:00.000Z');

  beforeEach(() => jest.clearAllMocks());

  const invoice = (overrides: Record<string, unknown> = {}) => ({
    id: 'inv-1',
    status: 'SENT',
    grandTotal: d(1000),
    amountPaid: d(0),
    dueDate: toDbDate('2026-10-20'),
    paidAt: null,
    ...overrides,
  });

  it('marks an invoice PAID and stamps paidAt once completed payments cover it', async () => {
    findMany.mockResolvedValue([invoice()]);
    groupBy.mockResolvedValue([
      { invoiceId: 'inv-1', _sum: { amountApplied: d(1000) } },
    ]);
    await ledger.sync(db, ['inv-1'], now);
    expect(update).toHaveBeenCalledWith({
      where: { id: 'inv-1' },
      data: { amountPaid: d(1000), status: 'PAID', paidAt: now },
    });
  });

  it('reopens a paid invoice and clears paidAt when its payment is reversed', async () => {
    findMany.mockResolvedValue([
      invoice({ status: 'PAID', amountPaid: d(1000), paidAt: now }),
    ]);
    groupBy.mockResolvedValue([]);
    await ledger.sync(db, ['inv-1'], now);
    expect(update).toHaveBeenCalledWith({
      where: { id: 'inv-1' },
      data: { amountPaid: d(0), status: 'SENT', paidAt: null },
    });
  });

  it('writes nothing when the invoice is already consistent', async () => {
    findMany.mockResolvedValue([
      invoice({ status: 'PARTIALLY_PAID', amountPaid: d(250) }),
    ]);
    groupBy.mockResolvedValue([
      { invoiceId: 'inv-1', _sum: { amountApplied: d(250) } },
    ]);
    await ledger.sync(db, ['inv-1'], now);
    expect(update).not.toHaveBeenCalled();
  });

  it('skips the queries for an empty id list', async () => {
    await ledger.sync(db, [], now);
    expect(findMany).not.toHaveBeenCalled();
  });
});
