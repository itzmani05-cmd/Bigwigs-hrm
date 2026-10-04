import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto';
import { InvoicePaymentMethod, InvoicePaymentStatus } from '../../../../generated/prisma/client';
export declare const PAYMENT_SORT_FIELDS: readonly ["paymentDate", "amount", "paymentNo", "createdAt"];
export declare class QueryPaymentsDto extends PaginationQueryDto {
    status?: InvoicePaymentStatus;
    method?: InvoicePaymentMethod;
    clientId?: string;
    invoiceId?: string;
    from?: string;
    to?: string;
    sortBy?: (typeof PAYMENT_SORT_FIELDS)[number];
    sortOrder?: 'asc' | 'desc';
}
