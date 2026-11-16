import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';
import {
  Prisma,
  type InvoicePaymentStatus,
} from '../../../generated/prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { toCsv } from '../../payroll-reports/util/csv.util';
import {
  type BillingDb,
  dateKey,
  dec,
  isUuid,
  lockInvoices,
  money,
  nextDocumentNo,
  notFound,
  OPEN_INVOICE_STATUSES,
  round2,
  todayKey,
  toDbDate,
  ZERO,
} from '../billing.util';
import { InvoiceLedgerService } from '../invoice-ledger.service';
import type { CreatePaymentDto } from './dto/create-payment.dto';
import type { QueryPaymentsDto } from './dto/query-payments.dto';
import type { UpdatePaymentDto } from './dto/update-payment.dto';

const PAYMENT_INCLUDE = {
  client: { select: { id: true, name: true } },
  receivedByUser: { select: { id: true, email: true } },
  allocations: {
    orderBy: { createdAt: 'asc' },
    include: {
      invoice: {
        select: {
          id: true,
          invoiceNo: true,
          invoiceDate: true,
          dueDate: true,
          status: true,
          grandTotal: true,
          amountPaid: true,
        },
      },
    },
  },
} as const satisfies Prisma.PaymentInclude;

type PaymentRow = Prisma.PaymentGetPayload<{ include: typeof PAYMENT_INCLUDE }>;

export interface AllocationInput {
  invoiceId: string;
  amount: Prisma.Decimal;
}

/** Which status changes are allowed; FAILED and REVERSED are final. */
export const PAYMENT_TRANSITIONS: Record<
  InvoicePaymentStatus,
  InvoicePaymentStatus[]
> = {
  PENDING: ['COMPLETED', 'FAILED'],
  COMPLETED: ['REVERSED'],
  FAILED: [],
  REVERSED: [],
};

const EXPORT_LIMIT = 10_000;

const METHOD_LABEL: Record<string, string> = {
  BANK_TRANSFER: 'Bank Transfer',
  UPI: 'UPI',
  CHEQUE: 'Cheque',
  CASH: 'Cash',
  OTHER: 'Other',
};

