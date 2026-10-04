import type { InvoiceStatus } from '../../../generated/prisma/client';
import { type DecimalValue } from '../billing.util';
export type GroupBy = 'day' | 'week' | 'month' | 'quarter';
export interface DateRange {
    from: string;
    to: string;
}
export declare const monthRange: (key: string) => DateRange;
export declare const yearRange: (key: string) => DateRange;
export declare function resolveRange(from: string | undefined, to: string | undefined, today: string): DateRange;
export declare function previousRange(range: DateRange): DateRange;
export declare const inRange: (key: string, range: DateRange) => boolean;
export declare function bucketKey(key: string, groupBy: GroupBy): string;
export declare function enumerateBuckets(range: DateRange, groupBy: GroupBy): {
    key: string;
    label: string;
}[];
export interface TrendInvoice {
    invoiceDate: Date;
    grandTotal: DecimalValue;
}
export interface TrendPayment {
    paymentDate: Date;
    amount: DecimalValue;
}
export declare function revenueTrend(range: DateRange, groupBy: GroupBy, invoices: TrendInvoice[], payments: TrendPayment[]): {
    period: string;
    label: string;
    invoiced: number;
    paid: number;
}[];
export declare function statusBreakdown(invoices: {
    status: InvoiceStatus;
    grandTotal: DecimalValue;
}[]): {
    total: number;
    items: {
        status: InvoiceStatus;
        count: number;
        amount: number;
        pct: number;
    }[];
};
export interface RevenueRow {
    id: string;
    name: string;
    invoiceCount: number;
    totalInvoiced: number;
    totalPaid: number;
    outstanding: number;
}
export interface RevenueInvoice {
    id: string;
    grandTotal: DecimalValue;
    amountPaid: DecimalValue;
    client: {
        id: string;
        name: string;
    };
    items: {
        lineTotal: DecimalValue;
        project: {
            id: string;
            name: string;
        } | null;
    }[];
}
export declare function revenueByClient(invoices: RevenueInvoice[], limit?: number): RevenueRow[];
export declare function revenueByProject(invoices: RevenueInvoice[], limit?: number, onlyProjectId?: string): RevenueRow[];
export declare const AGING_BUCKETS: readonly [{
    readonly key: "current";
    readonly label: "Not yet due";
    readonly min: number;
    readonly max: 0;
}, {
    readonly key: "1_30";
    readonly label: "1-30 days";
    readonly min: 1;
    readonly max: 30;
}, {
    readonly key: "31_60";
    readonly label: "31-60 days";
    readonly min: 31;
    readonly max: 60;
}, {
    readonly key: "61_90";
    readonly label: "61-90 days";
    readonly min: 61;
    readonly max: 90;
}, {
    readonly key: "90_plus";
    readonly label: "90+ days";
    readonly min: 91;
    readonly max: number;
}];
export type AgingKey = (typeof AGING_BUCKETS)[number]['key'];
export interface AgingInvoice {
    id: string;
    dueDate: Date;
    grandTotal: DecimalValue;
    amountPaid: DecimalValue;
    client: {
        id: string;
        name: string;
    };
}
export declare function agingKey(daysPastDue: number): AgingKey;
export declare function aging(invoices: AgingInvoice[], asOf: string): {
    asOf: string;
    buckets: {
        key: "current" | "1_30" | "31_60" | "61_90" | "90_plus";
        label: "Not yet due" | "1-30 days" | "31-60 days" | "61-90 days" | "90+ days";
        count: number;
        amount: number;
    }[];
    total: number;
    clients: {
        total: number;
        current: number;
        "1_30": number;
        "31_60": number;
        "61_90": number;
        "90_plus": number;
        id: string;
        name: string;
    }[];
};
