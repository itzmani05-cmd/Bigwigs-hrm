import { Injectable } from '@nestjs/common';
import type { Prisma } from '../../../generated/prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { toCsv } from '../../payroll-reports/util/csv.util';
import {
  addDays,
  BILLED_INVOICE_STATUSES,
  dateKey,
  daysBetween,
  dec,
  type DecimalValue,
  money,
  OPEN_INVOICE_STATUSES,
  pctChange,
  todayKey,
  toDbDate,
  ZERO,
} from '../billing.util';
import { InvoiceLedgerService } from '../invoice-ledger.service';
import { InvoicesService } from '../invoices/invoices.service';
import { PaymentsService } from '../payments/payments.service';
import {
  aging,
  type DateRange,
  monthRange,
  previousRange,
  resolveRange,
  revenueByClient,
  revenueByProject,
  revenueTrend,
  statusBreakdown,
  yearRange,
} from './billing-aggregates';
import type {
  ExportBillingReportDto,
  QueryBillingReportDto,
  QueryUpcomingDuesDto,
} from './dto/query-billing-report.dto';

const REPORT_INVOICE_SELECT = {
  id: true,
  status: true,
  invoiceDate: true,
  dueDate: true,
  grandTotal: true,
  amountPaid: true,
  client: { select: { id: true, name: true } },
  items: {
    select: {
      lineTotal: true,
      project: { select: { id: true, name: true } },
    },
  },
} as const satisfies Prisma.InvoiceSelect;

const between = (range: DateRange) => ({
  gte: toDbDate(range.from),
  lte: toDbDate(range.to),
});

const sumOf = <T>(rows: T[], pick: (row: T) => DecimalValue) =>
  rows.reduce((acc, row) => acc.add(dec(pick(row))), ZERO);

const metric = (current: number, previous: number) => ({
  value: current,
  previous,
  changePct: pctChange(current, previous),
});

