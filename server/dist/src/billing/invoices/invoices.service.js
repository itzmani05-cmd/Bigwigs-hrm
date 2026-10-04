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
exports.InvoicesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const csv_util_1 = require("../../payroll-reports/util/csv.util");
const billing_util_1 = require("../billing.util");
const invoice_ledger_service_1 = require("../invoice-ledger.service");
const LIST_INCLUDE = {
    client: { select: { id: true, name: true } },
    items: {
        orderBy: { displayOrder: 'asc' },
        select: { project: { select: { id: true, name: true } } },
    },
};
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
};
const LIVE_PAYMENT_STATUSES = ['PENDING', 'COMPLETED'];
const EXPORT_LIMIT = 10_000;
const uniqueProjects = (items) => {
    const seen = new Map();
    for (const item of items) {
        if (item.project)
            seen.set(item.project.id, item.project);
    }
    return [...seen.values()];
};
let InvoicesService = class InvoicesService {
    prisma;
    ledger;
    constructor(prisma, ledger) {
        this.prisma = prisma;
        this.ledger = ledger;
    }
    async list(query) {
        const page = query.page ?? 1;
        const limit = query.limit ?? 20;
        await this.ledger.refreshOverdue();
        const baseWhere = this.buildWhere({ ...query, status: undefined });
        const where = {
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
            this.prisma.invoice.groupBy({
                by: ['status'],
                where: baseWhere,
                orderBy: { status: 'asc' },
                _count: { _all: true },
            }),
            this.prisma.invoice.aggregate({
                where: {
                    AND: [where, { status: { in: billing_util_1.BILLED_INVOICE_STATUSES } }],
                },
                _count: { _all: true },
                _sum: { grandTotal: true, amountPaid: true },
            }),
        ]);
        const statusCounts = Object.fromEntries(byStatus.map((row) => [
            row.status,
            row._count._all,
        ]));
        const totalAmount = (0, billing_util_1.dec)(billed._sum.grandTotal);
        const paidAmount = (0, billing_util_1.dec)(billed._sum.amountPaid);
        const today = (0, billing_util_1.todayKey)();
        return {
            items: rows.map((row) => this.toListItem(row, today)),
            total,
            page,
            limit,
            statusCounts: {
                ALL: Object.values(statusCounts).reduce((a, b) => a + (b ?? 0), 0),
                ...statusCounts,
            },
            summary: {
                issuedCount: billed._count._all,
                totalAmount: (0, billing_util_1.money)(totalAmount),
                paidAmount: (0, billing_util_1.money)(paidAmount),
                outstanding: (0, billing_util_1.money)(totalAmount.sub(paidAmount)),
            },
        };
    }
    async exportCsv(query) {
        await this.ledger.refreshOverdue();
        const rows = await this.prisma.invoice.findMany({
            where: this.buildWhere(query),
            include: LIST_INCLUDE,
            orderBy: [{ invoiceDate: 'desc' }, { invoiceNo: 'desc' }],
            take: EXPORT_LIMIT,
        });
        const today = (0, billing_util_1.todayKey)();
        return (0, csv_util_1.toCsv)(rows.map((row) => this.toListItem(row, today)), [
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
        ]);
    }
    async get(idOrNo) {
        await this.ledger.refreshOverdue();
        const invoice = await this.prisma.invoice.findUnique({
            where: (0, billing_util_1.isUuid)(idOrNo) ? { id: idOrNo } : { invoiceNo: idOrNo },
            include: DETAIL_INCLUDE,
        });
        if (!invoice)
            throw (0, billing_util_1.notFound)('Invoice');
        return this.toDetail(invoice);
    }
    async activity(idOrNo) {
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
    async create(dto, userId) {
        const invoiceDate = (0, billing_util_1.toDbDate)(dto.invoiceDate);
        const dueDate = (0, billing_util_1.toDbDate)(dto.dueDate);
        this.assertDueDate(invoiceDate, dueDate);
        await this.assertClient(this.prisma, dto.clientId, true);
        await this.assertProjects(this.prisma, dto.items, dto.clientId);
        const lines = dto.items.map((item) => (0, billing_util_1.computeLine)(item));
        const totals = (0, billing_util_1.computeTotals)(lines);
        const now = new Date();
        const id = await this.prisma.$transaction(async (tx) => {
            const invoiceNo = await (0, billing_util_1.nextDocumentNo)(tx, 'INV', invoiceDate);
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
            await this.ledger.sync(tx, [invoice.id], now);
            return invoice.id;
        });
        return this.get(id);
    }
    async update(idOrNo, dto, userId) {
        const id = await this.prisma.$transaction(async (tx) => {
            const current = await this.findIdentity(tx, idOrNo);
            await (0, billing_util_1.lockInvoices)(tx, [current.id]);
            const invoice = await tx.invoice.findUniqueOrThrow({
                where: { id: current.id },
            });
            if (invoice.status === 'CANCELLED') {
                throw new common_1.BadRequestException('A cancelled invoice cannot be edited');
            }
            const changesAmounts = dto.items !== undefined ||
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
                    throw new common_1.ConflictException('This invoice has payments recorded against it. Only the due date, notes and terms can change; reverse the payments to edit amounts, client or invoice date.');
                }
            }
            const clientId = dto.clientId ?? invoice.clientId;
            const invoiceDate = dto.invoiceDate
                ? (0, billing_util_1.toDbDate)(dto.invoiceDate)
                : invoice.invoiceDate;
            const dueDate = dto.dueDate ? (0, billing_util_1.toDbDate)(dto.dueDate) : invoice.dueDate;
            this.assertDueDate(invoiceDate, dueDate);
            if (clientId !== invoice.clientId) {
                await this.assertClient(tx, clientId, true);
            }
            let itemData = {};
            if (dto.items) {
                await this.assertProjects(tx, dto.items, clientId);
                const lines = dto.items.map((item) => (0, billing_util_1.computeLine)(item));
                itemData = {
                    ...(0, billing_util_1.computeTotals)(lines),
                    items: {
                        deleteMany: {},
                        create: this.itemRows(dto.items, lines),
                    },
                };
            }
            else if (clientId !== invoice.clientId) {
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
    async send(idOrNo, userId) {
        const result = await this.prisma.$transaction(async (tx) => {
            const { id } = await this.findIdentity(tx, idOrNo);
            await (0, billing_util_1.lockInvoices)(tx, [id]);
            const invoice = await tx.invoice.findUniqueOrThrow({ where: { id } });
            if (invoice.status === 'CANCELLED') {
                throw new common_1.BadRequestException('A cancelled invoice cannot be sent');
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
    async cancel(idOrNo, reason, userId) {
        const id = await this.prisma.$transaction(async (tx) => {
            const { id } = await this.findIdentity(tx, idOrNo);
            await (0, billing_util_1.lockInvoices)(tx, [id]);
            const invoice = await tx.invoice.findUniqueOrThrow({ where: { id } });
            if (invoice.status === 'CANCELLED') {
                throw new common_1.BadRequestException('Invoice is already cancelled');
            }
            const livePayments = await tx.paymentAllocation.count({
                where: {
                    invoiceId: id,
                    payment: { status: { in: [...LIVE_PAYMENT_STATUSES] } },
                },
            });
            if (livePayments > 0) {
                throw new common_1.ConflictException('This invoice has payments recorded against it. Reverse or remove those payments before cancelling.');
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
    async remove(idOrNo) {
        const invoice = await this.findIdentity(this.prisma, idOrNo);
        const { status } = await this.prisma.invoice.findUniqueOrThrow({
            where: { id: invoice.id },
            select: { status: true },
        });
        if (status !== 'DRAFT') {
            throw new common_1.ConflictException('Only draft invoices can be deleted. Cancel an issued invoice instead.');
        }
        await this.prisma.invoice.delete({ where: { id: invoice.id } });
        return invoice;
    }
    async findIdentity(db, idOrNo) {
        const invoice = await db.invoice.findUnique({
            where: (0, billing_util_1.isUuid)(idOrNo) ? { id: idOrNo } : { invoiceNo: idOrNo },
            select: { id: true, invoiceNo: true },
        });
        if (!invoice)
            throw (0, billing_util_1.notFound)('Invoice');
        return invoice;
    }
    buildWhere(query) {
        const search = query.search?.trim();
        const range = (from, to) => from || to
            ? {
                gte: from ? (0, billing_util_1.toDbDate)(from) : undefined,
                lte: to ? (0, billing_util_1.toDbDate)(to) : undefined,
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
    itemRows(items, lines) {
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
    assertDueDate(invoiceDate, dueDate) {
        if (dueDate < invoiceDate) {
            throw new common_1.BadRequestException('dueDate cannot be before invoiceDate');
        }
    }
    async assertClient(db, clientId, mustBeActive) {
        const client = await db.client.findUnique({
            where: { id: clientId },
            select: { status: true },
        });
        if (!client)
            throw new common_1.BadRequestException('Client not found');
        if (mustBeActive && client.status !== 'ACTIVE') {
            throw new common_1.BadRequestException('Cannot invoice an inactive client');
        }
    }
    async assertProjects(db, items, clientId) {
        const projectIds = [
            ...new Set(items.map((item) => item.projectId).filter((id) => !!id)),
        ];
        if (projectIds.length === 0)
            return;
        const projects = await db.project.findMany({
            where: { id: { in: projectIds } },
            select: { id: true, name: true, clientId: true },
        });
        if (projects.length !== projectIds.length) {
            throw new common_1.BadRequestException('One or more projects were not found');
        }
        const foreign = projects.find((project) => project.clientId && project.clientId !== clientId);
        if (foreign) {
            throw new common_1.BadRequestException(`Project "${foreign.name}" belongs to a different client`);
        }
    }
    toListItem(row, today) {
        const balanceDue = (0, billing_util_1.dec)(row.grandTotal).sub(row.amountPaid);
        const overdueDays = row.status === 'OVERDUE' ? (0, billing_util_1.daysBetween)(row.dueDate, (0, billing_util_1.toDbDate)(today)) : 0;
        return {
            id: row.id,
            invoiceNo: row.invoiceNo,
            client: row.client,
            projects: uniqueProjects(row.items),
            invoiceDate: (0, billing_util_1.dateKey)(row.invoiceDate),
            dueDate: (0, billing_util_1.dateKey)(row.dueDate),
            status: row.status,
            subtotal: (0, billing_util_1.money)(row.subtotal),
            discountTotal: (0, billing_util_1.money)(row.discountTotal),
            taxTotal: (0, billing_util_1.money)(row.taxTotal),
            grandTotal: (0, billing_util_1.money)(row.grandTotal),
            amountPaid: (0, billing_util_1.money)(row.amountPaid),
            balanceDue: (0, billing_util_1.money)(balanceDue),
            daysOverdue: overdueDays,
            sentAt: row.sentAt,
            paidAt: row.paidAt,
            createdAt: row.createdAt,
        };
    }
    toDetail(row) {
        const today = (0, billing_util_1.todayKey)();
        const { client } = row;
        const taxRates = [
            ...new Set(row.items.map((item) => (0, billing_util_1.dec)(item.taxRate).toNumber())),
        ];
        return {
            ...this.toListItem(row, today),
            notes: row.notes,
            terms: row.terms,
            cancelledAt: row.cancelledAt,
            cancellationReason: row.cancellationReason,
            updatedAt: row.updatedAt,
            createdBy: row.createdByUser,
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
                ].filter((line) => Boolean(line)),
            },
            items: row.items.map((item) => ({
                id: item.id,
                description: item.description,
                project: item.project,
                quantity: (0, billing_util_1.dec)(item.quantity).toNumber(),
                unitRate: (0, billing_util_1.money)(item.unitRate),
                discount: (0, billing_util_1.money)(item.discount),
                taxRate: (0, billing_util_1.dec)(item.taxRate).toNumber(),
                lineSubtotal: (0, billing_util_1.money)(item.lineSubtotal),
                lineTax: (0, billing_util_1.money)(item.lineTax),
                lineTotal: (0, billing_util_1.money)(item.lineTotal),
            })),
            payments: row.allocations.map((allocation) => ({
                paymentId: allocation.payment.id,
                paymentNo: allocation.payment.paymentNo,
                paymentDate: (0, billing_util_1.dateKey)(allocation.payment.paymentDate),
                method: allocation.payment.method,
                referenceNo: allocation.payment.referenceNo,
                status: allocation.payment.status,
                paymentAmount: (0, billing_util_1.money)(allocation.payment.amount),
                amountApplied: (0, billing_util_1.money)(allocation.amountApplied),
            })),
            timeline: this.timeline(row),
        };
    }
    timeline(row) {
        const events = [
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
                    amount: (0, billing_util_1.money)(allocation.amountApplied),
                    reference: payment.paymentNo,
                    tone: 'success',
                });
            }
            if (payment.status === 'REVERSED') {
                events.push({
                    type: 'PAYMENT_REVERSED',
                    label: 'Payment reversed',
                    timestamp: payment.updatedAt,
                    amount: (0, billing_util_1.money)(allocation.amountApplied),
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
};
exports.InvoicesService = InvoicesService;
exports.InvoicesService = InvoicesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        invoice_ledger_service_1.InvoiceLedgerService])
], InvoicesService);
//# sourceMappingURL=invoices.service.js.map