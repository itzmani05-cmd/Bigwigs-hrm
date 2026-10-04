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
exports.InvoiceLedgerService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const billing_util_1 = require("./billing.util");
let InvoiceLedgerService = class InvoiceLedgerService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async sync(db, invoiceIds, now = new Date()) {
        const ids = [...new Set(invoiceIds)];
        if (ids.length === 0)
            return;
        const [invoices, sums] = await Promise.all([
            db.invoice.findMany({
                where: { id: { in: ids } },
                select: {
                    id: true,
                    status: true,
                    grandTotal: true,
                    amountPaid: true,
                    dueDate: true,
                    paidAt: true,
                },
            }),
            db.paymentAllocation.groupBy({
                by: ['invoiceId'],
                where: { invoiceId: { in: ids }, payment: { status: 'COMPLETED' } },
                _sum: { amountApplied: true },
            }),
        ]);
        const paidByInvoice = new Map(sums.map((row) => [row.invoiceId, (0, billing_util_1.dec)(row._sum.amountApplied)]));
        const today = (0, billing_util_1.todayKey)(now);
        for (const invoice of invoices) {
            const amountPaid = paidByInvoice.get(invoice.id) ?? billing_util_1.ZERO;
            const status = (0, billing_util_1.deriveInvoiceStatus)({ ...invoice, amountPaid }, today);
            const paidAt = status === 'PAID' ? (invoice.paidAt ?? now) : null;
            if (status !== invoice.status ||
                !amountPaid.eq(invoice.amountPaid) ||
                paidAt?.getTime() !== invoice.paidAt?.getTime()) {
                await db.invoice.update({
                    where: { id: invoice.id },
                    data: { amountPaid, status, paidAt },
                });
            }
        }
    }
    refreshOverdue(now = new Date()) {
        return this.prisma.invoice.updateMany({
            where: {
                status: { in: ['SENT', 'PARTIALLY_PAID'] },
                dueDate: { lt: (0, billing_util_1.toDbDate)((0, billing_util_1.todayKey)(now)) },
            },
            data: { status: 'OVERDUE' },
        });
    }
};
exports.InvoiceLedgerService = InvoiceLedgerService;
exports.InvoiceLedgerService = InvoiceLedgerService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], InvoiceLedgerService);
//# sourceMappingURL=invoice-ledger.service.js.map