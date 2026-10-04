"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AGING_BUCKETS = exports.inRange = exports.yearRange = exports.monthRange = void 0;
exports.resolveRange = resolveRange;
exports.previousRange = previousRange;
exports.bucketKey = bucketKey;
exports.enumerateBuckets = enumerateBuckets;
exports.revenueTrend = revenueTrend;
exports.statusBreakdown = statusBreakdown;
exports.revenueByClient = revenueByClient;
exports.revenueByProject = revenueByProject;
exports.agingKey = agingKey;
exports.aging = aging;
const common_1 = require("@nestjs/common");
const billing_util_1 = require("../billing.util");
const MONTHS = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
];
const MAX_BUCKETS = 400;
const MAX_RANGE_DAYS = 3660;
const lastDayOfMonth = (year, monthIndex) => new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
const monthRange = (key) => {
    const [year, month] = key.split('-').map(Number);
    const mm = String(month).padStart(2, '0');
    return {
        from: `${year}-${mm}-01`,
        to: `${year}-${mm}-${String(lastDayOfMonth(year, month - 1)).padStart(2, '0')}`,
    };
};
exports.monthRange = monthRange;
const yearRange = (key) => {
    const year = key.slice(0, 4);
    return { from: `${year}-01-01`, to: `${year}-12-31` };
};
exports.yearRange = yearRange;
function resolveRange(from, to, today) {
    const range = from || to
        ? { from: (from ?? to).slice(0, 10), to: (to ?? today).slice(0, 10) }
        : (0, exports.monthRange)(today);
    (0, billing_util_1.toDbDate)(range.from);
    (0, billing_util_1.toDbDate)(range.to);
    if (range.from > range.to) {
        throw new common_1.BadRequestException('from must be on or before to');
    }
    if ((0, billing_util_1.toDbDate)(range.to).getTime() - (0, billing_util_1.toDbDate)(range.from).getTime() >
        MAX_RANGE_DAYS * 86_400_000) {
        throw new common_1.BadRequestException(`A report range can span at most ${MAX_RANGE_DAYS} days`);
    }
    return range;
}
function previousRange(range) {
    const month = (0, exports.monthRange)(range.from);
    if (month.from === range.from && month.to === range.to) {
        const start = (0, billing_util_1.toDbDate)(range.from);
        return (0, exports.monthRange)((0, billing_util_1.dateKey)((0, billing_util_1.addDays)(start, -1)));
    }
    const start = (0, billing_util_1.toDbDate)(range.from);
    const days = Math.round(((0, billing_util_1.toDbDate)(range.to).getTime() - start.getTime()) / 86_400_000) +
        1;
    return {
        from: (0, billing_util_1.dateKey)((0, billing_util_1.addDays)(start, -days)),
        to: (0, billing_util_1.dateKey)((0, billing_util_1.addDays)(start, -1)),
    };
}
const inRange = (key, range) => key >= range.from && key <= range.to;
exports.inRange = inRange;
function bucketKey(key, groupBy) {
    const date = (0, billing_util_1.toDbDate)(key);
    switch (groupBy) {
        case 'day':
            return key;
        case 'week': {
            const offset = (date.getUTCDay() + 6) % 7;
            return (0, billing_util_1.dateKey)((0, billing_util_1.addDays)(date, -offset));
        }
        case 'month':
            return key.slice(0, 7);
        case 'quarter':
            return `${key.slice(0, 4)}-Q${Math.floor(date.getUTCMonth() / 3) + 1}`;
    }
}
function bucketLabel(bucket, groupBy, multiYear) {
    if (groupBy === 'quarter') {
        const [year, quarter] = bucket.split('-');
        return `${quarter} ${year}`;
    }
    const [year, month, day] = bucket.split('-');
    const monthName = MONTHS[Number(month) - 1];
    if (groupBy === 'month')
        return multiYear ? `${monthName} ${year}` : monthName;
    return `${day} ${monthName}`;
}
function enumerateBuckets(range, groupBy) {
    const start = (0, billing_util_1.toDbDate)(range.from);
    const end = (0, billing_util_1.toDbDate)(range.to);
    if (end.getTime() - start.getTime() > MAX_RANGE_DAYS * 86_400_000) {
        throw new common_1.BadRequestException(`A report range can span at most ${MAX_RANGE_DAYS} days`);
    }
    const keys = [];
    for (let cursor = start; cursor <= end; cursor = (0, billing_util_1.addDays)(cursor, 1)) {
        const key = bucketKey((0, billing_util_1.dateKey)(cursor), groupBy);
        if (keys[keys.length - 1] !== key)
            keys.push(key);
        if (keys.length > MAX_BUCKETS) {
            throw new common_1.BadRequestException(`That range has more than ${MAX_BUCKETS} ${groupBy} periods; pick a coarser groupBy`);
        }
    }
    const multiYear = range.from.slice(0, 4) !== range.to.slice(0, 4);
    return keys.map((key) => ({
        key,
        label: bucketLabel(key, groupBy, multiYear),
    }));
}
function revenueTrend(range, groupBy, invoices, payments) {
    const buckets = enumerateBuckets(range, groupBy);
    const invoiced = new Map();
    const paid = new Map();
    for (const invoice of invoices) {
        const key = (0, billing_util_1.dateKey)(invoice.invoiceDate);
        if (!(0, exports.inRange)(key, range))
            continue;
        const bucket = bucketKey(key, groupBy);
        invoiced.set(bucket, (invoiced.get(bucket) ?? billing_util_1.ZERO).add((0, billing_util_1.dec)(invoice.grandTotal)));
    }
    for (const payment of payments) {
        const key = (0, billing_util_1.dateKey)(payment.paymentDate);
        if (!(0, exports.inRange)(key, range))
            continue;
        const bucket = bucketKey(key, groupBy);
        paid.set(bucket, (paid.get(bucket) ?? billing_util_1.ZERO).add((0, billing_util_1.dec)(payment.amount)));
    }
    return buckets.map(({ key, label }) => ({
        period: key,
        label,
        invoiced: (0, billing_util_1.money)(invoiced.get(key)),
        paid: (0, billing_util_1.money)(paid.get(key)),
    }));
}
function statusBreakdown(invoices) {
    const order = [
        'PAID',
        'PARTIALLY_PAID',
        'SENT',
        'OVERDUE',
        'DRAFT',
        'CANCELLED',
    ];
    const total = invoices.length;
    return {
        total,
        items: order.map((status) => {
            const matching = invoices.filter((invoice) => invoice.status === status);
            return {
                status,
                count: matching.length,
                amount: (0, billing_util_1.money)(matching.reduce((sum, i) => sum.add((0, billing_util_1.dec)(i.grandTotal)), billing_util_1.ZERO)),
                pct: total === 0 ? 0 : Math.round((matching.length / total) * 1000) / 10,
            };
        }),
    };
}
const finish = (rows, limit) => [...rows]
    .map((row) => ({
    id: row.id,
    name: row.name,
    invoiceCount: row.invoices.size,
    totalInvoiced: (0, billing_util_1.money)(row.invoiced),
    totalPaid: (0, billing_util_1.money)(row.paid),
    outstanding: (0, billing_util_1.money)(row.invoiced.sub(row.paid)),
}))
    .sort((a, b) => b.totalInvoiced - a.totalInvoiced || a.name.localeCompare(b.name))
    .slice(0, limit);
