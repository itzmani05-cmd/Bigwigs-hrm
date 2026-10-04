import { Module } from '@nestjs/common';
import { ClientIndustriesController } from './clients/client-industries.controller';
import { ClientIndustriesService } from './clients/client-industries.service';
import { ClientsController } from './clients/clients.controller';
import { ClientsService } from './clients/clients.service';
import { InvoiceLedgerService } from './invoice-ledger.service';
import { InvoicePdfService } from './invoices/invoice-pdf.service';
import { InvoicesController } from './invoices/invoices.controller';
import { InvoicesService } from './invoices/invoices.service';
import { PaymentsController } from './payments/payments.controller';
import { PaymentsService } from './payments/payments.service';
import { BillingReportsController } from './reports/billing-reports.controller';
import { BillingReportsService } from './reports/billing-reports.service';

/** Invoice & Billing: clients, invoices, payments and billing reports. */
@Module({
  controllers: [
    ClientsController,
    ClientIndustriesController,
    InvoicesController,
    PaymentsController,
    BillingReportsController,
  ],
  providers: [
    InvoiceLedgerService,
    ClientsService,
    ClientIndustriesService,
    InvoicesService,
    InvoicePdfService,
    PaymentsService,
    BillingReportsService,
  ],
})
export class BillingModule {}
