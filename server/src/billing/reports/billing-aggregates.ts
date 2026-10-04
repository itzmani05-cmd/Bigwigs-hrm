import { BadRequestException } from '@nestjs/common';
import type { InvoiceStatus, Prisma } from '../../../generated/prisma/client';
import {
  addDays,
  dateKey,
  dec,
  type DecimalValue,
  money,
  toDbDate,
  ZERO,
} from '../billing.util';

// Pure aggregation helpers behind the billing reports. They take rows the
// service already fetched, so they are unit-tested without a database.

export type GroupBy = 'day' | 'week' | 'month' | 'quarter';

export interface DateRange {
  from: string; // YYYY-MM-DD, inclusive
  to: string; // YYYY-MM-DD, inclusive
}

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];
const MAX_BUCKETS = 400;
const MAX_RANGE_DAYS = 3660; // ~10 years

const lastDayOfMonth = (year: number, monthIndex: number) =>
  new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();

export const monthRange = (key: string): DateRange => {
  const [year, month] = key.split('-').map(Number);
  const mm = String(month).padStart(2, '0');
  return {
    from: `${year}-${mm}-01`,
    to: `${year}-${mm}-${String(lastDayOfMonth(year, month - 1)).padStart(2, '0')}`,
  };
};

export const yearRange = (key: string): DateRange => {
  const year = key.slice(0, 4);
  return { from: `${year}-01-01`, to: `${year}-12-31` };
};

export function resolveRange(
  from: string | undefined,
  to: string | undefined,
  today: string,
): DateRange {
  const range =
    from || to
      ? { from: (from ?? to!).slice(0, 10), to: (to ?? today).slice(0, 10) }
      : monthRange(today);
  toDbDate(range.from);
  toDbDate(range.to);
  if (range.from > range.to) {
    throw new BadRequestException('from must be on or before to');
  }
  if (
    toDbDate(range.to).getTime() - toDbDate(range.from).getTime() >
    MAX_RANGE_DAYS * 86_400_000
  ) {
    throw new BadRequestException(
      `A report range can span at most ${MAX_RANGE_DAYS} days`,
    );
  }
  return range;
}

/**
 * The comparison period: the previous calendar month when the range is
 * exactly one month, otherwise the same number of days just before `from`.
 */
export function previousRange(range: DateRange): DateRange {
  const month = monthRange(range.from);
  if (month.from === range.from && month.to === range.to) {
    const start = toDbDate(range.from);
    return monthRange(dateKey(addDays(start, -1)));
  }
  const start = toDbDate(range.from);
  const days =
    Math.round((toDbDate(range.to).getTime() - start.getTime()) / 86_400_000) +
    1;
  return {
    from: dateKey(addDays(start, -days)),
    to: dateKey(addDays(start, -1)),
  };
}

export const inRange = (key: string, range: DateRange) =>
  key >= range.from && key <= range.to;

// ---------------------------------------------------------------------------
// Time buckets
// ---------------------------------------------------------------------------

export function bucketKey(key: string, groupBy: GroupBy): string {
  const date = toDbDate(key);
  switch (groupBy) {
    case 'day':
      return key;
    case 'week': {
      // ISO weeks start on Monday.
      const offset = (date.getUTCDay() + 6) % 7;
      return dateKey(addDays(date, -offset));
    }
    case 'month':
      return key.slice(0, 7);
    case 'quarter':
      return `${key.slice(0, 4)}-Q${Math.floor(date.getUTCMonth() / 3) + 1}`;
  }
}

function bucketLabel(bucket: string, groupBy: GroupBy, multiYear: boolean) {
  if (groupBy === 'quarter') {
    const [year, quarter] = bucket.split('-');
    return `${quarter} ${year}`;
  }
  const [year, month, day] = bucket.split('-');
  const monthName = MONTHS[Number(month) - 1];
  if (groupBy === 'month')
    return multiYear ? `${monthName} ${year}` : monthName;
  return `${day} ${monthName}`;
}

