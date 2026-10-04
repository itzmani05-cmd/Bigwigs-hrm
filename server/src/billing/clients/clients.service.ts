import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';
import type { Prisma } from '../../../generated/prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import {
  BILLED_INVOICE_STATUSES,
  dec,
  money,
  notFound,
  OPEN_INVOICE_STATUSES,
  rethrowIfDuplicate,
  ZERO,
} from '../billing.util';
import { InvoiceLedgerService } from '../invoice-ledger.service';
import type { CreateClientDto } from './dto/create-client.dto';
import type { QueryClientsDto } from './dto/query-clients.dto';
import type { UpdateClientDto } from './dto/update-client.dto';

const CLIENT_INCLUDE = {
  industry: { select: { id: true, name: true, label: true } },
  _count: { select: { projects: true } },
} as const;

type ClientRow = Prisma.ClientGetPayload<{ include: typeof CLIENT_INCLUDE }>;

interface ClientBillingStats {
  totalInvoices: number;
  totalBilled: number;
  totalPaid: number;
  outstanding: number;
  overdue: number;
}

const EMPTY_STATS: ClientBillingStats = {
  totalInvoices: 0,
  totalBilled: 0,
  totalPaid: 0,
  outstanding: 0,
  overdue: 0,
};

const location = (client: ClientRow) =>
  [client.billingCity, client.billingState].filter(Boolean).join(', ') || null;

const addressLines = (client: ClientRow) =>
  [
    client.billingAddressLine1,
    client.billingAddressLine2,
    [client.billingCity, client.billingPostalCode].filter(Boolean).join(' - '),
    [client.billingState, client.billingCountry].filter(Boolean).join(', '),
  ].filter((line): line is string => Boolean(line));

