"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillingModule = void 0;
const common_1 = require("@nestjs/common");
const client_industries_controller_1 = require("./clients/client-industries.controller");
const client_industries_service_1 = require("./clients/client-industries.service");
const clients_controller_1 = require("./clients/clients.controller");
const clients_service_1 = require("./clients/clients.service");
const invoice_ledger_service_1 = require("./invoice-ledger.service");
const invoice_pdf_service_1 = require("./invoices/invoice-pdf.service");
const invoices_controller_1 = require("./invoices/invoices.controller");
const invoices_service_1 = require("./invoices/invoices.service");
const payments_controller_1 = require("./payments/payments.controller");
const payments_service_1 = require("./payments/payments.service");
const billing_reports_controller_1 = require("./reports/billing-reports.controller");
const billing_reports_service_1 = require("./reports/billing-reports.service");
let BillingModule = class BillingModule {
};
exports.BillingModule = BillingModule;
exports.BillingModule = BillingModule = __decorate([
    (0, common_1.Module)({
        controllers: [
            clients_controller_1.ClientsController,
            client_industries_controller_1.ClientIndustriesController,
            invoices_controller_1.InvoicesController,
            payments_controller_1.PaymentsController,
            billing_reports_controller_1.BillingReportsController,
        ],
        providers: [
            invoice_ledger_service_1.InvoiceLedgerService,
            clients_service_1.ClientsService,
            client_industries_service_1.ClientIndustriesService,
            invoices_service_1.InvoicesService,
            invoice_pdf_service_1.InvoicePdfService,
            payments_service_1.PaymentsService,
            billing_reports_service_1.BillingReportsService,
        ],
    })
], BillingModule);
//# sourceMappingURL=billing.module.js.map