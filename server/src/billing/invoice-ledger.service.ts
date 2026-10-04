import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import {
  type BillingDb,
  dec,
  deriveInvoiceStatus,
  todayKey,
  toDbDate,
  ZERO,
} from './billing.util';

/**
 * Keeps each invoice's `amountPaid` and status in step with its COMPLETED
 * payment allocations and its due date. Every write that touches payments or
 * invoice totals calls `sync` inside its transaction.
 */
@Injectable()
export class InvoiceLedgerService {
  constructor(private readonly prisma: PrismaService) {}

  async sync(db: BillingDb, invoiceIds: string[], now = new Date()) {
    const ids = [...new Set(invoiceIds)];
    if (ids.length === 0) return;

    const [invoices, sums] = await Promise.all([
      db.invoice.findMany({
        where: { id: { in: ids } },
        select: {
          id: true,
          status: true,
          grandTotal: true,
          amountPaid: true,
          dueDate: true,
          paidAt: true,
        },
      }),
      db.paymentAllocation.groupBy({
        by: ['invoiceId'],
        where: { invoiceId: { in: ids }, payment: { status: 'COMPLETED' } },
        _sum: { amountApplied: true },
      }),
    ]);

    const paidByInvoice = new Map(
      sums.map((row) => [row.invoiceId, dec(row._sum.amountApplied)]),
    );
    const today = todayKey(now);

    for (const invoice of invoices) {
      const amountPaid = paidByInvoice.get(invoice.id) ?? ZERO;
      const status = deriveInvoiceStatus({ ...invoice, amountPaid }, today);
      const paidAt = status === 'PAID' ? (invoice.paidAt ?? now) : null;

      if (
        status !== invoice.status ||
        !amountPaid.eq(invoice.amountPaid) ||
        paidAt?.getTime() !== invoice.paidAt?.getTime()
      ) {
        await db.invoice.update({
          where: { id: invoice.id },
          data: { amountPaid, status, paidAt },
        });
      }
    }
  }

  /**
   * Overdue is a function of the calendar, not of any write, so issued
   * invoices that passed their due date are flipped before anything reads
   * statuses. A single indexed UPDATE; cheap enough to run per request.
   */
  refreshOverdue(now = new Date()) {
    return this.prisma.invoice.updateMany({
      where: {
        status: { in: ['SENT', 'PARTIALLY_PAID'] },
        dueDate: { lt: toDbDate(todayKey(now)) },
      },
      data: { status: 'OVERDUE' },
    });
  }
}
