import { type OnModuleInit } from '@nestjs/common';
import type { InvoicesService } from './invoices.service';
type InvoiceDetail = Awaited<ReturnType<InvoicesService['get']>>;
export declare class InvoicePdfService implements OnModuleInit {
    private readonly logger;
    onModuleInit(): void;
    render(invoice: InvoiceDetail): Promise<Buffer>;
}
export {};
