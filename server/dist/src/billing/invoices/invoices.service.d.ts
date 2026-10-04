import type { InvoiceStatus } from '../../../generated/prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { type BillingDb } from '../billing.util';
import { InvoiceLedgerService } from '../invoice-ledger.service';
import type { CreateInvoiceDto } from './dto/create-invoice.dto';
import type { QueryInvoicesDto } from './dto/query-invoices.dto';
import type { UpdateInvoiceDto } from './dto/update-invoice.dto';
export interface TimelineEvent {
    type: 'CREATED' | 'SENT' | 'PAYMENT' | 'PAYMENT_REVERSED' | 'PAID' | 'CANCELLED';
    label: string;
    timestamp: Date;
    amount?: number;
    reference?: string;
    tone: 'success' | 'info' | 'danger';
}
export declare class InvoicesService {
    private readonly prisma;
    private readonly ledger;
    constructor(prisma: PrismaService, ledger: InvoiceLedgerService);
    list(query: QueryInvoicesDto): Promise<{
        items: {
            id: string;
            invoiceNo: string;
            client: {
                id: string;
                name: string;
            };
            projects: {
                id: string;
                name: string;
            }[];
            invoiceDate: string;
            dueDate: string;
            status: InvoiceStatus;
            subtotal: number;
            discountTotal: number;
            taxTotal: number;
            grandTotal: number;
            amountPaid: number;
            balanceDue: number;
            daysOverdue: number;
            sentAt: Date | null;
            paidAt: Date | null;
            createdAt: Date;
        }[];
        total: number;
        page: number;
        limit: number;
        statusCounts: {
            CANCELLED?: number | undefined;
            DRAFT?: number | undefined;
            PAID?: number | undefined;
            SENT?: number | undefined;
            PARTIALLY_PAID?: number | undefined;
            OVERDUE?: number | undefined;
            ALL: number;
        };
        summary: {
            issuedCount: number;
            totalAmount: number;
            paidAmount: number;
            outstanding: number;
        };
    }>;
    exportCsv(query: QueryInvoicesDto): Promise<string>;
    get(idOrNo: string): Promise<{
        notes: string | null;
        terms: string | null;
        cancelledAt: Date | null;
        cancellationReason: string | null;
        updatedAt: Date;
        createdBy: {
            id: string;
            email: string;
        } | null;
        taxRate: number | null;
        client: {
            id: string;
            name: string;
            contactPerson: string | null;
            email: string | null;
            phone: string | null;
            gstin: string | null;
            industry: {
                id: string;
                name: string;
                label: string;
            } | null;
            billingAddressLines: string[];
        };
        items: {
            id: string;
            description: string;
            project: {
                id: string;
                name: string;
                projectCode: string;
            } | null;
            quantity: number;
            unitRate: number;
            discount: number;
            taxRate: number;
            lineSubtotal: number;
            lineTax: number;
            lineTotal: number;
        }[];
        payments: {
            paymentId: string;
            paymentNo: string;
            paymentDate: string;
            method: import("../../../generated/prisma/enums").InvoicePaymentMethod;
            referenceNo: string | null;
            status: import("../../../generated/prisma/enums").InvoicePaymentStatus;
            paymentAmount: number;
            amountApplied: number;
        }[];
        timeline: TimelineEvent[];
        id: string;
        invoiceNo: string;
        projects: {
            id: string;
            name: string;
        }[];
        invoiceDate: string;
        dueDate: string;
        status: InvoiceStatus;
        subtotal: number;
        discountTotal: number;
        taxTotal: number;
        grandTotal: number;
        amountPaid: number;
        balanceDue: number;
        daysOverdue: number;
        sentAt: Date | null;
        paidAt: Date | null;
        createdAt: Date;
    }>;
    activity(idOrNo: string): Promise<({
        actor: {
            id: string;
            email: string;
            employee: {
                firstName: string;
                lastName: string | null;
                displayName: string | null;
            } | null;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        action: string;
        ipAddress: string | null;
        userAgent: string | null;
        actorId: string | null;
        entityType: string;
        entityId: string | null;
        metadata: import("@prisma/client/runtime/client").JsonValue | null;
    })[]>;
    create(dto: CreateInvoiceDto, userId: string): Promise<{
        notes: string | null;
        terms: string | null;
        cancelledAt: Date | null;
        cancellationReason: string | null;
        updatedAt: Date;
        createdBy: {
            id: string;
            email: string;
        } | null;
        taxRate: number | null;
        client: {
            id: string;
            name: string;
            contactPerson: string | null;
            email: string | null;
            phone: string | null;
            gstin: string | null;
            industry: {
                id: string;
                name: string;
                label: string;
            } | null;
            billingAddressLines: string[];
        };
        items: {
            id: string;
            description: string;
            project: {
                id: string;
                name: string;
                projectCode: string;
            } | null;
            quantity: number;
            unitRate: number;
            discount: number;
            taxRate: number;
            lineSubtotal: number;
            lineTax: number;
            lineTotal: number;
        }[];
        payments: {
            paymentId: string;
            paymentNo: string;
            paymentDate: string;
            method: import("../../../generated/prisma/enums").InvoicePaymentMethod;
            referenceNo: string | null;
            status: import("../../../generated/prisma/enums").InvoicePaymentStatus;
            paymentAmount: number;
            amountApplied: number;
        }[];
        timeline: TimelineEvent[];
        id: string;
        invoiceNo: string;
        projects: {
            id: string;
            name: string;
        }[];
        invoiceDate: string;
        dueDate: string;
        status: InvoiceStatus;
        subtotal: number;
        discountTotal: number;
        taxTotal: number;
        grandTotal: number;
        amountPaid: number;
        balanceDue: number;
        daysOverdue: number;
        sentAt: Date | null;
        paidAt: Date | null;
        createdAt: Date;
    }>;
    update(idOrNo: string, dto: UpdateInvoiceDto, userId: string): Promise<{
        notes: string | null;
        terms: string | null;
        cancelledAt: Date | null;
        cancellationReason: string | null;
        updatedAt: Date;
        createdBy: {
            id: string;
            email: string;
        } | null;
        taxRate: number | null;
        client: {
            id: string;
            name: string;
            contactPerson: string | null;
            email: string | null;
            phone: string | null;
            gstin: string | null;
            industry: {
                id: string;
                name: string;
                label: string;
            } | null;
            billingAddressLines: string[];
        };
        items: {
            id: string;
            description: string;
            project: {
                id: string;
                name: string;
                projectCode: string;
            } | null;
            quantity: number;
            unitRate: number;
            discount: number;
            taxRate: number;
            lineSubtotal: number;
            lineTax: number;
            lineTotal: number;
        }[];
        payments: {
            paymentId: string;
            paymentNo: string;
            paymentDate: string;
            method: import("../../../generated/prisma/enums").InvoicePaymentMethod;
            referenceNo: string | null;
            status: import("../../../generated/prisma/enums").InvoicePaymentStatus;
            paymentAmount: number;
            amountApplied: number;
        }[];
        timeline: TimelineEvent[];
        id: string;
        invoiceNo: string;
        projects: {
            id: string;
            name: string;
        }[];
        invoiceDate: string;
        dueDate: string;
        status: InvoiceStatus;
        subtotal: number;
        discountTotal: number;
        taxTotal: number;
        grandTotal: number;
        amountPaid: number;
        balanceDue: number;
        daysOverdue: number;
        sentAt: Date | null;
        paidAt: Date | null;
        createdAt: Date;
    }>;
    send(idOrNo: string, userId: string): Promise<{
        resent: boolean;
        invoice: {
            notes: string | null;
            terms: string | null;
            cancelledAt: Date | null;
            cancellationReason: string | null;
            updatedAt: Date;
            createdBy: {
                id: string;
                email: string;
            } | null;
            taxRate: number | null;
            client: {
                id: string;
                name: string;
                contactPerson: string | null;
                email: string | null;
                phone: string | null;
                gstin: string | null;
                industry: {
                    id: string;
                    name: string;
                    label: string;
                } | null;
                billingAddressLines: string[];
            };
            items: {
                id: string;
                description: string;
                project: {
                    id: string;
                    name: string;
                    projectCode: string;
                } | null;
                quantity: number;
                unitRate: number;
                discount: number;
                taxRate: number;
                lineSubtotal: number;
                lineTax: number;
                lineTotal: number;
            }[];
            payments: {
                paymentId: string;
                paymentNo: string;
                paymentDate: string;
                method: import("../../../generated/prisma/enums").InvoicePaymentMethod;
                referenceNo: string | null;
                status: import("../../../generated/prisma/enums").InvoicePaymentStatus;
                paymentAmount: number;
                amountApplied: number;
            }[];
            timeline: TimelineEvent[];
            id: string;
            invoiceNo: string;
            projects: {
                id: string;
                name: string;
            }[];
            invoiceDate: string;
            dueDate: string;
            status: InvoiceStatus;
            subtotal: number;
            discountTotal: number;
            taxTotal: number;
            grandTotal: number;
            amountPaid: number;
            balanceDue: number;
            daysOverdue: number;
            sentAt: Date | null;
            paidAt: Date | null;
            createdAt: Date;
        };
    }>;
    cancel(idOrNo: string, reason: string | undefined, userId: string): Promise<{
        notes: string | null;
        terms: string | null;
        cancelledAt: Date | null;
        cancellationReason: string | null;
        updatedAt: Date;
        createdBy: {
            id: string;
            email: string;
        } | null;
        taxRate: number | null;
        client: {
            id: string;
            name: string;
            contactPerson: string | null;
            email: string | null;
            phone: string | null;
            gstin: string | null;
            industry: {
                id: string;
                name: string;
                label: string;
            } | null;
            billingAddressLines: string[];
        };
        items: {
            id: string;
            description: string;
            project: {
                id: string;
                name: string;
                projectCode: string;
            } | null;
            quantity: number;
            unitRate: number;
            discount: number;
            taxRate: number;
            lineSubtotal: number;
            lineTax: number;
            lineTotal: number;
        }[];
        payments: {
            paymentId: string;
            paymentNo: string;
            paymentDate: string;
            method: import("../../../generated/prisma/enums").InvoicePaymentMethod;
            referenceNo: string | null;
            status: import("../../../generated/prisma/enums").InvoicePaymentStatus;
            paymentAmount: number;
            amountApplied: number;
        }[];
        timeline: TimelineEvent[];
        id: string;
        invoiceNo: string;
        projects: {
            id: string;
            name: string;
        }[];
        invoiceDate: string;
        dueDate: string;
        status: InvoiceStatus;
        subtotal: number;
        discountTotal: number;
        taxTotal: number;
        grandTotal: number;
        amountPaid: number;
        balanceDue: number;
        daysOverdue: number;
        sentAt: Date | null;
        paidAt: Date | null;
        createdAt: Date;
    }>;
    remove(idOrNo: string): Promise<{
        id: string;
        invoiceNo: string;
    }>;
    findIdentity(db: BillingDb, idOrNo: string): Promise<{
        id: string;
        invoiceNo: string;
    }>;
    private buildWhere;
    private itemRows;
    private assertDueDate;
    private assertClient;
    private assertProjects;
    private toListItem;
    private toDetail;
    private timeline;
}
