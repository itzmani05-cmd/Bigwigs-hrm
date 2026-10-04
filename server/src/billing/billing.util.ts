import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { Prisma, type InvoiceStatus } from '../../generated/prisma/client';
import { getCompanyTimeZone, toDateKey } from '../common/timezone.util';

/** Either the root client or an interactive-transaction client. */
export type BillingDb = Prisma.TransactionClient;

const Decimal = Prisma.Decimal;
type Decimal = Prisma.Decimal;

export type DecimalValue = Prisma.Decimal | number | string;

// ---------------------------------------------------------------------------
// Money
//
// All money math runs on Prisma.Decimal and is rounded half-up to paise, so
// totals never drift by floating-point error. Values become plain numbers
// only when a response is built (see `money`).
// ---------------------------------------------------------------------------

export const ZERO = new Decimal(0);

export const dec = (value: DecimalValue | null | undefined) =>
  new Decimal(value ?? 0);

export const round2 = (value: Decimal) =>
  value.toDecimalPlaces(2, Decimal.ROUND_HALF_UP);

/** Decimal → number for JSON responses. */
export const money = (value: DecimalValue | null | undefined) =>
  round2(dec(value)).toNumber();

export interface LineInput {
  quantity: number;
  unitRate: number;
  discount?: number;
  taxRate?: number;
}

export interface LineAmounts {
  quantity: Decimal;
  unitRate: Decimal;
  discount: Decimal;
  taxRate: Decimal;
  gross: Decimal;
  lineSubtotal: Decimal;
  lineTax: Decimal;
  lineTotal: Decimal;
}

/**
 * gross = quantity × unitRate; the line discount comes off before tax (a
 * pre-supply discount lowers the GST taxable value), then tax is charged on
 * what remains.
 */
export function computeLine(line: LineInput): LineAmounts {
  const quantity = dec(line.quantity);
  const unitRate = dec(line.unitRate);
  const discount = round2(dec(line.discount));
  const taxRate = dec(line.taxRate);

  const gross = round2(quantity.mul(unitRate));
  if (discount.gt(gross)) {
    throw new BadRequestException(
      'A line discount cannot be more than quantity × unit rate',
    );
  }
  const lineSubtotal = gross.sub(discount);
  const lineTax = round2(lineSubtotal.mul(taxRate).div(100));

  return {
    quantity,
    unitRate,
    discount,
    taxRate,
    gross,
    lineSubtotal,
    lineTax,
    lineTotal: lineSubtotal.add(lineTax),
  };
}

export interface InvoiceTotals {
  subtotal: Decimal;
  discountTotal: Decimal;
  taxTotal: Decimal;
  grandTotal: Decimal;
}

/** subtotal is the gross (pre-discount) amount, matching the billing summary. */
export function computeTotals(lines: LineAmounts[]): InvoiceTotals {
  const sum = (pick: (line: LineAmounts) => Decimal) =>
    lines.reduce((acc, line) => acc.add(pick(line)), ZERO);

  const subtotal = sum((line) => line.gross);
  const discountTotal = sum((line) => line.discount);
  const taxTotal = sum((line) => line.lineTax);
  return {
    subtotal,
    discountTotal,
    taxTotal,
    grandTotal: subtotal.sub(discountTotal).add(taxTotal),
  };
}

// ---------------------------------------------------------------------------
// Dates
//
// Invoice and payment dates are calendar dates (@db.Date, stored as UTC
// midnight). "Today" is the date in the company timezone.
// ---------------------------------------------------------------------------

export const todayKey = (now = new Date()) =>
  toDateKey(now, getCompanyTimeZone());

export const dateKey = (date: Date) => date.toISOString().slice(0, 10);

/** Accepts YYYY-MM-DD (or a full ISO string) and returns that date at UTC midnight. */
export const toDbDate = (value: string) => {
  const key = value.slice(0, 10);
  const date = new Date(`${key}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime()) || dateKey(date) !== key) {
    throw new BadRequestException(`Invalid date: ${value}`);
  }
  return date;
};

export const addDays = (date: Date, days: number) =>
  new Date(date.getTime() + days * 86_400_000);

export const daysBetween = (from: Date, to: Date) =>
  Math.round((to.getTime() - from.getTime()) / 86_400_000);

// ---------------------------------------------------------------------------
// Invoice status
// ---------------------------------------------------------------------------

/** Statuses whose balance counts as receivable. */
export const OPEN_INVOICE_STATUSES: InvoiceStatus[] = [
  'SENT',
  'PARTIALLY_PAID',
  'OVERDUE',
];

/** Statuses that count as billed revenue (everything issued and not voided). */
export const BILLED_INVOICE_STATUSES: InvoiceStatus[] = [
  ...OPEN_INVOICE_STATUSES,
  'PAID',
];

/**
 * DRAFT and CANCELLED are set explicitly; every other status follows from the
 * money and the due date, so it is always recomputed rather than trusted.
 */
export function deriveInvoiceStatus(
  invoice: {
    status: InvoiceStatus;
    grandTotal: DecimalValue;
    amountPaid: DecimalValue;
    dueDate: Date;
  },
  today: string = todayKey(),
): InvoiceStatus {
  if (invoice.status === 'DRAFT' || invoice.status === 'CANCELLED') {
    return invoice.status;
  }
  const paid = dec(invoice.amountPaid);
  if (paid.gte(dec(invoice.grandTotal))) return 'PAID';
  if (dateKey(invoice.dueDate) < today) return 'OVERDUE';
  if (paid.gt(0)) return 'PARTIALLY_PAID';
  return 'SENT';
}

// ---------------------------------------------------------------------------
// Document numbers
// ---------------------------------------------------------------------------

/**
 * Next number in a per-year series, e.g. INV-2026-0016. The upsert takes a
 * row lock on the counter, so concurrent creates inside transactions are
 * serialized and never hand out the same number.
 */
export async function nextDocumentNo(
  db: BillingDb,
  prefix: 'INV' | 'PAY',
  documentDate: Date,
) {
  const key = `${prefix}-${documentDate.getUTCFullYear()}`;
  const sequence = await db.billingSequence.upsert({
    where: { key },
    create: { key, lastValue: 1 },
    update: { lastValue: { increment: 1 } },
  });
  return `${key}-${String(sequence.lastValue).padStart(4, '0')}`;
}

// ---------------------------------------------------------------------------
// Lookups
// ---------------------------------------------------------------------------

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Routes accept either the record id or its human number (INV-2026-0001). */
export const isUuid = (value: string) => UUID_PATTERN.test(value);

export const notFound = (label: string) =>
  new NotFoundException(`${label} not found`);

export const rethrowIfDuplicate = (error: unknown, message: string): never => {
  if (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === 'P2002'
  ) {
    throw new ConflictException(message);
  }
  throw error;
};

/** Takes row locks on the given invoices for the rest of the transaction. */
export async function lockInvoices(db: BillingDb, invoiceIds: string[]) {
  if (invoiceIds.length === 0) return;
  await db.$queryRaw`SELECT id FROM invoices WHERE id IN (${Prisma.join(
    invoiceIds.map((id) => Prisma.sql`${id}::uuid`),
  )}) FOR UPDATE`;
}

export const pctChange = (current: number, previous: number) => {
  if (previous === 0) return current === 0 ? 0 : 100;
  return Math.round(((current - previous) / previous) * 1000) / 10;
};