@Injectable()
export class ClientsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly ledger: InvoiceLedgerService,
  ) {}

  async list(query: QueryClientsDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const search = query.search?.trim();
    const place = query.location?.split(',')[0]?.trim();

    const where: Prisma.ClientWhereInput = {
      status: query.status,
      industryId: query.industryId,
      AND: [
        search
          ? {
              OR: [
                { name: { contains: search, mode: 'insensitive' } },
                { contactPerson: { contains: search, mode: 'insensitive' } },
                { email: { contains: search, mode: 'insensitive' } },
                { phone: { contains: search } },
                { gstin: { contains: search, mode: 'insensitive' } },
              ],
            }
          : {},
        place
          ? {
              OR: [
                { billingCity: { equals: place, mode: 'insensitive' } },
                { billingState: { equals: place, mode: 'insensitive' } },
              ],
            }
          : {},
      ],
    };

    await this.ledger.refreshOverdue();
    const [clients, total, activeCount] = await this.prisma.$transaction([
      this.prisma.client.findMany({
        where,
        include: CLIENT_INCLUDE,
        orderBy: { [query.sortBy ?? 'name']: query.sortOrder ?? 'asc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.client.count({ where }),
      this.prisma.client.count({ where: { status: 'ACTIVE' } }),
    ]);

    const stats = await this.billingStats(clients.map((client) => client.id));
    return {
      items: clients.map((client) =>
        this.toResponse(client, stats.get(client.id)),
      ),
      total,
      page,
      limit,
      activeCount,
    };
  }

  /** Options for the client list's industry and location filters. */
  async filters() {
    const [industries, places] = await Promise.all([
      this.prisma.clientIndustry.findMany({
        where: { isActive: true },
        orderBy: { name: 'asc' },
        select: { id: true, name: true, label: true },
      }),
      this.prisma.client.findMany({
        where: { billingCity: { not: null } },
        distinct: ['billingCity', 'billingState'],
        select: { billingCity: true, billingState: true },
        orderBy: { billingCity: 'asc' },
      }),
    ]);
    return {
      industries,
      locations: places.map((place) =>
        [place.billingCity, place.billingState].filter(Boolean).join(', '),
      ),
    };
  }

  async get(id: string) {
    await this.ledger.refreshOverdue();
    const client = await this.prisma.client.findUnique({
      where: { id },
      include: CLIENT_INCLUDE,
    });
    if (!client) throw notFound('Client');

    const [stats, recentInvoices, recentPayments, projects] = await Promise.all(
      [
        this.billingStats([id]),
        this.prisma.invoice.findMany({
          where: { clientId: id },
          orderBy: [{ invoiceDate: 'desc' }, { invoiceNo: 'desc' }],
          take: 5,
          select: {
            id: true,
            invoiceNo: true,
            invoiceDate: true,
            dueDate: true,
            grandTotal: true,
            amountPaid: true,
            status: true,
          },
        }),
        this.prisma.payment.findMany({
          where: { clientId: id },
          orderBy: [{ paymentDate: 'desc' }, { paymentNo: 'desc' }],
          take: 5,
          select: {
            id: true,
            paymentNo: true,
            paymentDate: true,
            amount: true,
            method: true,
            status: true,
          },
        }),
        this.prisma.project.findMany({
          where: { clientId: id },
          orderBy: { name: 'asc' },
          select: { id: true, name: true, projectCode: true, status: true },
        }),
      ],
    );

    return {
      ...this.toResponse(client, stats.get(id)),
      notes: client.notes,
      projectList: projects,
      recentInvoices: recentInvoices.map((invoice) => ({
        ...invoice,
        grandTotal: money(invoice.grandTotal),
        amountPaid: money(invoice.amountPaid),
        balanceDue: money(dec(invoice.grandTotal).sub(invoice.amountPaid)),
      })),
      recentPayments: recentPayments.map((payment) => ({
        ...payment,
        amount: money(payment.amount),
      })),
    };
  }

  async create(dto: CreateClientDto, userId: string) {
    await this.assertIndustry(dto.industryId);
    try {
      const client = await this.prisma.client.create({
        data: { ...dto, createdBy: userId, updatedBy: userId },
        include: CLIENT_INCLUDE,
      });
      return this.toResponse(client);
    } catch (error) {
      return rethrowIfDuplicate(
        error,
        'Another client is already registered with this GSTIN',
      );
    }
  }

  async update(id: string, dto: UpdateClientDto, userId: string) {
    await this.assertExists(id);
    await this.assertIndustry(dto.industryId);
    try {
      const client = await this.prisma.client.update({
        where: { id },
        data: { ...dto, updatedBy: userId },
        include: CLIENT_INCLUDE,
      });
      const stats = await this.billingStats([id]);
      return this.toResponse(client, stats.get(id));
    } catch (error) {
      return rethrowIfDuplicate(
        error,
        'Another client is already registered with this GSTIN',
      );
    }
  }

  /**
   * Billing history must survive, so a client with invoices or payments can
   * only be deactivated. Linked projects are simply unlinked (FK SET NULL).
   */
  async remove(id: string) {
    await this.assertExists(id);
    const [invoices, payments] = await Promise.all([
      this.prisma.invoice.count({ where: { clientId: id } }),
      this.prisma.payment.count({ where: { clientId: id } }),
    ]);
    if (invoices > 0 || payments > 0) {
      throw new ConflictException(
        'This client has invoices or payments. Set it to INACTIVE instead of deleting it.',
      );
    }
    await this.prisma.client.delete({ where: { id } });
  }

  /** Per-client totals over issued invoices (drafts and cancelled excluded). */
  private async billingStats(clientIds: string[]) {
    const result = new Map<string, ClientBillingStats>();
    if (clientIds.length === 0) return result;

    const rows = await this.prisma.invoice.groupBy({
      by: ['clientId', 'status'],
      where: {
        clientId: { in: clientIds },
        status: { in: BILLED_INVOICE_STATUSES },
      },
      _count: { _all: true },
      _sum: { grandTotal: true, amountPaid: true },
    });

    const acc = new Map<
      string,
      {
        count: number;
        billed: Prisma.Decimal;
        paid: Prisma.Decimal;
        outstanding: Prisma.Decimal;
        overdue: Prisma.Decimal;
      }
    >();
    for (const row of rows) {
      const entry = acc.get(row.clientId) ?? {
        count: 0,
        billed: ZERO,
        paid: ZERO,
        outstanding: ZERO,
        overdue: ZERO,
      };
      const billed = dec(row._sum.grandTotal);
      const paid = dec(row._sum.amountPaid);
      entry.count += row._count._all;
      entry.billed = entry.billed.add(billed);
      entry.paid = entry.paid.add(paid);
      if (OPEN_INVOICE_STATUSES.includes(row.status)) {
        entry.outstanding = entry.outstanding.add(billed.sub(paid));
      }
      if (row.status === 'OVERDUE') {
        entry.overdue = entry.overdue.add(billed.sub(paid));
      }
      acc.set(row.clientId, entry);
    }

    for (const [clientId, entry] of acc) {
      result.set(clientId, {
        totalInvoices: entry.count,
        totalBilled: money(entry.billed),
        totalPaid: money(entry.paid),
        outstanding: money(entry.outstanding),
        overdue: money(entry.overdue),
      });
    }
    return result;
  }

  private toResponse(client: ClientRow, stats = EMPTY_STATS) {
    return {
      id: client.id,
      name: client.name,
      contactPerson: client.contactPerson,
      contactRole: client.contactRole,
      email: client.email,
      phone: client.phone,
      website: client.website,
      gstin: client.gstin,
      status: client.status,
      industry: client.industry,
      location: location(client),
      billingAddress: {
        line1: client.billingAddressLine1,
        line2: client.billingAddressLine2,
        city: client.billingCity,
        state: client.billingState,
        country: client.billingCountry,
        postalCode: client.billingPostalCode,
      },
      billingAddressLines: addressLines(client),
      projects: client._count.projects,
      ...stats,
      createdAt: client.createdAt,
      updatedAt: client.updatedAt,
    };
  }

  private async assertExists(id: string) {
    const found = await this.prisma.client.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!found) throw notFound('Client');
  }

  private async assertIndustry(industryId: string | null | undefined) {
    if (!industryId) return;
    const industry = await this.prisma.clientIndustry.findUnique({
      where: { id: industryId },
      select: { isActive: true },
    });
    if (!industry) throw new BadRequestException('Industry not found');
    if (!industry.isActive) {
      throw new BadRequestException('Industry is inactive');
    }
  }
}
