import type { InvoicesService } from './invoices.service';
type InvoiceDetail = Awaited<ReturnType<InvoicesService['get']>>;
export declare class InvoicePdfService {
    render(invoice: InvoiceDetail): Promise<Buffer>;
}
export {};
