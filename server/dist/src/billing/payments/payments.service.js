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
exports.PaymentsService = exports.PAYMENT_TRANSITIONS = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("../../../generated/prisma/client");
const prisma_service_1 = require("../../prisma/prisma.service");
const csv_util_1 = require("../../payroll-reports/util/csv.util");
const billing_util_1 = require("../billing.util");
const invoice_ledger_service_1 = require("../invoice-ledger.service");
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
};
exports.PAYMENT_TRANSITIONS = {
    PENDING: ['COMPLETED', 'FAILED'],
    COMPLETED: ['REVERSED'],
    FAILED: [],
    REVERSED: [],
};
const EXPORT_LIMIT = 10_000;
const METHOD_LABEL = {
    BANK_TRANSFER: 'Bank Transfer',
    UPI: 'UPI',
    CHEQUE: 'Cheque',
    CASH: 'Cash',
    OTHER: 'Other',
};
let PaymentsService = class PaymentsService {
    prisma;
    ledger;
    constructor(prisma, ledger) {
        this.prisma = prisma;
        this.ledger = ledger;
    }
    async list(query) {
        const page = query.page ?? 1;
        const limit = query.limit ?? 20;
        const where = this.buildWhere(query);
        const [rows, total, byStatus, paidClients] = await this.prisma.$transaction([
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
        ]);
        const statusTotals = Object.fromEntries(byStatus.map((row) => [
            row.status,
            {
                count: row._count._all,
                amount: (0, billing_util_1.money)(row._sum?.amount),
            },
        ]));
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
    async exportCsv(query) {
        const rows = await this.prisma.payment.findMany({
            where: this.buildWhere(query),
            include: PAYMENT_INCLUDE,
            orderBy: [{ paymentDate: 'desc' }, { paymentNo: 'desc' }],
            take: EXPORT_LIMIT,
        });
        return (0, csv_util_1.toCsv)(rows.map((row) => this.toResponse(row)), [
            { header: 'Payment No', value: (r) => r.paymentNo },
            { header: 'Payment Date', value: (r) => r.paymentDate },
            { header: 'Client', value: (r) => r.client.name },
            {
                header: 'Invoices',
                value: (r) => r.allocations
                    .map((a) => `${a.invoiceNo} (${a.amountApplied})`)
                    .join('; '),
            },
            { header: 'Amount', value: (r) => r.amount },
            { header: 'Unallocated', value: (r) => r.unallocatedAmount },
            { header: 'Method', value: (r) => METHOD_LABEL[r.method] ?? r.method },
            { header: 'Reference No', value: (r) => r.referenceNo },
            { header: 'Status', value: (r) => r.status },
            { header: 'Notes', value: (r) => r.notes },
        ]);
    }
    async get(idOrNo) {
        await this.ledger.refreshOverdue();
        const payment = await this.prisma.payment.findUnique({
            where: (0, billing_util_1.isUuid)(idOrNo) ? { id: idOrNo } : { paymentNo: idOrNo },
            include: PAYMENT_INCLUDE,
        });
        if (!payment)
            throw (0, billing_util_1.notFound)('Payment');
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
    async openInvoices(clientId) {
        await this.ledger.refreshOverdue();
        const invoices = await this.prisma.invoice.findMany({
            where: { clientId, status: { in: billing_util_1.OPEN_INVOICE_STATUSES } },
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
            invoiceDate: (0, billing_util_1.dateKey)(invoice.invoiceDate),
            dueDate: (0, billing_util_1.dateKey)(invoice.dueDate),
            grandTotal: (0, billing_util_1.money)(invoice.grandTotal),
            amountPaid: (0, billing_util_1.money)(invoice.amountPaid),
            balanceDue: (0, billing_util_1.money)((0, billing_util_1.dec)(invoice.grandTotal).sub(invoice.amountPaid)),
        }));
    }
    async create(dto, userId) {
        const paymentDate = (0, billing_util_1.toDbDate)(dto.paymentDate);
        this.assertDateFits(paymentDate, dto.status ?? 'COMPLETED');
        const amount = (0, billing_util_1.round2)((0, billing_util_1.dec)(dto.amount));
        const id = await this.prisma.$transaction(async (tx) => {
            const client = await tx.client.findUnique({
                where: { id: dto.clientId },
                select: { id: true },
            });
            if (!client)
                throw new common_1.BadRequestException('Client not found');
            let allocations;
            if (dto.allocations?.length) {
                allocations = dto.allocations.map((a) => ({
                    invoiceId: a.invoiceId,
                    amount: (0, billing_util_1.round2)((0, billing_util_1.dec)(a.amount)),
                }));
                await (0, billing_util_1.lockInvoices)(tx, allocations.map((a) => a.invoiceId));
                await this.validateAllocations(tx, {
                    clientId: dto.clientId,
                    amount,
                    allocations,
                });
            }
            else if (dto.autoAllocate) {
                allocations = await this.autoAllocate(tx, dto.clientId, amount);
            }
            else {
                allocations = [];
            }
            const paymentNo = await (0, billing_util_1.nextDocumentNo)(tx, 'PAY', paymentDate);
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
            await this.ledger.sync(tx, allocations.map((a) => a.invoiceId));
            return payment.id;
        });
        return this.get(id);
    }
    async update(idOrNo, dto) {
        const result = await this.prisma.$transaction(async (tx) => {
            const { id } = await this.findIdentity(tx, idOrNo);
            const payment = await tx.payment.findUniqueOrThrow({
                where: { id },
                include: { allocations: true },
            });
            const nextStatus = dto.status ?? payment.status;
            if (nextStatus !== payment.status) {
                if (!exports.PAYMENT_TRANSITIONS[payment.status].includes(nextStatus)) {
                    throw new common_1.BadRequestException(`A ${payment.status} payment cannot be changed to ${nextStatus}`);
                }
            }
            const changesMoney = dto.amount !== undefined || dto.allocations !== undefined;
            const isFinal = payment.status === 'FAILED' || payment.status === 'REVERSED';
            if (isFinal && (changesMoney || dto.paymentDate || dto.method)) {
                throw new common_1.BadRequestException(`A ${payment.status} payment is final; only its notes and reference can change`);
            }
            if (changesMoney &&
                (nextStatus === 'FAILED' || nextStatus === 'REVERSED')) {
                throw new common_1.BadRequestException('Change the amount or allocations and the status in separate updates');
            }
            const amount = dto.amount !== undefined
                ? (0, billing_util_1.round2)((0, billing_util_1.dec)(dto.amount))
                : (0, billing_util_1.dec)(payment.amount);
            const allocations = dto.allocations
                ? dto.allocations.map((a) => ({
                    invoiceId: a.invoiceId,
                    amount: (0, billing_util_1.round2)((0, billing_util_1.dec)(a.amount)),
                }))
                : payment.allocations.map((a) => ({
                    invoiceId: a.invoiceId,
                    amount: (0, billing_util_1.dec)(a.amountApplied),
                }));
            const affected = [
                ...new Set([
                    ...payment.allocations.map((a) => a.invoiceId),
                    ...allocations.map((a) => a.invoiceId),
                ]),
            ];
            await (0, billing_util_1.lockInvoices)(tx, affected);
            const activates = payment.status === 'PENDING' && nextStatus === 'COMPLETED';
            if ((changesMoney || activates) && nextStatus !== 'FAILED') {
                await this.validateAllocations(tx, {
                    clientId: payment.clientId,
                    amount,
                    allocations,
                    excludePaymentId: payment.id,
                });
            }
            const paymentDate = dto.paymentDate
                ? (0, billing_util_1.toDbDate)(dto.paymentDate)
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
    async remove(idOrNo) {
        return this.prisma.$transaction(async (tx) => {
            const identity = await this.findIdentity(tx, idOrNo);
            const payment = await tx.payment.findUniqueOrThrow({
                where: { id: identity.id },
                include: { allocations: { select: { invoiceId: true } } },
            });
            if (payment.status === 'COMPLETED') {
                throw new common_1.ConflictException('A completed payment cannot be deleted. Mark it REVERSED instead.');
            }
            const invoiceIds = payment.allocations.map((a) => a.invoiceId);
            await (0, billing_util_1.lockInvoices)(tx, invoiceIds);
            await tx.payment.delete({ where: { id: payment.id } });
            await this.ledger.sync(tx, invoiceIds);
            return identity;
        });
    }
    async validateAllocations(db, input) {
        const ids = input.allocations.map((a) => a.invoiceId);
        if (new Set(ids).size !== ids.length) {
            throw new common_1.BadRequestException('An invoice can appear only once in allocations');
        }
        const allocated = input.allocations.reduce((sum, a) => sum.add(a.amount), billing_util_1.ZERO);
        if (allocated.gt(input.amount)) {
            throw new common_1.BadRequestException(`Allocations (${(0, billing_util_1.money)(allocated)}) exceed the payment amount (${(0, billing_util_1.money)(input.amount)})`);
        }
        if (ids.length === 0)
            return;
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
                : Promise.resolve([]),
        ]);
        const byId = new Map(invoices.map((invoice) => [invoice.id, invoice]));
        const ownById = new Map(own.map((a) => [a.invoiceId, (0, billing_util_1.dec)(a.amountApplied)]));
        for (const allocation of input.allocations) {
            const invoice = byId.get(allocation.invoiceId);
            if (!invoice) {
                throw new common_1.BadRequestException(`Invoice ${allocation.invoiceId} not found`);
            }
            if (invoice.clientId !== input.clientId) {
                throw new common_1.BadRequestException(`Invoice ${invoice.invoiceNo} belongs to a different client`);
            }
            if (invoice.status === 'DRAFT' || invoice.status === 'CANCELLED') {
                throw new common_1.BadRequestException(`Invoice ${invoice.invoiceNo} is ${invoice.status} and cannot take payments`);
            }
            const balance = (0, billing_util_1.dec)(invoice.grandTotal)
                .sub(invoice.amountPaid)
                .add(ownById.get(invoice.id) ?? billing_util_1.ZERO);
            if (allocation.amount.gt(balance)) {
                throw new common_1.BadRequestException(`Invoice ${invoice.invoiceNo} has only ${(0, billing_util_1.money)(balance)} due; cannot apply ${(0, billing_util_1.money)(allocation.amount)}`);
            }
        }
    }
    async autoAllocate(db, clientId, amount) {
        const candidates = await db.invoice.findMany({
            where: { clientId, status: { in: billing_util_1.OPEN_INVOICE_STATUSES } },
            orderBy: [{ dueDate: 'asc' }, { invoiceNo: 'asc' }],
            select: { id: true },
        });
        await (0, billing_util_1.lockInvoices)(db, candidates.map((c) => c.id));
        const invoices = await db.invoice.findMany({
            where: { id: { in: candidates.map((c) => c.id) } },
            orderBy: [{ dueDate: 'asc' }, { invoiceNo: 'asc' }],
            select: { id: true, grandTotal: true, amountPaid: true },
        });
        const allocations = [];
        let remaining = amount;
        for (const invoice of invoices) {
            if (remaining.lte(0))
                break;
            const balance = (0, billing_util_1.dec)(invoice.grandTotal).sub(invoice.amountPaid);
            if (balance.lte(0))
                continue;
            const applied = client_1.Prisma.Decimal.min(balance, remaining);
            allocations.push({ invoiceId: invoice.id, amount: applied });
            remaining = remaining.sub(applied);
        }
        return allocations;
    }
    async findIdentity(db, idOrNo) {
        const payment = await db.payment.findUnique({
            where: (0, billing_util_1.isUuid)(idOrNo) ? { id: idOrNo } : { paymentNo: idOrNo },
            select: { id: true, paymentNo: true },
        });
        if (!payment)
            throw (0, billing_util_1.notFound)('Payment');
        return payment;
    }
    assertDateFits(paymentDate, status) {
        if (status !== 'PENDING' && (0, billing_util_1.dateKey)(paymentDate) > (0, billing_util_1.todayKey)()) {
            throw new common_1.BadRequestException('paymentDate is in the future; record it as PENDING until it clears');
        }
    }
    buildWhere(query) {
        const search = query.search?.trim();
        return {
            status: query.status,
            method: query.method,
            clientId: query.clientId,
            allocations: query.invoiceId
                ? { some: { invoiceId: query.invoiceId } }
                : undefined,
            paymentDate: query.from || query.to
                ? {
                    gte: query.from ? (0, billing_util_1.toDbDate)(query.from) : undefined,
                    lte: query.to ? (0, billing_util_1.toDbDate)(query.to) : undefined,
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
    toResponse(row) {
        const allocated = row.allocations.reduce((sum, a) => sum.add(a.amountApplied), billing_util_1.ZERO);
        return {
            id: row.id,
            paymentNo: row.paymentNo,
            paymentDate: (0, billing_util_1.dateKey)(row.paymentDate),
            client: row.client,
            amount: (0, billing_util_1.money)(row.amount),
            method: row.method,
            referenceNo: row.referenceNo,
            status: row.status,
            notes: row.notes,
            receivedBy: row.receivedByUser,
            allocatedAmount: (0, billing_util_1.money)(allocated),
            unallocatedAmount: (0, billing_util_1.money)((0, billing_util_1.dec)(row.amount).sub(allocated)),
            allocations: row.allocations.map((a) => ({
                invoiceId: a.invoice.id,
                invoiceNo: a.invoice.invoiceNo,
                invoiceDate: (0, billing_util_1.dateKey)(a.invoice.invoiceDate),
                dueDate: (0, billing_util_1.dateKey)(a.invoice.dueDate),
                invoiceStatus: a.invoice.status,
                invoiceTotal: (0, billing_util_1.money)(a.invoice.grandTotal),
                invoicePaid: (0, billing_util_1.money)(a.invoice.amountPaid),
                invoiceBalance: (0, billing_util_1.money)((0, billing_util_1.dec)(a.invoice.grandTotal).sub(a.invoice.amountPaid)),
                amountApplied: (0, billing_util_1.money)(a.amountApplied),
            })),
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
        };
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        invoice_ledger_service_1.InvoiceLedgerService])
], PaymentsService);
//# sourceMappingURL=payments.service.js.map