/** Every bucket the range touches, in order, so empty periods still show. */
export function enumerateBuckets(range: DateRange, groupBy: GroupBy) {
  const start = toDbDate(range.from);
  const end = toDbDate(range.to);
  if (end.getTime() - start.getTime() > MAX_RANGE_DAYS * 86_400_000) {
    throw new BadRequestException(
      `A report range can span at most ${MAX_RANGE_DAYS} days`,
    );
  }

  const keys: string[] = [];
  for (let cursor = start; cursor <= end; cursor = addDays(cursor, 1)) {
    const key = bucketKey(dateKey(cursor), groupBy);
    if (keys[keys.length - 1] !== key) keys.push(key);
    if (keys.length > MAX_BUCKETS) {
      throw new BadRequestException(
        `That range has more than ${MAX_BUCKETS} ${groupBy} periods; pick a coarser groupBy`,
      );
    }
  }
  const multiYear = range.from.slice(0, 4) !== range.to.slice(0, 4);
  return keys.map((key) => ({
    key,
    label: bucketLabel(key, groupBy, multiYear),
  }));
}

export interface TrendInvoice {
  invoiceDate: Date;
  grandTotal: DecimalValue;
}

export interface TrendPayment {
  paymentDate: Date;
  amount: DecimalValue;
}

export function revenueTrend(
  range: DateRange,
  groupBy: GroupBy,
  invoices: TrendInvoice[],
  payments: TrendPayment[],
) {
  const buckets = enumerateBuckets(range, groupBy);
  const invoiced = new Map<string, Prisma.Decimal>();
  const paid = new Map<string, Prisma.Decimal>();

  for (const invoice of invoices) {
    const key = dateKey(invoice.invoiceDate);
    if (!inRange(key, range)) continue;
    const bucket = bucketKey(key, groupBy);
    invoiced.set(
      bucket,
      (invoiced.get(bucket) ?? ZERO).add(dec(invoice.grandTotal)),
    );
  }
  for (const payment of payments) {
    const key = dateKey(payment.paymentDate);
    if (!inRange(key, range)) continue;
    const bucket = bucketKey(key, groupBy);
    paid.set(bucket, (paid.get(bucket) ?? ZERO).add(dec(payment.amount)));
  }

  return buckets.map(({ key, label }) => ({
    period: key,
    label,
    invoiced: money(invoiced.get(key)),
    paid: money(paid.get(key)),
  }));
}

// ---------------------------------------------------------------------------
// Breakdowns
// ---------------------------------------------------------------------------

export function statusBreakdown(
  invoices: { status: InvoiceStatus; grandTotal: DecimalValue }[],
) {
  const order: InvoiceStatus[] = [
    'PAID',
    'PARTIALLY_PAID',
    'SENT',
    'OVERDUE',
    'DRAFT',
    'CANCELLED',
  ];
  const total = invoices.length;
  return {
    total,
    items: order.map((status) => {
      const matching = invoices.filter((invoice) => invoice.status === status);
      return {
        status,
        count: matching.length,
        amount: money(
          matching.reduce((sum, i) => sum.add(dec(i.grandTotal)), ZERO),
        ),
        pct:
          total === 0 ? 0 : Math.round((matching.length / total) * 1000) / 10,
      };
    }),
  };
}

export interface RevenueRow {
  id: string;
  name: string;
  invoiceCount: number;
  totalInvoiced: number;
  totalPaid: number;
  outstanding: number;
}

interface Accumulator {
  id: string;
  name: string;
  invoices: Set<string>;
  invoiced: Prisma.Decimal;
  paid: Prisma.Decimal;
}

const finish = (rows: Iterable<Accumulator>, limit?: number): RevenueRow[] =>
  [...rows]
    .map((row) => ({
      id: row.id,
      name: row.name,
      invoiceCount: row.invoices.size,
      totalInvoiced: money(row.invoiced),
      totalPaid: money(row.paid),
      outstanding: money(row.invoiced.sub(row.paid)),
    }))
    .sort(
      (a, b) =>
        b.totalInvoiced - a.totalInvoiced || a.name.localeCompare(b.name),
    )
    .slice(0, limit);

export interface RevenueInvoice {
  id: string;
  grandTotal: DecimalValue;
  amountPaid: DecimalValue;
  client: { id: string; name: string };
  items: {
    lineTotal: DecimalValue;
    project: { id: string; name: string } | null;
  }[];
}

export function revenueByClient(invoices: RevenueInvoice[], limit?: number) {
  const rows = new Map<string, Accumulator>();
  for (const invoice of invoices) {
    const row = rows.get(invoice.client.id) ?? {
      ...invoice.client,
      invoices: new Set<string>(),
      invoiced: ZERO,
      paid: ZERO,
    };
    row.invoices.add(invoice.id);
    row.invoiced = row.invoiced.add(dec(invoice.grandTotal));
    row.paid = row.paid.add(dec(invoice.amountPaid));
    rows.set(invoice.client.id, row);
  }
  return finish(rows.values(), limit);
}

