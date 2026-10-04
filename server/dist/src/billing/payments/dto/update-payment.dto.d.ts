import { InvoicePaymentMethod, InvoicePaymentStatus } from '../../../../generated/prisma/client';
import { PaymentAllocationDto } from './create-payment.dto';
export declare class UpdatePaymentDto {
    paymentDate?: string;
    amount?: number;
    method?: InvoicePaymentMethod;
    status?: InvoicePaymentStatus;
    referenceNo?: string;
    notes?: string;
    allocations?: PaymentAllocationDto[];
}
