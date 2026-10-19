import type { Prisma } from '../../../generated/prisma/client';
import {
  dateKey,
  daysBetween,
  dec,
  money,
  todayKey,
  toDbDate,
} from '../billing.util';

export const LIST_INCLUDE = {
  client: { select: { id: true, name: true } },
  items: {
    orderBy: { displayOrder: 'asc' },
    select: { project: { select: { id: true, name: true } } },
  },
} as const satisfies Prisma.InvoiceInclude;

export const DETAIL_INCLUDE = {
  client: {
    include: { industry: { select: { id: true, name: true, label: true } } },
  },
  items: {
    orderBy: { displayOrder: 'asc' },
    include: {
      project: { select: { id: true, name: true, projectCode: true } },
    },
  },
  allocations: {
    orderBy: { createdAt: 'asc' },
    include: {
      payment: {
        select: {
          id: true,
          paymentNo: true,
          paymentDate: true,
          amount: true,
          method: true,
          referenceNo: true,
          status: true,
          createdAt: true,
          updatedAt: true,
        },
      },
    },
  },
  createdByUser: { select: { id: true, email: true } },
} as const satisfies Prisma.InvoiceInclude;

export type ListRow = Prisma.InvoiceGetPayload<{
  include: typeof LIST_INCLUDE;
}>;
export type DetailRow = Prisma.InvoiceGetPayload<{
  include: typeof DETAIL_INCLUDE;
}>;

const uniqueProjects = (
  items: { project: { id: string; name: string } | null }[],
) => {
  const seen = new Map<string, { id: string; name: string }>();
  for (const item of items) {
    if (item.project) seen.set(item.project.id, item.project);
  }
  return [...seen.values()];
};

export interface TimelineEvent {
  type:
    'CREATED' | 'SENT' | 'PAYMENT' | 'PAYMENT_REVERSED' | 'PAID' | 'CANCELLED';
  label: string;
  timestamp: Date;
  amount?: number;
  reference?: string;
  tone: 'success' | 'info' | 'danger';
}

export function toListItem(row: ListRow, today: string) {
  const balanceDue = dec(row.grandTotal).sub(row.amountPaid);
  const overdueDays =
    row.status === 'OVERDUE' ? daysBetween(row.dueDate, toDbDate(today)) : 0;
  return {
    id: row.id,
    invoiceNo: row.invoiceNo,
    client: row.client,
    projects: uniqueProjects(row.items),
    invoiceDate: dateKey(row.invoiceDate),
    dueDate: dateKey(row.dueDate),
    status: row.status,
    subtotal: money(row.subtotal),
    discountTotal: money(row.discountTotal),
    taxTotal: money(row.taxTotal),
    grandTotal: money(row.grandTotal),
    amountPaid: money(row.amountPaid),
    balanceDue: money(balanceDue),
    daysOverdue: overdueDays,
    sentAt: row.sentAt,
    paidAt: row.paidAt,
    createdAt: row.createdAt,
  };
}

export function toDetail(row: DetailRow) {
  const today = todayKey();
  const { client } = row;
  const taxRates = [
    ...new Set(row.items.map((item) => dec(item.taxRate).toNumber())),
  ];

  return {
    ...toListItem(row, today),
    notes: row.notes,
    terms: row.terms,
    cancelledAt: row.cancelledAt,
    cancellationReason: row.cancellationReason,
    updatedAt: row.updatedAt,
    createdBy: row.createdByUser,
    // A single rate is the common case (e.g. "GST (18%)" in the summary).
    taxRate: taxRates.length === 1 ? taxRates[0] : null,
    client: {
      id: client.id,
      name: client.name,
      contactPerson: client.contactPerson,
      email: client.email,
      phone: client.phone,
      gstin: client.gstin,
      industry: client.industry,
      billingAddressLines: [
        client.billingAddressLine1,
        client.billingAddressLine2,
        [client.billingCity, client.billingPostalCode]
          .filter(Boolean)
          .join(' - '),
        [client.billingState, client.billingCountry].filter(Boolean).join(', '),
      ].filter((line): line is string => Boolean(line)),
    },
    items: row.items.map((item) => ({
      id: item.id,
      description: item.description,
      project: item.project,
      quantity: dec(item.quantity).toNumber(),
      unitRate: money(item.unitRate),
      discount: money(item.discount),
      taxRate: dec(item.taxRate).toNumber(),
      lineSubtotal: money(item.lineSubtotal),
      lineTax: money(item.lineTax),
      lineTotal: money(item.lineTotal),
    })),
    payments: row.allocations.map((allocation) => ({
      paymentId: allocation.payment.id,
      paymentNo: allocation.payment.paymentNo,
      paymentDate: dateKey(allocation.payment.paymentDate),
      method: allocation.payment.method,
      referenceNo: allocation.payment.referenceNo,
      status: allocation.payment.status,
      paymentAmount: money(allocation.payment.amount),
      amountApplied: money(allocation.amountApplied),
    })),
    timeline: timeline(row),
  };
}

/** Newest first, built from the invoice's own timestamps and its payments. */
function timeline(row: DetailRow): TimelineEvent[] {
  const events: TimelineEvent[] = [
    {
      type: 'CREATED',
      label: 'Invoice created',
      timestamp: row.createdAt,
      tone: 'info',
    },
  ];
  if (row.sentAt) {
    events.push({
      type: 'SENT',
      label: 'Invoice sent to client',
      timestamp: row.sentAt,
      tone: 'info',
    });
  }
  for (const allocation of row.allocations) {
    const { payment } = allocation;
    if (payment.status === 'COMPLETED' || payment.status === 'REVERSED') {
      events.push({
        type: 'PAYMENT',
        label: 'Payment recorded',
        timestamp: payment.createdAt,
        amount: money(allocation.amountApplied),
        reference: payment.paymentNo,
        tone: 'success',
      });
    }
    if (payment.status === 'REVERSED') {
      events.push({
        type: 'PAYMENT_REVERSED',
        label: 'Payment reversed',
        timestamp: payment.updatedAt,
        amount: money(allocation.amountApplied),
        reference: payment.paymentNo,
        tone: 'danger',
      });
    }
  }
  if (row.paidAt) {
    events.push({
      type: 'PAID',
      label: 'Invoice marked as Paid',
      timestamp: row.paidAt,
      tone: 'success',
    });
  }
  if (row.cancelledAt) {
    events.push({
      type: 'CANCELLED',
      label: 'Invoice cancelled',
      timestamp: row.cancelledAt,
      tone: 'danger',
    });
  }
  return events.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
}
