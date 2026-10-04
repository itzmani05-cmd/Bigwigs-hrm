export declare class InvoiceItemDto {
    description: string;
    projectId?: string | null;
    quantity: number;
    unitRate: number;
    discount?: number;
    taxRate?: number;
}
export declare class CreateInvoiceDto {
    clientId: string;
    invoiceDate: string;
    dueDate: string;
    items: InvoiceItemDto[];
    notes?: string;
    terms?: string;
    send?: boolean;
}
