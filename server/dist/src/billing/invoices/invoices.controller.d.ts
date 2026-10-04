import { StreamableFile } from '@nestjs/common';
import type { Response } from 'express';
import { AuditService } from '../../audit/audit.service';
import type { User } from '../../../generated/prisma/client';
import { CancelInvoiceDto } from './dto/cancel-invoice.dto';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { QueryInvoicesDto } from './dto/query-invoices.dto';
import { UpdateInvoiceDto } from './dto/update-invoice.dto';
import { InvoicePdfService } from './invoice-pdf.service';
import { InvoicesService } from './invoices.service';
export declare class InvoicesController {
    private readonly invoicesService;
    private readonly pdfService;
    private readonly auditService;
    constructor(invoicesService: InvoicesService, pdfService: InvoicePdfService, auditService: AuditService);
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
            status: import("../../../generated/prisma/enums").InvoiceStatus;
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
    export(query: QueryInvoicesDto, res: Response): Promise<string>;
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
        timeline: import("./invoices.service").TimelineEvent[];
        id: string;
        invoiceNo: string;
        projects: {
            id: string;
            name: string;
        }[];
        invoiceDate: string;
        dueDate: string;
        status: import("../../../generated/prisma/enums").InvoiceStatus;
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
    pdf(idOrNo: string, download: string | undefined, res: Response): Promise<StreamableFile>;
    create(dto: CreateInvoiceDto, currentUser: User): Promise<{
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
        timeline: import("./invoices.service").TimelineEvent[];
        id: string;
        invoiceNo: string;
        projects: {
            id: string;
            name: string;
        }[];
        invoiceDate: string;
        dueDate: string;
        status: import("../../../generated/prisma/enums").InvoiceStatus;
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
    update(idOrNo: string, dto: UpdateInvoiceDto, currentUser: User): Promise<{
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
        timeline: import("./invoices.service").TimelineEvent[];
        id: string;
        invoiceNo: string;
        projects: {
            id: string;
            name: string;
        }[];
        invoiceDate: string;
        dueDate: string;
        status: import("../../../generated/prisma/enums").InvoiceStatus;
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
    send(idOrNo: string, currentUser: User): Promise<{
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
        timeline: import("./invoices.service").TimelineEvent[];
        id: string;
        invoiceNo: string;
        projects: {
            id: string;
            name: string;
        }[];
        invoiceDate: string;
        dueDate: string;
        status: import("../../../generated/prisma/enums").InvoiceStatus;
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
    cancel(idOrNo: string, dto: CancelInvoiceDto, currentUser: User): Promise<{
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
        timeline: import("./invoices.service").TimelineEvent[];
        id: string;
        invoiceNo: string;
        projects: {
            id: string;
            name: string;
        }[];
        invoiceDate: string;
        dueDate: string;
        status: import("../../../generated/prisma/enums").InvoiceStatus;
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
    remove(idOrNo: string, currentUser: User): Promise<{
        message: string;
    }>;
}
