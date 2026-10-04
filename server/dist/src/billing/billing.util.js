"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pctChange = exports.rethrowIfDuplicate = exports.notFound = exports.isUuid = exports.BILLED_INVOICE_STATUSES = exports.OPEN_INVOICE_STATUSES = exports.daysBetween = exports.addDays = exports.toDbDate = exports.dateKey = exports.todayKey = exports.money = exports.round2 = exports.dec = exports.ZERO = void 0;
exports.computeLine = computeLine;
exports.computeTotals = computeTotals;
exports.deriveInvoiceStatus = deriveInvoiceStatus;
exports.nextDocumentNo = nextDocumentNo;
exports.lockInvoices = lockInvoices;
const common_1 = require("@nestjs/common");
const client_1 = require("../../generated/prisma/client");
const timezone_util_1 = require("../common/timezone.util");
const Decimal = client_1.Prisma.Decimal;
exports.ZERO = new Decimal(0);
const dec = (value) => new Decimal(value ?? 0);
exports.dec = dec;
const round2 = (value) => value.toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
exports.round2 = round2;
const money = (value) => (0, exports.round2)((0, exports.dec)(value)).toNumber();
exports.money = money;
function computeLine(line) {
    const quantity = (0, exports.dec)(line.quantity);
    const unitRate = (0, exports.dec)(line.unitRate);
    const discount = (0, exports.round2)((0, exports.dec)(line.discount));
    const taxRate = (0, exports.dec)(line.taxRate);
    const gross = (0, exports.round2)(quantity.mul(unitRate));
    if (discount.gt(gross)) {
        throw new common_1.BadRequestException('A line discount cannot be more than quantity × unit rate');
    }
    const lineSubtotal = gross.sub(discount);
    const lineTax = (0, exports.round2)(lineSubtotal.mul(taxRate).div(100));
    return {
        quantity,
        unitRate,
        discount,
        taxRate,
        gross,
        lineSubtotal,
        lineTax,
        lineTotal: lineSubtotal.add(lineTax),
    };
}
function computeTotals(lines) {
    const sum = (pick) => lines.reduce((acc, line) => acc.add(pick(line)), exports.ZERO);
    const subtotal = sum((line) => line.gross);
    const discountTotal = sum((line) => line.discount);
    const taxTotal = sum((line) => line.lineTax);
    return {
        subtotal,
        discountTotal,
        taxTotal,
        grandTotal: subtotal.sub(discountTotal).add(taxTotal),
    };
}
const todayKey = (now = new Date()) => (0, timezone_util_1.toDateKey)(now, (0, timezone_util_1.getCompanyTimeZone)());
exports.todayKey = todayKey;
const dateKey = (date) => date.toISOString().slice(0, 10);
exports.dateKey = dateKey;
const toDbDate = (value) => {
    const key = value.slice(0, 10);
    const date = new Date(`${key}T00:00:00.000Z`);
    if (Number.isNaN(date.getTime()) || (0, exports.dateKey)(date) !== key) {
        throw new common_1.BadRequestException(`Invalid date: ${value}`);
    }
    return date;
};
exports.toDbDate = toDbDate;
const addDays = (date, days) => new Date(date.getTime() + days * 86_400_000);
exports.addDays = addDays;
const daysBetween = (from, to) => Math.round((to.getTime() - from.getTime()) / 86_400_000);
exports.daysBetween = daysBetween;
exports.OPEN_INVOICE_STATUSES = [
    'SENT',
    'PARTIALLY_PAID',
    'OVERDUE',
];
exports.BILLED_INVOICE_STATUSES = [
    ...exports.OPEN_INVOICE_STATUSES,
    'PAID',
];
function deriveInvoiceStatus(invoice, today = (0, exports.todayKey)()) {
    if (invoice.status === 'DRAFT' || invoice.status === 'CANCELLED') {
        return invoice.status;
    }
    const paid = (0, exports.dec)(invoice.amountPaid);
    if (paid.gte((0, exports.dec)(invoice.grandTotal)))
        return 'PAID';
    if ((0, exports.dateKey)(invoice.dueDate) < today)
        return 'OVERDUE';
    if (paid.gt(0))
        return 'PARTIALLY_PAID';
    return 'SENT';
}
async function nextDocumentNo(db, prefix, documentDate) {
    const key = `${prefix}-${documentDate.getUTCFullYear()}`;
    const sequence = await db.billingSequence.upsert({
        where: { key },
        create: { key, lastValue: 1 },
        update: { lastValue: { increment: 1 } },
    });
    return `${key}-${String(sequence.lastValue).padStart(4, '0')}`;
}
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const isUuid = (value) => UUID_PATTERN.test(value);
exports.isUuid = isUuid;
const notFound = (label) => new common_1.NotFoundException(`${label} not found`);
exports.notFound = notFound;
const rethrowIfDuplicate = (error, message) => {
    if (error instanceof client_1.Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002') {
        throw new common_1.ConflictException(message);
    }
    throw error;
};
exports.rethrowIfDuplicate = rethrowIfDuplicate;
async function lockInvoices(db, invoiceIds) {
    if (invoiceIds.length === 0)
        return;
    await db.$queryRaw `SELECT id FROM invoices WHERE id IN (${client_1.Prisma.join(invoiceIds.map((id) => client_1.Prisma.sql `${id}::uuid`))}) FOR UPDATE`;
}
const pctChange = (current, previous) => {
    if (previous === 0)
        return current === 0 ? 0 : 100;
    return Math.round(((current - previous) / previous) * 1000) / 10;
};
exports.pctChange = pctChange;
//# sourceMappingURL=billing.util.js.map