function revenueByClient(invoices, limit) {
    const rows = new Map();
    for (const invoice of invoices) {
        const row = rows.get(invoice.client.id) ?? {
            ...invoice.client,
            invoices: new Set(),
            invoiced: billing_util_1.ZERO,
            paid: billing_util_1.ZERO,
        };
        row.invoices.add(invoice.id);
        row.invoiced = row.invoiced.add((0, billing_util_1.dec)(invoice.grandTotal));
        row.paid = row.paid.add((0, billing_util_1.dec)(invoice.amountPaid));
        rows.set(invoice.client.id, row);
    }
    return finish(rows.values(), limit);
}
function revenueByProject(invoices, limit, onlyProjectId) {
    const rows = new Map();
    for (const invoice of invoices) {
        const total = (0, billing_util_1.dec)(invoice.grandTotal);
        for (const item of invoice.items) {
            if (!item.project)
                continue;
            if (onlyProjectId && item.project.id !== onlyProjectId)
                continue;
            const lineTotal = (0, billing_util_1.dec)(item.lineTotal);
            const paidShare = total.isZero()
                ? billing_util_1.ZERO
                : (0, billing_util_1.dec)(invoice.amountPaid).mul(lineTotal).div(total);
            const row = rows.get(item.project.id) ?? {
                ...item.project,
                invoices: new Set(),
                invoiced: billing_util_1.ZERO,
                paid: billing_util_1.ZERO,
            };
            row.invoices.add(invoice.id);
            row.invoiced = row.invoiced.add(lineTotal);
            row.paid = row.paid.add(paidShare);
            rows.set(item.project.id, row);
        }
    }
    return finish(rows.values(), limit);
}
exports.AGING_BUCKETS = [
    { key: 'current', label: 'Not yet due', min: -Infinity, max: 0 },
    { key: '1_30', label: '1-30 days', min: 1, max: 30 },
    { key: '31_60', label: '31-60 days', min: 31, max: 60 },
    { key: '61_90', label: '61-90 days', min: 61, max: 90 },
    { key: '90_plus', label: '90+ days', min: 91, max: Infinity },
];
function agingKey(daysPastDue) {
    return exports.AGING_BUCKETS.find((b) => daysPastDue >= b.min && daysPastDue <= b.max).key;
}
function aging(invoices, asOf) {
    const asOfDate = (0, billing_util_1.toDbDate)(asOf);
    const emptyBuckets = () => Object.fromEntries(exports.AGING_BUCKETS.map((b) => [b.key, billing_util_1.ZERO]));
    const totals = emptyBuckets();
    const counts = Object.fromEntries(exports.AGING_BUCKETS.map((b) => [b.key, 0]));
    const clients = new Map();
    for (const invoice of invoices) {
        const balance = (0, billing_util_1.dec)(invoice.grandTotal).sub((0, billing_util_1.dec)(invoice.amountPaid));
        if (balance.lte(0))
            continue;
        const days = Math.round((asOfDate.getTime() - invoice.dueDate.getTime()) / 86_400_000);
        const key = agingKey(days);
        totals[key] = totals[key].add(balance);
        counts[key] += 1;
        const client = clients.get(invoice.client.id) ?? {
            ...invoice.client,
            buckets: emptyBuckets(),
        };
        client.buckets[key] = client.buckets[key].add(balance);
        clients.set(invoice.client.id, client);
    }
    const toNumbers = (buckets) => {
        const values = Object.fromEntries(exports.AGING_BUCKETS.map((b) => [b.key, (0, billing_util_1.money)(buckets[b.key])]));
        const total = (0, billing_util_1.money)(Object.values(buckets).reduce((sum, v) => sum.add(v), billing_util_1.ZERO));
        return { ...values, total };
    };
    return {
        asOf,
        buckets: exports.AGING_BUCKETS.map((b) => ({
            key: b.key,
            label: b.label,
            count: counts[b.key],
            amount: (0, billing_util_1.money)(totals[b.key]),
        })),
        total: toNumbers(totals).total,
        clients: [...clients.values()]
            .map((client) => ({
            id: client.id,
            name: client.name,
            ...toNumbers(client.buckets),
        }))
            .sort((a, b) => b.total - a.total),
    };
}
//# sourceMappingURL=billing-aggregates.js.map