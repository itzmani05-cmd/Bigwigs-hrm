import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';
import type { InvoiceStatus, Prisma } from '../../../generated/prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { toCsv } from '../../payroll-reports/util/csv.util';
import {
  BILLED_INVOICE_STATUSES,
  type BillingDb,
  computeLine,
  computeTotals,
  dateKey,
  daysBetween,
  dec,
  isUuid,
  lockInvoices,
  money,
  nextDocumentNo,
  notFound,
  todayKey,
  toDbDate,
} from '../billing.util';
import { InvoiceLedgerService } from '../invoice-ledger.service';
import type {
  CreateInvoiceDto,
  InvoiceItemDto,
} from './dto/create-invoice.dto';
import type { QueryInvoicesDto } from './dto/query-invoices.dto';
import type { UpdateInvoiceDto } from './dto/update-invoice.dto';

const LIST_INCLUDE = {
  client: { select: { id: true, name: true } },
  items: {
    orderBy: { displayOrder: 'asc' },
    select: { project: { select: { id: true, name: true } } },
  },
} as const satisfies Prisma.InvoiceInclude;

const DETAIL_INCLUDE = {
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

type ListRow = Prisma.InvoiceGetPayload<{ include: typeof LIST_INCLUDE }>;
type DetailRow = Prisma.InvoiceGetPayload<{ include: typeof DETAIL_INCLUDE }>;

/** Allocations from these payments tie an invoice's amounts down. */
const LIVE_PAYMENT_STATUSES = ['PENDING', 'COMPLETED'] as const;

const EXPORT_LIMIT = 10_000;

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

@Injectable()
export class InvoicesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly ledger: InvoiceLedgerService,
  ) {}

  // -------------------------------------------------------------------------
  // Reads
  // -------------------------------------------------------------------------

  async list(query: QueryInvoicesDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    await this.ledger.refreshOverdue();

    const baseWhere = this.buildWhere({ ...query, status: undefined });
    const where: Prisma.InvoiceWhereInput = {
      ...baseWhere,
      status: query.status,
    };

    const [rows, total, byStatus, billed] = await this.prisma.$transaction([
      this.prisma.invoice.findMany({
        where,
        include: LIST_INCLUDE,
        orderBy: [
          { [query.sortBy ?? 'invoiceDate']: query.sortOrder ?? 'desc' },
          { invoiceNo: 'desc' },
        ],
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.invoice.count({ where }),
      // Tab counts ignore the status filter so every tab shows its own size.
      this.prisma.invoice.groupBy({
        by: ['status'],
        where: baseWhere,
        orderBy: { status: 'asc' },
        _count: { _all: true },
      }),
      this.prisma.invoice.aggregate({
        where: {
          AND: [where, { status: { in: BILLED_INVOICE_STATUSES } }],
        },
        _count: { _all: true },
        _sum: { grandTotal: true, amountPaid: true },
      }),
    ]);

    const statusCounts = Object.fromEntries(
      byStatus.map((row) => [
        row.status,
        (row._count as { _all: number })._all,
      ]),
    ) as Partial<Record<InvoiceStatus, number>>;
    const totalAmount = dec(billed._sum.grandTotal);
    const paidAmount = dec(billed._sum.amountPaid);
    const today = todayKey();

    return {
      items: rows.map((row) => this.toListItem(row, today)),
      total,
      page,
      limit,
      statusCounts: {
        ALL: Object.values(statusCounts).reduce((a, b) => a + (b ?? 0), 0),
        ...statusCounts,
      },
      // Money totals over issued invoices only (drafts/cancelled excluded).
      summary: {
        issuedCount: billed._count._all,
        totalAmount: money(totalAmount),
        paidAmount: money(paidAmount),
        outstanding: money(totalAmount.sub(paidAmount)),
      },
    };
  }

  async exportCsv(query: QueryInvoicesDto) {
    await this.ledger.refreshOverdue();
    const rows = await this.prisma.invoice.findMany({
      where: this.buildWhere(query),
      include: LIST_INCLUDE,
      orderBy: [{ invoiceDate: 'desc' }, { invoiceNo: 'desc' }],
      take: EXPORT_LIMIT,
    });
    const today = todayKey();
    return toCsv(
      rows.map((row) => this.toListItem(row, today)),
      [
        { header: 'Invoice No', value: (r) => r.invoiceNo },
        { header: 'Client', value: (r) => r.client.name },
        {
          header: 'Projects',
          value: (r) => r.projects.map((p) => p.name).join('; '),
        },
        { header: 'Invoice Date', value: (r) => r.invoiceDate },
        { header: 'Due Date', value: (r) => r.dueDate },
        { header: 'Status', value: (r) => r.status },
        { header: 'Subtotal', value: (r) => r.subtotal },
        { header: 'Discount', value: (r) => r.discountTotal },
        { header: 'Tax', value: (r) => r.taxTotal },
        { header: 'Total', value: (r) => r.grandTotal },
        { header: 'Paid', value: (r) => r.amountPaid },
        { header: 'Balance Due', value: (r) => r.balanceDue },
        { header: 'Days Overdue', value: (r) => r.daysOverdue },
      ],
    );
  }

  /** `idOrNo` is the invoice id or its number (the UI routes by number). */
  async get(idOrNo: string) {
    await this.ledger.refreshOverdue();
    const invoice = await this.prisma.invoice.findUnique({
      where: isUuid(idOrNo) ? { id: idOrNo } : { invoiceNo: idOrNo },
      include: DETAIL_INCLUDE,
    });
    if (!invoice) throw notFound('Invoice');
    return this.toDetail(invoice);
  }

  /**
   * Audit trail for the invoice plus the payments applied to it, newest
   * first (the detail page's Activity tab).
   */
  async activity(idOrNo: string) {
    const invoice = await this.findIdentity(this.prisma, idOrNo);
    const allocations = await this.prisma.paymentAllocation.findMany({
      where: { invoiceId: invoice.id },
      select: { paymentId: true },
    });
    return this.prisma.auditLog.findMany({
      where: {
        OR: [
          { entityType: 'Invoice', entityId: invoice.id },
          {
            entityType: 'Payment',
            entityId: { in: allocations.map((a) => a.paymentId) },
          },
        ],
      },
      orderBy: { createdAt: 'desc' },
      take: 200,
      include: {
        actor: {
          select: {
            id: true,
            email: true,
            employee: {
              select: { firstName: true, lastName: true, displayName: true },
            },
          },
        },
      },
    });
  }

  // -------------------------------------------------------------------------
  // Writes
  // -------------------------------------------------------------------------

  async create(dto: CreateInvoiceDto, userId: string) {
    const invoiceDate = toDbDate(dto.invoiceDate);
    const dueDate = toDbDate(dto.dueDate);
    this.assertDueDate(invoiceDate, dueDate);
    await this.assertClient(this.prisma, dto.clientId, true);
    await this.assertProjects(this.prisma, dto.items, dto.clientId);

    const lines = dto.items.map((item) => computeLine(item));
    const totals = computeTotals(lines);
    const now = new Date();

    const id = await this.prisma.$transaction(async (tx) => {
      const invoiceNo = await nextDocumentNo(tx, 'INV', invoiceDate);
      const invoice = await tx.invoice.create({
        data: {
          invoiceNo,
          clientId: dto.clientId,
          invoiceDate,
          dueDate,
          ...totals,
          notes: dto.notes,
          terms: dto.terms,
          status: dto.send ? 'SENT' : 'DRAFT',
          sentAt: dto.send ? now : null,
          createdBy: userId,
          updatedBy: userId,
          items: { create: this.itemRows(dto.items, lines) },
        },
        select: { id: true },
      });
      // A sent invoice may already be overdue (back-dated) or fully paid (₹0).
      await this.ledger.sync(tx, [invoice.id], now);
      return invoice.id;
    });

    return this.get(id);
  }

  async update(idOrNo: string, dto: UpdateInvoiceDto, userId: string) {
    const id = await this.prisma.$transaction(async (tx) => {
      const current = await this.findIdentity(tx, idOrNo);
      await lockInvoices(tx, [current.id]);
      const invoice = await tx.invoice.findUniqueOrThrow({
        where: { id: current.id },
      });

      if (invoice.status === 'CANCELLED') {
        throw new BadRequestException('A cancelled invoice cannot be edited');
      }

      const changesAmounts =
        dto.items !== undefined ||
        (dto.clientId !== undefined && dto.clientId !== invoice.clientId) ||
        dto.invoiceDate !== undefined;
      if (changesAmounts) {
        const livePayments = await tx.paymentAllocation.count({
          where: {
            invoiceId: invoice.id,
            payment: { status: { in: [...LIVE_PAYMENT_STATUSES] } },
          },
        });
        if (livePayments > 0) {
          throw new ConflictException(
            'This invoice has payments recorded against it. Only the due date, notes and terms can change; reverse the payments to edit amounts, client or invoice date.',
          );
        }
      }

      const clientId = dto.clientId ?? invoice.clientId;
      const invoiceDate = dto.invoiceDate
        ? toDbDate(dto.invoiceDate)
        : invoice.invoiceDate;
      const dueDate = dto.dueDate ? toDbDate(dto.dueDate) : invoice.dueDate;
      this.assertDueDate(invoiceDate, dueDate);

      if (clientId !== invoice.clientId) {
        await this.assertClient(tx, clientId, true);
      }

      let itemData: Prisma.InvoiceUpdateInput = {};
      if (dto.items) {
        await this.assertProjects(tx, dto.items, clientId);
        const lines = dto.items.map((item) => computeLine(item));
        itemData = {
          ...computeTotals(lines),
          items: {
            deleteMany: {},
            create: this.itemRows(dto.items, lines),
          },
        };
      } else if (clientId !== invoice.clientId) {
        const items = await tx.invoiceItem.findMany({
          where: { invoiceId: invoice.id },
          select: { projectId: true },
        });
        await this.assertProjects(tx, items, clientId);
      }

      await tx.invoice.update({
        where: { id: invoice.id },
        data: {
          client: { connect: { id: clientId } },
          invoiceDate,
          dueDate,
          notes: dto.notes,
          terms: dto.terms,
          updatedByUser: { connect: { id: userId } },
          ...itemData,
        },
      });
      await this.ledger.sync(tx, [invoice.id]);
      return invoice.id;
    });

    return this.get(id);
  }

  /**
   * Issues a draft (DRAFT → SENT). Sending an already issued invoice again is
   * allowed and leaves it unchanged; `resent` tells the caller which happened.
   * There is no mail transport in the server yet, so this records the send —
   * delivery happens outside the app (e.g. the downloaded PDF).
   */
  async send(idOrNo: string, userId: string) {
    const result = await this.prisma.$transaction(async (tx) => {
      const { id } = await this.findIdentity(tx, idOrNo);
      await lockInvoices(tx, [id]);
      const invoice = await tx.invoice.findUniqueOrThrow({ where: { id } });

      if (invoice.status === 'CANCELLED') {
        throw new BadRequestException('A cancelled invoice cannot be sent');
      }
      if (invoice.status !== 'DRAFT') {
        return { id, resent: true };
      }
      await tx.invoice.update({
        where: { id },
        data: { status: 'SENT', sentAt: new Date(), updatedBy: userId },
      });
      await this.ledger.sync(tx, [id]);
      return { id, resent: false };
    });

    return { resent: result.resent, invoice: await this.get(result.id) };
  }

  async cancel(idOrNo: string, reason: string | undefined, userId: string) {
    const id = await this.prisma.$transaction(async (tx) => {
      const { id } = await this.findIdentity(tx, idOrNo);
      await lockInvoices(tx, [id]);
      const invoice = await tx.invoice.findUniqueOrThrow({ where: { id } });

      if (invoice.status === 'CANCELLED') {
        throw new BadRequestException('Invoice is already cancelled');
      }
      const livePayments = await tx.paymentAllocation.count({
        where: {
          invoiceId: id,
          payment: { status: { in: [...LIVE_PAYMENT_STATUSES] } },
        },
      });
      if (livePayments > 0) {
        throw new ConflictException(
          'This invoice has payments recorded against it. Reverse or remove those payments before cancelling.',
        );
      }

      await tx.invoice.update({
        where: { id },
        data: {
          status: 'CANCELLED',
          cancelledAt: new Date(),
          cancellationReason: reason ?? null,
          updatedBy: userId,
        },
      });
      return id;
    });

    return this.get(id);
  }

  /** Only drafts are deleted; issued invoices are cancelled to keep the number series intact. */
  async remove(idOrNo: string) {
    const invoice = await this.findIdentity(this.prisma, idOrNo);
    const { status } = await this.prisma.invoice.findUniqueOrThrow({
      where: { id: invoice.id },
      select: { status: true },
    });
    if (status !== 'DRAFT') {
      throw new ConflictException(
        'Only draft invoices can be deleted. Cancel an issued invoice instead.',
      );
    }
    await this.prisma.invoice.delete({ where: { id: invoice.id } });
    return invoice;
  }

  // -------------------------------------------------------------------------
  // Helpers
  // -------------------------------------------------------------------------

  async findIdentity(db: BillingDb, idOrNo: string) {
    const invoice = await db.invoice.findUnique({
      where: isUuid(idOrNo) ? { id: idOrNo } : { invoiceNo: idOrNo },
      select: { id: true, invoiceNo: true },
    });
    if (!invoice) throw notFound('Invoice');
    return invoice;
  }

  private buildWhere(query: QueryInvoicesDto): Prisma.InvoiceWhereInput {
    const search = query.search?.trim();
    const range = (from?: string, to?: string) =>
      from || to
        ? {
            gte: from ? toDbDate(from) : undefined,
            lte: to ? toDbDate(to) : undefined,
          }
        : undefined;

    return {
      status: query.status,
      clientId: query.clientId,
      invoiceDate: range(query.from, query.to),
      dueDate: range(query.dueFrom, query.dueTo),
      AND: [
        query.projectId
          ? { items: { some: { projectId: query.projectId } } }
          : {},
        search
          ? {
              OR: [
                { invoiceNo: { contains: search, mode: 'insensitive' } },
                { client: { name: { contains: search, mode: 'insensitive' } } },
                {
                  items: {
                    some: {
                      OR: [
                        {
                          description: {
                            contains: search,
                            mode: 'insensitive',
                          },
                        },
                        {
                          project: {
                            name: { contains: search, mode: 'insensitive' },
                          },
                        },
                      ],
                    },
                  },
                },
              ],
            }
          : {},
      ],
    };
  }

  private itemRows(
    items: InvoiceItemDto[],
    lines: ReturnType<typeof computeLine>[],
  ): Prisma.InvoiceItemCreateWithoutInvoiceInput[] {
    return items.map((item, index) => {
      const line = lines[index];
      return {
        description: item.description.trim(),
        project: item.projectId
          ? { connect: { id: item.projectId } }
          : undefined,
        quantity: line.quantity,
        unitRate: line.unitRate,
        discount: line.discount,
        taxRate: line.taxRate,
        lineSubtotal: line.lineSubtotal,
        lineTax: line.lineTax,
        lineTotal: line.lineTotal,
        displayOrder: index,
      };
    });
  }

  private assertDueDate(invoiceDate: Date, dueDate: Date) {
    if (dueDate < invoiceDate) {
      throw new BadRequestException('dueDate cannot be before invoiceDate');
    }
  }

  private async assertClient(
    db: BillingDb,
    clientId: string,
    mustBeActive: boolean,
  ) {
    const client = await db.client.findUnique({
      where: { id: clientId },
      select: { status: true },
    });
    if (!client) throw new BadRequestException('Client not found');
    if (mustBeActive && client.status !== 'ACTIVE') {
      throw new BadRequestException('Cannot invoice an inactive client');
    }
  }

  /** Projects must exist and, when linked to a client, to this invoice's client. */
  private async assertProjects(
    db: BillingDb,
    items: { projectId?: string | null }[],
    clientId: string,
  ) {
    const projectIds = [
      ...new Set(
        items.map((item) => item.projectId).filter((id): id is string => !!id),
      ),
    ];
    if (projectIds.length === 0) return;

    const projects = await db.project.findMany({
      where: { id: { in: projectIds } },
      select: { id: true, name: true, clientId: true },
    });
    if (projects.length !== projectIds.length) {
      throw new BadRequestException('One or more projects were not found');
    }
    const foreign = projects.find(
      (project) => project.clientId && project.clientId !== clientId,
    );
    if (foreign) {
      throw new BadRequestException(
        `Project "${foreign.name}" belongs to a different client`,
      );
    }
  }

  private toListItem(row: ListRow, today: string) {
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

  private toDetail(row: DetailRow) {
    const today = todayKey();
    const { client } = row;
    const taxRates = [
      ...new Set(row.items.map((item) => dec(item.taxRate).toNumber())),
    ];

    return {
      ...this.toListItem(row, today),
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
          [client.billingState, client.billingCountry]
            .filter(Boolean)
            .join(', '),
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
      timeline: this.timeline(row),
    };
  }

  /** Newest first, built from the invoice's own timestamps and its payments. */
  private timeline(row: DetailRow): TimelineEvent[] {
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
}
