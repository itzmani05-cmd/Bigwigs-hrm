import { InvoiceStatus } from '../../../../generated/prisma/client';
export declare const GROUP_BY_VALUES: readonly ["day", "week", "month", "quarter"];
export declare class QueryBillingReportDto {
    from?: string;
    to?: string;
    clientId?: string;
    projectId?: string;
    status?: InvoiceStatus;
    groupBy?: (typeof GROUP_BY_VALUES)[number];
    limit?: number;
}
export declare const EXPORT_TYPES: readonly ["clients", "projects", "trend", "aging"];
export declare class ExportBillingReportDto extends QueryBillingReportDto {
    type: (typeof EXPORT_TYPES)[number];
}
export declare class QueryUpcomingDuesDto {
    days?: number;
    limit?: number;
    clientId?: string;
}