/**
 * Projects are billed per line, so a project's revenue is the sum of its
 * lines and its paid share is the invoice's paid amount pro-rated by the
 * line's share of the invoice total. Lines without a project are skipped.
 */
export function revenueByProject(
  invoices: RevenueInvoice[],
  limit?: number,
  onlyProjectId?: string,
) {
  const rows = new Map<string, Accumulator>();
  for (const invoice of invoices) {
    const total = dec(invoice.grandTotal);
    for (const item of invoice.items) {
      if (!item.project) continue;
      if (onlyProjectId && item.project.id !== onlyProjectId) continue;
      const lineTotal = dec(item.lineTotal);
      const paidShare = total.isZero()
        ? ZERO
        : dec(invoice.amountPaid).mul(lineTotal).div(total);
      const row = rows.get(item.project.id) ?? {
        ...item.project,
        invoices: new Set<string>(),
        invoiced: ZERO,
        paid: ZERO,
      };
      row.invoices.add(invoice.id);
      row.invoiced = row.invoiced.add(lineTotal);
      row.paid = row.paid.add(paidShare);
      rows.set(item.project.id, row);
    }
  }
  return finish(rows.values(), limit);
}

// ---------------------------------------------------------------------------
// Aging
// ---------------------------------------------------------------------------

export const AGING_BUCKETS = [
  { key: 'current', label: 'Not yet due', min: -Infinity, max: 0 },
  { key: '1_30', label: '1-30 days', min: 1, max: 30 },
  { key: '31_60', label: '31-60 days', min: 31, max: 60 },
  { key: '61_90', label: '61-90 days', min: 61, max: 90 },
  { key: '90_plus', label: '90+ days', min: 91, max: Infinity },
] as const;

export type AgingKey = (typeof AGING_BUCKETS)[number]['key'];

export interface AgingInvoice {
  id: string;
  dueDate: Date;
  grandTotal: DecimalValue;
  amountPaid: DecimalValue;
  client: { id: string; name: string };
}

export function agingKey(daysPastDue: number): AgingKey {
  return AGING_BUCKETS.find(
    (b) => daysPastDue >= b.min && daysPastDue <= b.max,
  )!.key;
}

export function aging(invoices: AgingInvoice[], asOf: string) {
  const asOfDate = toDbDate(asOf);
  const emptyBuckets = () =>
    Object.fromEntries(AGING_BUCKETS.map((b) => [b.key, ZERO])) as Record<
      AgingKey,
      Prisma.Decimal
    >;

  const totals = emptyBuckets();
  const counts = Object.fromEntries(
    AGING_BUCKETS.map((b) => [b.key, 0]),
  ) as Record<AgingKey, number>;
  const clients = new Map<
    string,
    { id: string; name: string; buckets: Record<AgingKey, Prisma.Decimal> }
  >();

  for (const invoice of invoices) {
    const balance = dec(invoice.grandTotal).sub(dec(invoice.amountPaid));
    if (balance.lte(0)) continue;
    const days = Math.round(
      (asOfDate.getTime() - invoice.dueDate.getTime()) / 86_400_000,
    );
    const key = agingKey(days);

    totals[key] = totals[key].add(balance);
    counts[key] += 1;
    const client = clients.get(invoice.client.id) ?? {
      ...invoice.client,
      buckets: emptyBuckets(),
    };
    client.buckets[key] = client.buckets[key].add(balance);
    clients.set(invoice.client.id, client);
  }

  const toNumbers = (buckets: Record<AgingKey, Prisma.Decimal>) => {
    const values = Object.fromEntries(
      AGING_BUCKETS.map((b) => [b.key, money(buckets[b.key])]),
    ) as Record<AgingKey, number>;
    const total = money(
      Object.values(buckets).reduce((sum, v) => sum.add(v), ZERO),
    );
    return { ...values, total };
  };

  return {
    asOf,
    buckets: AGING_BUCKETS.map((b) => ({
      key: b.key,
      label: b.label,
      count: counts[b.key],
      amount: money(totals[b.key]),
    })),
    total: toNumbers(totals).total,
    clients: [...clients.values()]
      .map((client) => ({
        id: client.id,
        name: client.name,
        ...toNumbers(client.buckets),
      }))
      .sort((a, b) => b.total - a.total),
  };
}
