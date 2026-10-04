import { Prisma, type InvoicePaymentStatus } from '../../../generated/prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { type BillingDb } from '../billing.util';
import { InvoiceLedgerService } from '../invoice-ledger.service';
import type { CreatePaymentDto } from './dto/create-payment.dto';
import type { QueryPaymentsDto } from './dto/query-payments.dto';
import type { UpdatePaymentDto } from './dto/update-payment.dto';
export interface AllocationInput {
    invoiceId: string;
    amount: Prisma.Decimal;
}
export declare const PAYMENT_TRANSITIONS: Record<InvoicePaymentStatus, InvoicePaymentStatus[]>;
export declare class PaymentsService {
    private readonly prisma;
    private readonly ledger;
    constructor(prisma: PrismaService, ledger: InvoiceLedgerService);
    list(query: QueryPaymentsDto): Promise<{
        items: {
            id: string;
            paymentNo: string;
            paymentDate: string;
            client: {
                id: string;
                name: string;
            };
            amount: number;
            method: import("../../../generated/prisma/enums").InvoicePaymentMethod;
            referenceNo: string | null;
            status: InvoicePaymentStatus;
            notes: string | null;
            receivedBy: {
                id: string;
                email: string;
            } | null;
            allocatedAmount: number;
            unallocatedAmount: number;
            allocations: {
                invoiceId: string;
                invoiceNo: string;
                invoiceDate: string;
                dueDate: string;
                invoiceStatus: import("../../../generated/prisma/enums").InvoiceStatus;
                invoiceTotal: number;
                invoicePaid: number;
                invoiceBalance: number;
                amountApplied: number;
            }[];
            createdAt: Date;
            updatedAt: Date;
        }[];
        total: number;
        page: number;
        limit: number;
        summary: {
            totalReceived: number;
            pendingAmount: number;
            clientsPaid: number;
            byStatus: Partial<Record<InvoicePaymentStatus, {
                count: number;
                amount: number;
            }>>;
        };
    }>;
    exportCsv(query: QueryPaymentsDto): Promise<string>;
    get(idOrNo: string): Promise<{
        recentFromClient: {
            id: string;
            paymentNo: string;
            paymentDate: string;
            client: {
                id: string;
                name: string;
            };
            amount: number;
            method: import("../../../generated/prisma/enums").InvoicePaymentMethod;
            referenceNo: string | null;
            status: InvoicePaymentStatus;
            notes: string | null;
            receivedBy: {
                id: string;
                email: string;
            } | null;
            allocatedAmount: number;
            unallocatedAmount: number;
            allocations: {
                invoiceId: string;
                invoiceNo: string;
                invoiceDate: string;
                dueDate: string;
                invoiceStatus: import("../../../generated/prisma/enums").InvoiceStatus;
                invoiceTotal: number;
                invoicePaid: number;
                invoiceBalance: number;
                amountApplied: number;
            }[];
            createdAt: Date;
            updatedAt: Date;
        }[];
        id: string;
        paymentNo: string;
        paymentDate: string;
        client: {
            id: string;
            name: string;
        };
        amount: number;
        method: import("../../../generated/prisma/enums").InvoicePaymentMethod;
        referenceNo: string | null;
        status: InvoicePaymentStatus;
        notes: string | null;
        receivedBy: {
            id: string;
            email: string;
        } | null;
        allocatedAmount: number;
        unallocatedAmount: number;
        allocations: {
            invoiceId: string;
            invoiceNo: string;
            invoiceDate: string;
            dueDate: string;
            invoiceStatus: import("../../../generated/prisma/enums").InvoiceStatus;
            invoiceTotal: number;
            invoicePaid: number;
            invoiceBalance: number;
            amountApplied: number;
        }[];
        createdAt: Date;
        updatedAt: Date;
    }>;
    openInvoices(clientId: string): Promise<{
        invoiceDate: string;
        dueDate: string;
        grandTotal: number;
        amountPaid: number;
        balanceDue: number;
        id: string;
        status: import("../../../generated/prisma/enums").InvoiceStatus;
        invoiceNo: string;
    }[]>;
    create(dto: CreatePaymentDto, userId: string): Promise<{
        recentFromClient: {
            id: string;
            paymentNo: string;
            paymentDate: string;
            client: {
                id: string;
                name: string;
            };
            amount: number;
            method: import("../../../generated/prisma/enums").InvoicePaymentMethod;
            referenceNo: string | null;
            status: InvoicePaymentStatus;
            notes: string | null;
            receivedBy: {
                id: string;
                email: string;
            } | null;
            allocatedAmount: number;
            unallocatedAmount: number;
            allocations: {
                invoiceId: string;
                invoiceNo: string;
                invoiceDate: string;
                dueDate: string;
                invoiceStatus: import("../../../generated/prisma/enums").InvoiceStatus;
                invoiceTotal: number;
                invoicePaid: number;
                invoiceBalance: number;
                amountApplied: number;
            }[];
            createdAt: Date;
            updatedAt: Date;
        }[];
        id: string;
        paymentNo: string;
        paymentDate: string;
        client: {
            id: string;
            name: string;
        };
        amount: number;
        method: import("../../../generated/prisma/enums").InvoicePaymentMethod;
        referenceNo: string | null;
        status: InvoicePaymentStatus;
        notes: string | null;
        receivedBy: {
            id: string;
            email: string;
        } | null;
        allocatedAmount: number;
        unallocatedAmount: number;
        allocations: {
            invoiceId: string;
            invoiceNo: string;
            invoiceDate: string;
            dueDate: string;
            invoiceStatus: import("../../../generated/prisma/enums").InvoiceStatus;
            invoiceTotal: number;
            invoicePaid: number;
            invoiceBalance: number;
            amountApplied: number;
        }[];
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(idOrNo: string, dto: UpdatePaymentDto): Promise<{
        payment: {
            recentFromClient: {
                id: string;
                paymentNo: string;
                paymentDate: string;
                client: {
                    id: string;
                    name: string;
                };
                amount: number;
                method: import("../../../generated/prisma/enums").InvoicePaymentMethod;
                referenceNo: string | null;
                status: InvoicePaymentStatus;
                notes: string | null;
                receivedBy: {
                    id: string;
                    email: string;
                } | null;
                allocatedAmount: number;
                unallocatedAmount: number;
                allocations: {
                    invoiceId: string;
                    invoiceNo: string;
                    invoiceDate: string;
                    dueDate: string;
                    invoiceStatus: import("../../../generated/prisma/enums").InvoiceStatus;
                    invoiceTotal: number;
                    invoicePaid: number;
                    invoiceBalance: number;
                    amountApplied: number;
                }[];
                createdAt: Date;
                updatedAt: Date;
            }[];
            id: string;
            paymentNo: string;
            paymentDate: string;
            client: {
                id: string;
                name: string;
            };
            amount: number;
            method: import("../../../generated/prisma/enums").InvoicePaymentMethod;
            referenceNo: string | null;
            status: InvoicePaymentStatus;
            notes: string | null;
            receivedBy: {
                id: string;
                email: string;
            } | null;
            allocatedAmount: number;
            unallocatedAmount: number;
            allocations: {
                invoiceId: string;
                invoiceNo: string;
                invoiceDate: string;
                dueDate: string;
                invoiceStatus: import("../../../generated/prisma/enums").InvoiceStatus;
                invoiceTotal: number;
                invoicePaid: number;
                invoiceBalance: number;
                amountApplied: number;
            }[];
            createdAt: Date;
            updatedAt: Date;
        };
        id: string;
        previousStatus: InvoicePaymentStatus;
        status: InvoicePaymentStatus;
    }>;
    remove(idOrNo: string): Promise<{
        id: string;
        paymentNo: string;
    }>;
    validateAllocations(db: BillingDb, input: {
        clientId: string;
        amount: Prisma.Decimal;
        allocations: AllocationInput[];
        excludePaymentId?: string;
    }): Promise<void>;
    private autoAllocate;
    private findIdentity;
    private assertDateFits;
    private buildWhere;
    private toResponse;
}
