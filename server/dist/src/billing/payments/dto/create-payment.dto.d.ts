import { InvoicePaymentMethod } from '../../../../generated/prisma/client';
export declare class PaymentAllocationDto {
    invoiceId: string;
    amount: number;
}
export declare class CreatePaymentDto {
    clientId: string;
    paymentDate: string;
    amount: number;
    method: InvoicePaymentMethod;
    status?: 'PENDING' | 'COMPLETED';
    referenceNo?: string;
    notes?: string;
    allocations?: PaymentAllocationDto[];
    autoAllocate?: boolean;
}