@Injectable()
export class BillingReportsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly ledger: InvoiceLedgerService,
    private readonly invoices: InvoicesService,
    private readonly payments: PaymentsService,
  ) {}

  /** Headline numbers for a period, each compared with the previous period. */
  async summary(query: QueryBillingReportDto) {
    await this.ledger.refreshOverdue();
    const range = resolveRange(query.from, query.to, todayKey());
    const prev = previousRange(range);

    const [
      current,
      previous,
      paidNow,
      paidBefore,
      open,
      clients,
      newClients,
      newClientsBefore,
    ] = await Promise.all([
      this.invoicesIn(range, query),
      this.invoicesIn(prev, query),
      this.paymentsIn(range, query),
      this.paymentsIn(prev, query),
      this.openInvoices(query),
      this.prisma.client.count({ where: { status: 'ACTIVE' } }),
      this.prisma.client.count({
        where: { createdAt: this.instantRange(range) },
      }),
      this.prisma.client.count({
        where: { createdAt: this.instantRange(prev) },
      }),
    ]);

    const overdue = open.filter((invoice) => invoice.status === 'OVERDUE');
    const balance = (rows: typeof open) =>
      money(
        sumOf(rows, (r) => r.grandTotal).sub(sumOf(rows, (r) => r.amountPaid)),
      );
    const distinctClients = (rows: { clientId: string }[]) =>
      new Set(rows.map((r) => r.clientId)).size;

    return {
      range,
      previousRange: prev,
      totalInvoiced: {
        ...metric(
          money(sumOf(current, (i) => i.grandTotal)),
          money(sumOf(previous, (i) => i.grandTotal)),
        ),
        count: current.length,
        previousCount: previous.length,
      },
      totalPaid: {
        ...metric(
          money(sumOf(paidNow, (p) => p.amount)),
          money(sumOf(paidBefore, (p) => p.amount)),
        ),
        count: paidNow.length,
      },
      clientsPaid: metric(
        distinctClients(paidNow),
        distinctClients(paidBefore),
      ),
      // Receivables are a balance as of today, not a flow over the period.
      outstanding: { value: balance(open), count: open.length },
      overdue: { value: balance(overdue), count: overdue.length },
      clients: {
        active: clients,
        new: metric(newClients, newClientsBefore),
      },
    };
  }

  async trend(query: QueryBillingReportDto) {
    const range = resolveRange(query.from, query.to, todayKey());
    const groupBy = query.groupBy ?? 'month';
    const [invoices, payments] = await Promise.all([
      this.invoicesIn(range, query),
      this.paymentsIn(range, query),
    ]);
    return {
      range,
      groupBy,
      items: revenueTrend(range, groupBy, invoices, payments),
    };
  }

  /** Includes drafts and cancelled invoices so every status is counted. */
  async statusBreakdown(query: QueryBillingReportDto) {
    await this.ledger.refreshOverdue();
    const range = resolveRange(query.from, query.to, todayKey());
    const invoices = await this.invoicesIn(range, query, true);
    return { range, ...statusBreakdown(invoices) };
  }

  async byClient(query: QueryBillingReportDto) {
    const range = resolveRange(query.from, query.to, todayKey());
    const invoices = await this.invoicesIn(range, query);
    return { range, items: revenueByClient(invoices, query.limit) };
  }

  async byProject(query: QueryBillingReportDto) {
    const range = resolveRange(query.from, query.to, todayKey());
    const invoices = await this.invoicesIn(range, query);
    return {
      range,
      items: revenueByProject(invoices, query.limit, query.projectId),
    };
  }

  /** Receivables as of today, bucketed by days past due. */
  async aging(query: QueryBillingReportDto) {
    await this.ledger.refreshOverdue();
    const open = await this.openInvoices(query);
    return aging(open, todayKey());
  }

  async upcomingDues(query: QueryUpcomingDuesDto) {
    await this.ledger.refreshOverdue();
    const today = toDbDate(todayKey());
    const invoices = await this.prisma.invoice.findMany({
      where: {
        clientId: query.clientId,
        status: { in: ['SENT', 'PARTIALLY_PAID'] },
        dueDate: { gte: today, lte: addDays(today, query.days ?? 30) },
      },
      orderBy: [{ dueDate: 'asc' }, { invoiceNo: 'asc' }],
      take: query.limit ?? 10,
      select: {
        id: true,
        invoiceNo: true,
        dueDate: true,
        status: true,
        grandTotal: true,
        amountPaid: true,
        client: { select: { id: true, name: true } },
      },
    });
    return invoices.map((invoice) => ({
      id: invoice.id,
      invoiceNo: invoice.invoiceNo,
      client: invoice.client,
      status: invoice.status,
      dueDate: dateKey(invoice.dueDate),
      daysLeft: daysBetween(today, invoice.dueDate),
      balanceDue: money(dec(invoice.grandTotal).sub(invoice.amountPaid)),
    }));
  }

  /** Everything the Invoice & Billing overview page shows, in one call. */
  async overview() {
    const today = todayKey();
    const month = monthRange(today);
    const year = yearRange(today);

    const summary = await this.summary(month);
    const [
      trend,
      statuses,
      upcoming,
      recentInvoices,
      overdueInvoices,
      recentPayments,
    ] = await Promise.all([
      this.trend({ ...year, groupBy: 'month' }),
      this.statusBreakdown(year),
      this.upcomingDues({ days: 30, limit: 5 }),
      this.invoices.list({ page: 1, limit: 5 }),
      this.invoices.list({
        page: 1,
        limit: 5,
        status: 'OVERDUE',
        sortBy: 'dueDate',
        sortOrder: 'asc',
      }),
      this.payments.list({ page: 1, limit: 5 }),
    ]);

    return {
      summary,
      revenueTrend: trend,
      statusBreakdown: statuses,
      upcomingDues: upcoming,
      recentInvoices: recentInvoices.items,
      overdueInvoices: overdueInvoices.items,
      recentPayments: recentPayments.items,
      hasInvoices: recentInvoices.total > 0,
    };
  }

  async exportCsv(query: ExportBillingReportDto) {
    switch (query.type) {
      case 'clients':
      case 'projects': {
        const { items } =
          query.type === 'clients'
            ? await this.byClient(query)
            : await this.byProject(query);
        return toCsv(items, [
          {
            header: query.type === 'clients' ? 'Client' : 'Project',
            value: (r) => r.name,
          },
          { header: 'Invoices', value: (r) => r.invoiceCount },
          { header: 'Total Invoiced', value: (r) => r.totalInvoiced },
          { header: 'Total Paid', value: (r) => r.totalPaid },
          { header: 'Outstanding', value: (r) => r.outstanding },
        ]);
      }
      case 'trend': {
        const { items } = await this.trend(query);
        return toCsv(items, [
          { header: 'Period', value: (r) => r.period },
          { header: 'Invoiced', value: (r) => r.invoiced },
          { header: 'Paid', value: (r) => r.paid },
        ]);
      }
      case 'aging': {
        const { clients } = await this.aging(query);
        return toCsv(clients, [
          { header: 'Client', value: (r) => r.name },
          { header: 'Not Yet Due', value: (r) => r.current },
          { header: '1-30 Days', value: (r) => r['1_30'] },
          { header: '31-60 Days', value: (r) => r['31_60'] },
          { header: '61-90 Days', value: (r) => r['61_90'] },
          { header: '90+ Days', value: (r) => r['90_plus'] },
          { header: 'Total', value: (r) => r.total },
        ]);
      }
    }
  }

  // -------------------------------------------------------------------------
  // Fetching
  // -------------------------------------------------------------------------

  private invoiceFilter(
    query: QueryBillingReportDto,
  ): Prisma.InvoiceWhereInput {
    return {
      clientId: query.clientId,
      items: query.projectId
        ? { some: { projectId: query.projectId } }
        : undefined,
    };
  }

  /** Invoices dated in the range; issued ones only unless `allStatuses`. */
  private invoicesIn(
    range: DateRange,
    query: QueryBillingReportDto,
    allStatuses = false,
  ) {
    return this.prisma.invoice.findMany({
      where: {
        ...this.invoiceFilter(query),
        invoiceDate: between(range),
        status:
          query.status ??
          (allStatuses ? undefined : { in: BILLED_INVOICE_STATUSES }),
      },
      select: REPORT_INVOICE_SELECT,
    });
  }

  private openInvoices(query: QueryBillingReportDto) {
    return this.prisma.invoice.findMany({
      where: {
        ...this.invoiceFilter(query),
        status: { in: OPEN_INVOICE_STATUSES },
      },
      select: REPORT_INVOICE_SELECT,
    });
  }

  /**
   * COMPLETED money received in the range. With a project filter only the
   * part applied to invoices billing that project counts; otherwise the full
   * payment (including any unallocated advance).
   */
  private async paymentsIn(range: DateRange, query: QueryBillingReportDto) {
    if (query.projectId) {
      const allocations = await this.prisma.paymentAllocation.findMany({
        where: {
          payment: {
            status: 'COMPLETED',
            paymentDate: between(range),
            clientId: query.clientId,
          },
          invoice: { items: { some: { projectId: query.projectId } } },
        },
        select: {
          amountApplied: true,
          payment: { select: { paymentDate: true, clientId: true } },
        },
      });
      return allocations.map((a) => ({
        paymentDate: a.payment.paymentDate,
        clientId: a.payment.clientId,
        amount: a.amountApplied,
      }));
    }
    return this.prisma.payment.findMany({
      where: {
        status: 'COMPLETED',
        paymentDate: between(range),
        clientId: query.clientId,
      },
      select: { paymentDate: true, clientId: true, amount: true },
    });
  }

  /** A calendar-date range as timestamps in UTC, for createdAt filters. */
  private instantRange(range: DateRange) {
    return { gte: toDbDate(range.from), lt: addDays(toDbDate(range.to), 1) };
  }
}
