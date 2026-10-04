"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClientsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const billing_util_1 = require("../billing.util");
const invoice_ledger_service_1 = require("../invoice-ledger.service");
const CLIENT_INCLUDE = {
    industry: { select: { id: true, name: true, label: true } },
    _count: { select: { projects: true } },
};
const EMPTY_STATS = {
    totalInvoices: 0,
    totalBilled: 0,
    totalPaid: 0,
    outstanding: 0,
    overdue: 0,
};
const location = (client) => [client.billingCity, client.billingState].filter(Boolean).join(', ') || null;
const addressLines = (client) => [
    client.billingAddressLine1,
    client.billingAddressLine2,
    [client.billingCity, client.billingPostalCode].filter(Boolean).join(' - '),
    [client.billingState, client.billingCountry].filter(Boolean).join(', '),
].filter((line) => Boolean(line));
let ClientsService = class ClientsService {
    prisma;
    ledger;
    constructor(prisma, ledger) {
        this.prisma = prisma;
        this.ledger = ledger;
    }
    async list(query) {
        const page = query.page ?? 1;
        const limit = query.limit ?? 20;
        const search = query.search?.trim();
        const place = query.location?.split(',')[0]?.trim();
        const where = {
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
            items: clients.map((client) => this.toResponse(client, stats.get(client.id))),
            total,
            page,
            limit,
            activeCount,
        };
    }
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
            locations: places.map((place) => [place.billingCity, place.billingState].filter(Boolean).join(', ')),
        };
    }
    async get(id) {
        await this.ledger.refreshOverdue();
        const client = await this.prisma.client.findUnique({
            where: { id },
            include: CLIENT_INCLUDE,
        });
        if (!client)
            throw (0, billing_util_1.notFound)('Client');
        const [stats, recentInvoices, recentPayments, projects] = await Promise.all([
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
        ]);
        return {
            ...this.toResponse(client, stats.get(id)),
            notes: client.notes,
            projectList: projects,
            recentInvoices: recentInvoices.map((invoice) => ({
                ...invoice,
                grandTotal: (0, billing_util_1.money)(invoice.grandTotal),
                amountPaid: (0, billing_util_1.money)(invoice.amountPaid),
                balanceDue: (0, billing_util_1.money)((0, billing_util_1.dec)(invoice.grandTotal).sub(invoice.amountPaid)),
            })),
            recentPayments: recentPayments.map((payment) => ({
                ...payment,
                amount: (0, billing_util_1.money)(payment.amount),
            })),
        };
    }
    async create(dto, userId) {
        await this.assertIndustry(dto.industryId);
        try {
            const client = await this.prisma.client.create({
                data: { ...dto, createdBy: userId, updatedBy: userId },
                include: CLIENT_INCLUDE,
            });
            return this.toResponse(client);
        }
        catch (error) {
            return (0, billing_util_1.rethrowIfDuplicate)(error, 'Another client is already registered with this GSTIN');
        }
    }
    async update(id, dto, userId) {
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
        }
        catch (error) {
            return (0, billing_util_1.rethrowIfDuplicate)(error, 'Another client is already registered with this GSTIN');
        }
    }
    async remove(id) {
        await this.assertExists(id);
        const [invoices, payments] = await Promise.all([
            this.prisma.invoice.count({ where: { clientId: id } }),
            this.prisma.payment.count({ where: { clientId: id } }),
        ]);
        if (invoices > 0 || payments > 0) {
            throw new common_1.ConflictException('This client has invoices or payments. Set it to INACTIVE instead of deleting it.');
        }
        await this.prisma.client.delete({ where: { id } });
    }
    async billingStats(clientIds) {
        const result = new Map();
        if (clientIds.length === 0)
            return result;
        const rows = await this.prisma.invoice.groupBy({
            by: ['clientId', 'status'],
            where: {
                clientId: { in: clientIds },
                status: { in: billing_util_1.BILLED_INVOICE_STATUSES },
            },
            _count: { _all: true },
            _sum: { grandTotal: true, amountPaid: true },
        });
        const acc = new Map();
        for (const row of rows) {
            const entry = acc.get(row.clientId) ?? {
                count: 0,
                billed: billing_util_1.ZERO,
                paid: billing_util_1.ZERO,
                outstanding: billing_util_1.ZERO,
                overdue: billing_util_1.ZERO,
            };
            const billed = (0, billing_util_1.dec)(row._sum.grandTotal);
            const paid = (0, billing_util_1.dec)(row._sum.amountPaid);
            entry.count += row._count._all;
            entry.billed = entry.billed.add(billed);
            entry.paid = entry.paid.add(paid);
            if (billing_util_1.OPEN_INVOICE_STATUSES.includes(row.status)) {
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
                totalBilled: (0, billing_util_1.money)(entry.billed),
                totalPaid: (0, billing_util_1.money)(entry.paid),
                outstanding: (0, billing_util_1.money)(entry.outstanding),
                overdue: (0, billing_util_1.money)(entry.overdue),
            });
        }
        return result;
    }
    toResponse(client, stats = EMPTY_STATS) {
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
    async assertExists(id) {
        const found = await this.prisma.client.findUnique({
            where: { id },
            select: { id: true },
        });
        if (!found)
            throw (0, billing_util_1.notFound)('Client');
    }
    async assertIndustry(industryId) {
        if (!industryId)
            return;
        const industry = await this.prisma.clientIndustry.findUnique({
            where: { id: industryId },
            select: { isActive: true },
        });
        if (!industry)
            throw new common_1.BadRequestException('Industry not found');
        if (!industry.isActive) {
            throw new common_1.BadRequestException('Industry is inactive');
        }
    }
};
exports.ClientsService = ClientsService;
exports.ClientsService = ClientsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        invoice_ledger_service_1.InvoiceLedgerService])
], ClientsService);
//# sourceMappingURL=clients.service.js.map