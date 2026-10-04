import { BadRequestException, ConflictException } from '@nestjs/common';
import { Prisma } from '../../../generated/prisma/client';
import { PAYMENT_TRANSITIONS, PaymentsService } from './payments.service';

const d = (value: number) => new Prisma.Decimal(value);

describe('PaymentsService', () => {
  const invoiceFindMany = jest.fn();
  const allocationFindMany = jest.fn();
  const db = {
    invoice: { findMany: invoiceFindMany },
    paymentAllocation: { findMany: allocationFindMany },
  } as any;

  const service = new PaymentsService({} as any, {} as any);

  const invoice = (overrides: Record<string, unknown> = {}) => ({
    id: 'inv-1',
    invoiceNo: 'INV-2026-0001',
    clientId: 'client-1',
    status: 'SENT',
    grandTotal: d(1000),
    amountPaid: d(0),
    ...overrides,
  });

  beforeEach(() => {
    jest.clearAllMocks();
    allocationFindMany.mockResolvedValue([]);
  });

  describe('validateAllocations', () => {
    const validate = (
      allocations: { invoiceId: string; amount: number }[],
      amount = 1000,
      excludePaymentId?: string,
    ) =>
      service.validateAllocations(db, {
        clientId: 'client-1',
        amount: d(amount),
        allocations: allocations.map((a) => ({ ...a, amount: d(a.amount) })),
        excludePaymentId,
      });

    it('accepts an allocation within the balance', async () => {
      invoiceFindMany.mockResolvedValue([invoice({ amountPaid: d(400) })]);
      await expect(
        validate([{ invoiceId: 'inv-1', amount: 600 }]),
      ).resolves.toBeUndefined();
    });

    it('rejects allocating more than the balance due', async () => {
      invoiceFindMany.mockResolvedValue([invoice({ amountPaid: d(400) })]);
      await expect(
        validate([{ invoiceId: 'inv-1', amount: 600.01 }]),
      ).rejects.toThrow(/only 600 due/);
    });

    it('rejects allocations that exceed the payment', async () => {
      await expect(
        validate([{ invoiceId: 'inv-1', amount: 600 }], 500),
      ).rejects.toThrow(BadRequestException);
      expect(invoiceFindMany).not.toHaveBeenCalled();
    });

    it('rejects the same invoice twice', async () => {
      await expect(
        validate([
          { invoiceId: 'inv-1', amount: 1 },
          { invoiceId: 'inv-1', amount: 1 },
        ]),
      ).rejects.toThrow(/only once/);
    });

    it('rejects an invoice of another client', async () => {
      invoiceFindMany.mockResolvedValue([invoice({ clientId: 'client-2' })]);
      await expect(
        validate([{ invoiceId: 'inv-1', amount: 1 }]),
      ).rejects.toThrow(/different client/);
    });

    it('rejects draft and cancelled invoices', async () => {
      for (const status of ['DRAFT', 'CANCELLED']) {
        invoiceFindMany.mockResolvedValue([invoice({ status })]);
        await expect(
          validate([{ invoiceId: 'inv-1', amount: 1 }]),
        ).rejects.toThrow(/cannot take payments/);
      }
    });

    it('adds back the completed share of the payment being edited', async () => {
      // Fully paid, 300 of it by the payment being edited.
      invoiceFindMany.mockResolvedValue([
        invoice({ status: 'PAID', amountPaid: d(1000) }),
      ]);
      allocationFindMany.mockResolvedValue([
        { invoiceId: 'inv-1', amountApplied: d(300) },
      ]);
      await expect(
        validate([{ invoiceId: 'inv-1', amount: 300 }], 300, 'pay-1'),
      ).resolves.toBeUndefined();
      await expect(
        validate([{ invoiceId: 'inv-1', amount: 301 }], 301, 'pay-1'),
      ).rejects.toThrow(/only 300 due/);
    });
  });

  it('only allows forward status transitions', () => {
    expect(PAYMENT_TRANSITIONS.PENDING).toEqual(['COMPLETED', 'FAILED']);
    expect(PAYMENT_TRANSITIONS.COMPLETED).toEqual(['REVERSED']);
    expect(PAYMENT_TRANSITIONS.FAILED).toEqual([]);
    expect(PAYMENT_TRANSITIONS.REVERSED).toEqual([]);
  });

  it('refuses to delete a completed payment', async () => {
    const tx = {
      payment: {
        findUnique: jest
          .fn()
          .mockResolvedValue({ id: 'pay-1', paymentNo: 'PAY-2026-0001' }),
        findUniqueOrThrow: jest.fn().mockResolvedValue({
          id: 'pay-1',
          status: 'COMPLETED',
          allocations: [],
        }),
        delete: jest.fn(),
      },
    };
    const prisma = {
      $transaction: (fn: (t: unknown) => unknown) => fn(tx),
    } as any;
    await expect(
      new PaymentsService(prisma, {} as any).remove('PAY-2026-0001'),
    ).rejects.toThrow(ConflictException);
    expect(tx.payment.delete).not.toHaveBeenCalled();
  });
});
