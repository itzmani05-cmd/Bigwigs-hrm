import type { Response } from 'express';
import { AuditService } from '../../audit/audit.service';
import type { User } from '../../../generated/prisma/client';
import { BillingReportsService } from './billing-reports.service';
import { ExportBillingReportDto, QueryBillingReportDto, QueryUpcomingDuesDto } from './dto/query-billing-report.dto';
export declare class BillingReportsController {
    private readonly reportsService;
    private readonly auditService;
    constructor(reportsService: BillingReportsService, auditService: AuditService);
    overview(): Promise<{
        summary: {
            range: import("./billing-aggregates").DateRange;
            previousRange: import("./billing-aggregates").DateRange;
            totalInvoiced: {
                count: number;
                previousCount: number;
                value: number;
                previous: number;
                changePct: number;
            };
            totalPaid: {
                count: number;
                value: number;
                previous: number;
                changePct: number;
            };
            clientsPaid: {
                value: number;
                previous: number;
                changePct: number;
            };
            outstanding: {
                value: number;
                count: number;
            };
            overdue: {
                value: number;
                count: number;
            };
            clients: {
                active: number;
                new: {
                    value: number;
                    previous: number;
                    changePct: number;
                };
            };
        };
        revenueTrend: {
            range: import("./billing-aggregates").DateRange;
            groupBy: "month" | "day" | "week" | "quarter";
            items: {
                period: string;
                label: string;
                invoiced: number;
                paid: number;
            }[];
        };
        statusBreakdown: {
            total: number;
            items: {
                status: import("../../../generated/prisma/enums").InvoiceStatus;
                count: number;
                amount: number;
                pct: number;
            }[];
            range: import("./billing-aggregates").DateRange;
        };
        upcomingDues: {
            id: string;
            invoiceNo: string;
            client: {
                id: string;
                name: string;
            };
            status: import("../../../generated/prisma/enums").InvoiceStatus;
            dueDate: string;
            daysLeft: number;
            balanceDue: number;
        }[];
        recentInvoices: {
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
        overdueInvoices: {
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
        recentPayments: {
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
        hasInvoices: boolean;
    }>;
    summary(query: QueryBillingReportDto): Promise<{
        range: import("./billing-aggregates").DateRange;
        previousRange: import("./billing-aggregates").DateRange;
        totalInvoiced: {
            count: number;
            previousCount: number;
            value: number;
            previous: number;
            changePct: number;
        };
        totalPaid: {
            count: number;
            value: number;
            previous: number;
            changePct: number;
        };
        clientsPaid: {
            value: number;
            previous: number;
            changePct: number;
        };
        outstanding: {
            value: number;
            count: number;
        };
        overdue: {
            value: number;
            count: number;
        };
        clients: {
            active: number;
            new: {
                value: number;
                previous: number;
                changePct: number;
            };
        };
    }>;
    trend(query: QueryBillingReportDto): Promise<{
        range: import("./billing-aggregates").DateRange;
        groupBy: "month" | "day" | "week" | "quarter";
        items: {
            period: string;
            label: string;
            invoiced: number;
            paid: number;
        }[];
    }>;
    statusBreakdown(query: QueryBillingReportDto): Promise<{
        total: number;
        items: {
            status: import("../../../generated/prisma/enums").InvoiceStatus;
            count: number;
            amount: number;
            pct: number;
        }[];
        range: import("./billing-aggregates").DateRange;
    }>;
    byClient(query: QueryBillingReportDto): Promise<{
        range: import("./billing-aggregates").DateRange;
        items: import("./billing-aggregates").RevenueRow[];
    }>;
    byProject(query: QueryBillingReportDto): Promise<{
        range: import("./billing-aggregates").DateRange;
        items: import("./billing-aggregates").RevenueRow[];
    }>;
    aging(query: QueryBillingReportDto): Promise<{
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
    }>;
    upcomingDues(query: QueryUpcomingDuesDto): Promise<{
        id: string;
        invoiceNo: string;
        client: {
            id: string;
            name: string;
        };
        status: import("../../../generated/prisma/enums").InvoiceStatus;
        dueDate: string;
        daysLeft: number;
        balanceDue: number;
    }[]>;
    export(query: ExportBillingReportDto, currentUser: User, res: Response): Promise<string>;
}