@Injectable()
export class PaymentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly ledger: InvoiceLedgerService,
  ) {}

  // -------------------------------------------------------------------------
  // Reads
  // -------------------------------------------------------------------------

  async list(query: QueryPaymentsDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const where = this.buildWhere(query);

    const [rows, total, byStatus, paidClients] = await this.prisma.$transaction(
      [
        this.prisma.payment.findMany({
          where,
          include: PAYMENT_INCLUDE,
          orderBy: [
            { [query.sortBy ?? 'paymentDate']: query.sortOrder ?? 'desc' },
            { paymentNo: 'desc' },
          ],
          skip: (page - 1) * limit,
          take: limit,
        }),
        this.prisma.payment.count({ where }),
        this.prisma.payment.groupBy({
          by: ['status'],
          where,
          orderBy: { status: 'asc' },
          _count: { _all: true },
          _sum: { amount: true },
        }),
        this.prisma.payment.findMany({
          where: { AND: [where, { status: 'COMPLETED' }] },
          distinct: ['clientId'],
          select: { clientId: true },
        }),
      ],
    );

    const statusTotals = Object.fromEntries(
      byStatus.map((row) => [
        row.status,
        {
          count: (row._count as { _all: number })._all,
          amount: money(row._sum?.amount),
        },
      ]),
    ) as Partial<
      Record<InvoicePaymentStatus, { count: number; amount: number }>
    >;

    return {
      items: rows.map((row) => this.toResponse(row)),
      total,
      page,
      limit,
      summary: {
        totalReceived: statusTotals.COMPLETED?.amount ?? 0,
        pendingAmount: statusTotals.PENDING?.amount ?? 0,
        clientsPaid: paidClients.length,
        byStatus: statusTotals,
      },
    };
  }

  async exportCsv(query: QueryPaymentsDto) {
    const rows = await this.prisma.payment.findMany({
      where: this.buildWhere(query),
      include: PAYMENT_INCLUDE,
      orderBy: [{ paymentDate: 'desc' }, { paymentNo: 'desc' }],
      take: EXPORT_LIMIT,
    });
    return toCsv(
      rows.map((row) => this.toResponse(row)),
      [
        { header: 'Payment No', value: (r) => r.paymentNo },
        { header: 'Payment Date', value: (r) => r.paymentDate },
        { header: 'Client', value: (r) => r.client.name },
        {
          header: 'Invoices',
          value: (r) =>
            r.allocations
              .map((a) => `${a.invoiceNo} (${a.amountApplied})`)
              .join('; '),
        },
        { header: 'Amount', value: (r) => r.amount },
        { header: 'Unallocated', value: (r) => r.unallocatedAmount },
        { header: 'Method', value: (r) => METHOD_LABEL[r.method] ?? r.method },
        { header: 'Reference No', value: (r) => r.referenceNo },
        { header: 'Status', value: (r) => r.status },
        { header: 'Notes', value: (r) => r.notes },
      ],
    );
  }

  /** `idOrNo` is the payment id or its number (PAY-2026-0001). */
  async get(idOrNo: string) {
    await this.ledger.refreshOverdue();
    const payment = await this.prisma.payment.findUnique({
      where: isUuid(idOrNo) ? { id: idOrNo } : { paymentNo: idOrNo },
      include: PAYMENT_INCLUDE,
    });
    if (!payment) throw notFound('Payment');

    const recentFromClient = await this.prisma.payment.findMany({
      where: { clientId: payment.clientId, id: { not: payment.id } },
      include: PAYMENT_INCLUDE,
      orderBy: [{ paymentDate: 'desc' }, { paymentNo: 'desc' }],
      take: 5,
    });

    return {
      ...this.toResponse(payment),
      recentFromClient: recentFromClient.map((row) => this.toResponse(row)),
    };
  }

  /** The client's invoices that can still take a payment, oldest due first. */
  async openInvoices(clientId: string) {
    await this.ledger.refreshOverdue();
    const invoices = await this.prisma.invoice.findMany({
      where: { clientId, status: { in: OPEN_INVOICE_STATUSES } },
      orderBy: [{ dueDate: 'asc' }, { invoiceNo: 'asc' }],
      select: {
        id: true,
        invoiceNo: true,
        invoiceDate: true,
        dueDate: true,
        status: true,
        grandTotal: true,
        amountPaid: true,
      },
    });
    return invoices.map((invoice) => ({
      ...invoice,
      invoiceDate: dateKey(invoice.invoiceDate),
      dueDate: dateKey(invoice.dueDate),
      grandTotal: money(invoice.grandTotal),
      amountPaid: money(invoice.amountPaid),
      balanceDue: money(dec(invoice.grandTotal).sub(invoice.amountPaid)),
    }));
  }

  // -------------------------------------------------------------------------
  // Writes
  // -------------------------------------------------------------------------

  async create(dto: CreatePaymentDto, userId: string) {
    const paymentDate = toDbDate(dto.paymentDate);
    this.assertDateFits(paymentDate, dto.status ?? 'COMPLETED');
    const amount = round2(dec(dto.amount));

    const id = await this.prisma.$transaction(async (tx) => {
      const client = await tx.client.findUnique({
        where: { id: dto.clientId },
        select: { id: true },
      });
      if (!client) throw new BadRequestException('Client not found');

      let allocations: AllocationInput[];
      if (dto.allocations?.length) {
        allocations = dto.allocations.map((a) => ({
          invoiceId: a.invoiceId,
          amount: round2(dec(a.amount)),
        }));
        await lockInvoices(
          tx,
          allocations.map((a) => a.invoiceId),
        );
        await this.validateAllocations(tx, {
          clientId: dto.clientId,
          amount,
          allocations,
        });
      } else if (dto.autoAllocate) {
        allocations = await this.autoAllocate(tx, dto.clientId, amount);
      } else {
        allocations = [];
      }

      const paymentNo = await nextDocumentNo(tx, 'PAY', paymentDate);
      const payment = await tx.payment.create({
        data: {
          paymentNo,
          clientId: dto.clientId,
          paymentDate,
          amount,
          method: dto.method,
          status: dto.status ?? 'COMPLETED',
          referenceNo: dto.referenceNo,
          notes: dto.notes,
          receivedBy: userId,
          allocations: {
            create: allocations.map((a) => ({
              invoiceId: a.invoiceId,
              amountApplied: a.amount,
            })),
          },
        },
        select: { id: true },
      });

      await this.ledger.sync(
        tx,
        allocations.map((a) => a.invoiceId),
      );
      return payment.id;
    });

    return this.get(id);
  }

  async update(idOrNo: string, dto: UpdatePaymentDto) {
    const result = await this.prisma.$transaction(async (tx) => {
      const { id } = await this.findIdentity(tx, idOrNo);
      // Serialise changes to one payment: without this, simultaneous updates all
      // read the old status, pass the transition check and each write an audit
      // entry for the same change.
      await tx.$queryRaw`SELECT id FROM payments WHERE id = ${id}::uuid FOR UPDATE`;
      const payment = await tx.payment.findUniqueOrThrow({
        where: { id },
        include: { allocations: true },
      });

      const nextStatus = dto.status ?? payment.status;
      if (nextStatus !== payment.status) {
        if (!PAYMENT_TRANSITIONS[payment.status].includes(nextStatus)) {
          throw new BadRequestException(
            `A ${payment.status} payment cannot be changed to ${nextStatus}`,
          );
        }
      }

      const changesMoney =
        dto.amount !== undefined || dto.allocations !== undefined;
      const isFinal =
        payment.status === 'FAILED' || payment.status === 'REVERSED';
      if (isFinal && (changesMoney || dto.paymentDate || dto.method)) {
        throw new BadRequestException(
          `A ${payment.status} payment is final; only its notes and reference can change`,
        );
      }
      if (
        changesMoney &&
        (nextStatus === 'FAILED' || nextStatus === 'REVERSED')
      ) {
        throw new BadRequestException(
          'Change the amount or allocations and the status in separate updates',
        );
      }

      const amount =
        dto.amount !== undefined
          ? round2(dec(dto.amount))
          : dec(payment.amount);
      const allocations: AllocationInput[] = dto.allocations
        ? dto.allocations.map((a) => ({
            invoiceId: a.invoiceId,
            amount: round2(dec(a.amount)),
          }))
        : payment.allocations.map((a) => ({
            invoiceId: a.invoiceId,
            amount: dec(a.amountApplied),
          }));

      const affected = [
        ...new Set([
          ...payment.allocations.map((a) => a.invoiceId),
          ...allocations.map((a) => a.invoiceId),
        ]),
      ];
      await lockInvoices(tx, affected);

      // Re-check whenever the payment will count (or could later count)
      // against invoice balances: money changed, or a pending one clears.
      const activates =
        payment.status === 'PENDING' && nextStatus === 'COMPLETED';
      if ((changesMoney || activates) && nextStatus !== 'FAILED') {
        await this.validateAllocations(tx, {
          clientId: payment.clientId,
          amount,
          allocations,
          excludePaymentId: payment.id,
        });
      }

      const paymentDate = dto.paymentDate
        ? toDbDate(dto.paymentDate)
        : undefined;
      this.assertDateFits(paymentDate ?? payment.paymentDate, nextStatus);

      await tx.payment.update({
        where: { id },
        data: {
          paymentDate,
          amount: dto.amount !== undefined ? amount : undefined,
          method: dto.method,
          status: dto.status,
          referenceNo: dto.referenceNo,
          notes: dto.notes,
          allocations: dto.allocations
            ? {
                deleteMany: {},
                create: allocations.map((a) => ({
                  invoiceId: a.invoiceId,
                  amountApplied: a.amount,
                })),
              }
            : undefined,
        },
      });

      await this.ledger.sync(tx, affected);
      return {
        id,
        previousStatus: payment.status,
        status: nextStatus,
      };
    });

    return { ...result, payment: await this.get(result.id) };
  }

  /** Completed payments are reversed, not deleted, so the receipt trail stays intact. */
  async remove(idOrNo: string) {
    return this.prisma.$transaction(async (tx) => {
      const identity = await this.findIdentity(tx, idOrNo);
      const payment = await tx.payment.findUniqueOrThrow({
        where: { id: identity.id },
        include: { allocations: { select: { invoiceId: true } } },
      });
      if (payment.status === 'COMPLETED') {
        throw new ConflictException(
          'A completed payment cannot be deleted. Mark it REVERSED instead.',
        );
      }
      const invoiceIds = payment.allocations.map((a) => a.invoiceId);
      await lockInvoices(tx, invoiceIds);
      await tx.payment.delete({ where: { id: payment.id } });
      await this.ledger.sync(tx, invoiceIds);
      return identity;
    });
  }

  // -------------------------------------------------------------------------
  // Allocation rules
  // -------------------------------------------------------------------------

  /**
   * Every allocation must target an issued, non-cancelled invoice of the same
   * client, fit in that invoice's balance, and together not exceed the
   * payment. The balance adds back what this payment already contributes so
   * editing a payment does not count it twice. Callers lock the invoices.
   */
  async validateAllocations(
    db: BillingDb,
    input: {
      clientId: string;
      amount: Prisma.Decimal;
      allocations: AllocationInput[];
      excludePaymentId?: string;
    },
  ) {
    const ids = input.allocations.map((a) => a.invoiceId);
    if (new Set(ids).size !== ids.length) {
      throw new BadRequestException(
        'An invoice can appear only once in allocations',
      );
    }

    const allocated = input.allocations.reduce(
      (sum, a) => sum.add(a.amount),
      ZERO,
    );
    if (allocated.gt(input.amount)) {
      throw new BadRequestException(
        `Allocations (${money(allocated)}) exceed the payment amount (${money(input.amount)})`,
      );
    }
    if (ids.length === 0) return;

    const [invoices, own] = await Promise.all([
      db.invoice.findMany({
        where: { id: { in: ids } },
        select: {
          id: true,
          invoiceNo: true,
          clientId: true,
          status: true,
          grandTotal: true,
          amountPaid: true,
        },
      }),
      input.excludePaymentId
        ? db.paymentAllocation.findMany({
            where: {
              paymentId: input.excludePaymentId,
              payment: { status: 'COMPLETED' },
            },
            select: { invoiceId: true, amountApplied: true },
          })
        : Promise.resolve(
            [] as { invoiceId: string; amountApplied: Prisma.Decimal }[],
          ),
    ]);

    const byId = new Map(invoices.map((invoice) => [invoice.id, invoice]));
    const ownById = new Map(
      own.map((a) => [a.invoiceId, dec(a.amountApplied)]),
    );

    for (const allocation of input.allocations) {
      const invoice = byId.get(allocation.invoiceId);
      if (!invoice) {
        throw new BadRequestException(
          `Invoice ${allocation.invoiceId} not found`,
        );
      }
      if (invoice.clientId !== input.clientId) {
        throw new BadRequestException(
          `Invoice ${invoice.invoiceNo} belongs to a different client`,
        );
      }
      if (invoice.status === 'DRAFT' || invoice.status === 'CANCELLED') {
        throw new BadRequestException(
          `Invoice ${invoice.invoiceNo} is ${invoice.status} and cannot take payments`,
        );
      }
      const balance = dec(invoice.grandTotal)
        .sub(invoice.amountPaid)
        .add(ownById.get(invoice.id) ?? ZERO);
      if (allocation.amount.gt(balance)) {
        throw new BadRequestException(
          `Invoice ${invoice.invoiceNo} has only ${money(balance)} due; cannot apply ${money(allocation.amount)}`,
        );
      }
    }
  }

  /** Oldest due date first, until the amount runs out. */
  private async autoAllocate(
    db: BillingDb,
    clientId: string,
    amount: Prisma.Decimal,
  ): Promise<AllocationInput[]> {
    const candidates = await db.invoice.findMany({
      where: { clientId, status: { in: OPEN_INVOICE_STATUSES } },
      orderBy: [{ dueDate: 'asc' }, { invoiceNo: 'asc' }],
      select: { id: true },
    });
    await lockInvoices(
      db,
      candidates.map((c) => c.id),
    );
    // Re-read under the lock so balances are current.
    const invoices = await db.invoice.findMany({
      where: { id: { in: candidates.map((c) => c.id) } },
      orderBy: [{ dueDate: 'asc' }, { invoiceNo: 'asc' }],
      select: { id: true, grandTotal: true, amountPaid: true },
    });

    const allocations: AllocationInput[] = [];
    let remaining = amount;
    for (const invoice of invoices) {
      if (remaining.lte(0)) break;
      const balance = dec(invoice.grandTotal).sub(invoice.amountPaid);
      if (balance.lte(0)) continue;
      const applied = Prisma.Decimal.min(balance, remaining);
      allocations.push({ invoiceId: invoice.id, amount: applied });
      remaining = remaining.sub(applied);
    }
    return allocations;
  }

  // -------------------------------------------------------------------------
  // Helpers
  // -------------------------------------------------------------------------

  private async findIdentity(db: BillingDb, idOrNo: string) {
    const payment = await db.payment.findUnique({
      where: isUuid(idOrNo) ? { id: idOrNo } : { paymentNo: idOrNo },
      select: { id: true, paymentNo: true },
    });
    if (!payment) throw notFound('Payment');
    return payment;
  }

  /** Only a PENDING payment (e.g. a post-dated cheque) may carry a future date. */
  private assertDateFits(paymentDate: Date, status: InvoicePaymentStatus) {
    if (status !== 'PENDING' && dateKey(paymentDate) > todayKey()) {
      throw new BadRequestException(
        'paymentDate is in the future; record it as PENDING until it clears',
      );
    }
  }

  private buildWhere(query: QueryPaymentsDto): Prisma.PaymentWhereInput {
    const search = query.search?.trim();
    return {
      status: query.status,
      method: query.method,
      clientId: query.clientId,
      allocations: query.invoiceId
        ? { some: { invoiceId: query.invoiceId } }
        : undefined,
      paymentDate:
        query.from || query.to
          ? {
              gte: query.from ? toDbDate(query.from) : undefined,
              lte: query.to ? toDbDate(query.to) : undefined,
            }
          : undefined,
      OR: search
        ? [
            { paymentNo: { contains: search, mode: 'insensitive' } },
            { referenceNo: { contains: search, mode: 'insensitive' } },
            { client: { name: { contains: search, mode: 'insensitive' } } },
            {
              allocations: {
                some: {
                  invoice: {
                    invoiceNo: { contains: search, mode: 'insensitive' },
                  },
                },
              },
            },
          ]
        : undefined,
    };
  }

  private toResponse(row: PaymentRow) {
    const allocated = row.allocations.reduce(
      (sum, a) => sum.add(a.amountApplied),
      ZERO,
    );
    return {
      id: row.id,
      paymentNo: row.paymentNo,
      paymentDate: dateKey(row.paymentDate),
      client: row.client,
      amount: money(row.amount),
      method: row.method,
      referenceNo: row.referenceNo,
      status: row.status,
      notes: row.notes,
      receivedBy: row.receivedByUser,
      allocatedAmount: money(allocated),
      unallocatedAmount: money(dec(row.amount).sub(allocated)),
      allocations: row.allocations.map((a) => ({
        invoiceId: a.invoice.id,
        invoiceNo: a.invoice.invoiceNo,
        invoiceDate: dateKey(a.invoice.invoiceDate),
        dueDate: dateKey(a.invoice.dueDate),
        invoiceStatus: a.invoice.status,
        invoiceTotal: money(a.invoice.grandTotal),
        invoicePaid: money(a.invoice.amountPaid),
        invoiceBalance: money(
          dec(a.invoice.grandTotal).sub(a.invoice.amountPaid),
        ),
        amountApplied: money(a.amountApplied),
      })),
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    };
  }
}
