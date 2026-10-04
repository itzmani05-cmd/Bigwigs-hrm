import { NotFoundException } from '@nestjs/common';
import { Prisma, type InvoiceStatus } from '../../generated/prisma/client';
export type BillingDb = Prisma.TransactionClient;
declare const Decimal: typeof import("@prisma/client-runtime-utils").Decimal;
type Decimal = Prisma.Decimal;
export type DecimalValue = Prisma.Decimal | number | string;
export declare const ZERO: import("@prisma/client-runtime-utils").Decimal;
export declare const dec: (value: DecimalValue | null | undefined) => import("@prisma/client-runtime-utils").Decimal;
export declare const round2: (value: Decimal) => import("@prisma/client-runtime-utils").Decimal;
export declare const money: (value: DecimalValue | null | undefined) => number;
export interface LineInput {
    quantity: number;
    unitRate: number;
    discount?: number;
    taxRate?: number;
}
export interface LineAmounts {
    quantity: Decimal;
    unitRate: Decimal;
    discount: Decimal;
    taxRate: Decimal;
    gross: Decimal;
    lineSubtotal: Decimal;
    lineTax: Decimal;
    lineTotal: Decimal;
}
export declare function computeLine(line: LineInput): LineAmounts;
export interface InvoiceTotals {
    subtotal: Decimal;
    discountTotal: Decimal;
    taxTotal: Decimal;
    grandTotal: Decimal;
}
export declare function computeTotals(lines: LineAmounts[]): InvoiceTotals;
export declare const todayKey: (now?: Date) => string;
export declare const dateKey: (date: Date) => string;
export declare const toDbDate: (value: string) => Date;
export declare const addDays: (date: Date, days: number) => Date;
export declare const daysBetween: (from: Date, to: Date) => number;
export declare const OPEN_INVOICE_STATUSES: InvoiceStatus[];
export declare const BILLED_INVOICE_STATUSES: InvoiceStatus[];
export declare function deriveInvoiceStatus(invoice: {
    status: InvoiceStatus;
    grandTotal: DecimalValue;
    amountPaid: DecimalValue;
    dueDate: Date;
}, today?: string): InvoiceStatus;
export declare function nextDocumentNo(db: BillingDb, prefix: 'INV' | 'PAY', documentDate: Date): Promise<string>;
export declare const isUuid: (value: string) => boolean;
export declare const notFound: (label: string) => NotFoundException;
export declare const rethrowIfDuplicate: (error: unknown, message: string) => never;
export declare function lockInvoices(db: BillingDb, invoiceIds: string[]): Promise<void>;
export declare const pctChange: (current: number, previous: number) => number;
export {};
