import type { Response } from 'express';
import { AuditService } from '../../audit/audit.service';
import type { User } from '../../../generated/prisma/client';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { QueryPaymentsDto } from './dto/query-payments.dto';
import { UpdatePaymentDto } from './dto/update-payment.dto';
import { PaymentsService } from './payments.service';
export declare class PaymentsController {
    private readonly paymentsService;
    private readonly auditService;
    constructor(paymentsService: PaymentsService, auditService: AuditService);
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
            status: import("../../../generated/prisma/enums").InvoicePaymentStatus;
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
            byStatus: Partial<Record<import("../../../generated/prisma/enums").InvoicePaymentStatus, {
                count: number;
                amount: number;
            }>>;
        };
    }>;
    export(query: QueryPaymentsDto, res: Response): Promise<string>;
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
            status: import("../../../generated/prisma/enums").InvoicePaymentStatus;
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
        status: import("../../../generated/prisma/enums").InvoicePaymentStatus;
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
    create(dto: CreatePaymentDto, currentUser: User): Promise<{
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
            status: import("../../../generated/prisma/enums").InvoicePaymentStatus;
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
        status: import("../../../generated/prisma/enums").InvoicePaymentStatus;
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
    update(idOrNo: string, dto: UpdatePaymentDto, currentUser: User): Promise<{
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
            status: import("../../../generated/prisma/enums").InvoicePaymentStatus;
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
        status: import("../../../generated/prisma/enums").InvoicePaymentStatus;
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
    remove(idOrNo: string, currentUser: User): Promise<{
        message: string;
    }>;
}
