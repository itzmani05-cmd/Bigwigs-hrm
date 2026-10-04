import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto';
import { InvoiceStatus } from '../../../../generated/prisma/client';
export declare const INVOICE_SORT_FIELDS: readonly ["invoiceDate", "dueDate", "invoiceNo", "grandTotal", "createdAt"];
export declare class QueryInvoicesDto extends PaginationQueryDto {
    status?: InvoiceStatus;
    clientId?: string;
    projectId?: string;
    from?: string;
    to?: string;
    dueFrom?: string;
    dueTo?: string;
    sortBy?: (typeof INVOICE_SORT_FIELDS)[number];
    sortOrder?: 'asc' | 'desc';
}
