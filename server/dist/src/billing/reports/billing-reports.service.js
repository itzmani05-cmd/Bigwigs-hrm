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
exports.BillingReportsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const csv_util_1 = require("../../payroll-reports/util/csv.util");
const billing_util_1 = require("../billing.util");
const invoice_ledger_service_1 = require("../invoice-ledger.service");
const invoices_service_1 = require("../invoices/invoices.service");
const payments_service_1 = require("../payments/payments.service");
const billing_aggregates_1 = require("./billing-aggregates");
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
};
const between = (range) => ({
    gte: (0, billing_util_1.toDbDate)(range.from),
    lte: (0, billing_util_1.toDbDate)(range.to),
});
const sumOf = (rows, pick) => rows.reduce((acc, row) => acc.add((0, billing_util_1.dec)(pick(row))), billing_util_1.ZERO);
const metric = (current, previous) => ({
    value: current,
    previous,
    changePct: (0, billing_util_1.pctChange)(current, previous),
});
let BillingReportsService = class BillingReportsService {
    prisma;
    ledger;
    invoices;
    payments;
    constructor(prisma, ledger, invoices, payments) {
        this.prisma = prisma;
        this.ledger = ledger;
        this.invoices = invoices;
        this.payments = payments;
    }
    async summary(query) {
        await this.ledger.refreshOverdue();
        const range = (0, billing_aggregates_1.resolveRange)(query.from, query.to, (0, billing_util_1.todayKey)());
        const prev = (0, billing_aggregates_1.previousRange)(range);
        const [current, previous, paidNow, paidBefore, open, clients, newClients, newClientsBefore,] = await Promise.all([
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
        const balance = (rows) => (0, billing_util_1.money)(sumOf(rows, (r) => r.grandTotal).sub(sumOf(rows, (r) => r.amountPaid)));
        const distinctClients = (rows) => new Set(rows.map((r) => r.clientId)).size;
        return {
            range,
            previousRange: prev,
            totalInvoiced: {
                ...metric((0, billing_util_1.money)(sumOf(current, (i) => i.grandTotal)), (0, billing_util_1.money)(sumOf(previous, (i) => i.grandTotal))),
                count: current.length,
                previousCount: previous.length,
            },
            totalPaid: {
                ...metric((0, billing_util_1.money)(sumOf(paidNow, (p) => p.amount)), (0, billing_util_1.money)(sumOf(paidBefore, (p) => p.amount))),
                count: paidNow.length,
            },
            clientsPaid: metric(distinctClients(paidNow), distinctClients(paidBefore)),
            outstanding: { value: balance(open), count: open.length },
            overdue: { value: balance(overdue), count: overdue.length },
            clients: {
                active: clients,
                new: metric(newClients, newClientsBefore),
            },
        };
    }
    async trend(query) {
        const range = (0, billing_aggregates_1.resolveRange)(query.from, query.to, (0, billing_util_1.todayKey)());
        const groupBy = query.groupBy ?? 'month';
        const [invoices, payments] = await Promise.all([
            this.invoicesIn(range, query),
            this.paymentsIn(range, query),
        ]);
        return {
            range,
            groupBy,
            items: (0, billing_aggregates_1.revenueTrend)(range, groupBy, invoices, payments),
        };
    }
    async statusBreakdown(query) {
        await this.ledger.refreshOverdue();
        const range = (0, billing_aggregates_1.resolveRange)(query.from, query.to, (0, billing_util_1.todayKey)());
        const invoices = await this.invoicesIn(range, query, true);
        return { range, ...(0, billing_aggregates_1.statusBreakdown)(invoices) };
    }
    async byClient(query) {
        const range = (0, billing_aggregates_1.resolveRange)(query.from, query.to, (0, billing_util_1.todayKey)());
        const invoices = await this.invoicesIn(range, query);
        return { range, items: (0, billing_aggregates_1.revenueByClient)(invoices, query.limit) };
    }
    async byProject(query) {
        const range = (0, billing_aggregates_1.resolveRange)(query.from, query.to, (0, billing_util_1.todayKey)());
        const invoices = await this.invoicesIn(range, query);
        return {
            range,
            items: (0, billing_aggregates_1.revenueByProject)(invoices, query.limit, query.projectId),
        };
    }
    async aging(query) {
        await this.ledger.refreshOverdue();
        const open = await this.openInvoices(query);
        return (0, billing_aggregates_1.aging)(open, (0, billing_util_1.todayKey)());
    }
    async upcomingDues(query) {
        await this.ledger.refreshOverdue();
        const today = (0, billing_util_1.toDbDate)((0, billing_util_1.todayKey)());
        const invoices = await this.prisma.invoice.findMany({
            where: {
                clientId: query.clientId,
                status: { in: ['SENT', 'PARTIALLY_PAID'] },
                dueDate: { gte: today, lte: (0, billing_util_1.addDays)(today, query.days ?? 30) },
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
            dueDate: (0, billing_util_1.dateKey)(invoice.dueDate),
            daysLeft: (0, billing_util_1.daysBetween)(today, invoice.dueDate),
            balanceDue: (0, billing_util_1.money)((0, billing_util_1.dec)(invoice.grandTotal).sub(invoice.amountPaid)),
        }));
    }
    async overview() {
        const today = (0, billing_util_1.todayKey)();
        const month = (0, billing_aggregates_1.monthRange)(today);
        const year = (0, billing_aggregates_1.yearRange)(today);
        const summary = await this.summary(month);
        const [trend, statuses, upcoming, recentInvoices, overdueInvoices, recentPayments,] = await Promise.all([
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
    async exportCsv(query) {
        switch (query.type) {
            case 'clients':
            case 'projects': {
                const { items } = query.type === 'clients'
                    ? await this.byClient(query)
                    : await this.byProject(query);
                return (0, csv_util_1.toCsv)(items, [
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
                return (0, csv_util_1.toCsv)(items, [
                    { header: 'Period', value: (r) => r.period },
                    { header: 'Invoiced', value: (r) => r.invoiced },
                    { header: 'Paid', value: (r) => r.paid },
                ]);
            }
            case 'aging': {
                const { clients } = await this.aging(query);
                return (0, csv_util_1.toCsv)(clients, [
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
    invoiceFilter(query) {
        return {
            clientId: query.clientId,
            items: query.projectId
                ? { some: { projectId: query.projectId } }
                : undefined,
        };
    }
    invoicesIn(range, query, allStatuses = false) {
        return this.prisma.invoice.findMany({
            where: {
                ...this.invoiceFilter(query),
                invoiceDate: between(range),
                status: query.status ??
                    (allStatuses ? undefined : { in: billing_util_1.BILLED_INVOICE_STATUSES }),
            },
            select: REPORT_INVOICE_SELECT,
        });
    }
    openInvoices(query) {
        return this.prisma.invoice.findMany({
            where: {
                ...this.invoiceFilter(query),
                status: { in: billing_util_1.OPEN_INVOICE_STATUSES },
            },
            select: REPORT_INVOICE_SELECT,
        });
    }
    async paymentsIn(range, query) {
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
    instantRange(range) {
        return { gte: (0, billing_util_1.toDbDate)(range.from), lt: (0, billing_util_1.addDays)((0, billing_util_1.toDbDate)(range.to), 1) };
    }
};
exports.BillingReportsService = BillingReportsService;
exports.BillingReportsService = BillingReportsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        invoice_ledger_service_1.InvoiceLedgerService,
        invoices_service_1.InvoicesService,
        payments_service_1.PaymentsService])
], BillingReportsService);
//# sourceMappingURL=billing-reports.service.js.map