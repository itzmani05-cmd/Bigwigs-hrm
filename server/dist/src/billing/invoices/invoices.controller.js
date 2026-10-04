"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvoicesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const audit_service_1 = require("../../audit/audit.service");
const current_user_decorator_1 = require("../../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../../auth/jwt-auth.guard");
const permissions_guard_1 = require("../../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../../rbac/require-permissions.decorator");
const billing_util_1 = require("../billing.util");
const cancel_invoice_dto_1 = require("./dto/cancel-invoice.dto");
const create_invoice_dto_1 = require("./dto/create-invoice.dto");
const query_invoices_dto_1 = require("./dto/query-invoices.dto");
const update_invoice_dto_1 = require("./dto/update-invoice.dto");
const invoice_pdf_service_1 = require("./invoice-pdf.service");
const invoices_service_1 = require("./invoices.service");
let InvoicesController = class InvoicesController {
    invoicesService;
    pdfService;
    auditService;
    constructor(invoicesService, pdfService, auditService) {
        this.invoicesService = invoicesService;
        this.pdfService = pdfService;
        this.auditService = auditService;
    }
    list(query) {
        return this.invoicesService.list(query);
    }
    async export(query, res) {
        const csv = await this.invoicesService.exportCsv(query);
        res.setHeader('Content-Type', 'text/csv; charset=utf-8');
        res.setHeader('Content-Disposition', `attachment; filename="invoices-${(0, billing_util_1.todayKey)()}.csv"`);
        return csv;
    }
    get(idOrNo) {
        return this.invoicesService.get(idOrNo);
    }
    activity(idOrNo) {
        return this.invoicesService.activity(idOrNo);
    }
    async pdf(idOrNo, download, res) {
        const invoice = await this.invoicesService.get(idOrNo);
        const buffer = await this.pdfService.render(invoice);
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `${download === 'true' ? 'attachment' : 'inline'}; filename="${invoice.invoiceNo}.pdf"`);
        return new common_1.StreamableFile(buffer);
    }
    async create(dto, currentUser) {
        const invoice = await this.invoicesService.create(dto, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'INVOICE_CREATED',
            entityType: 'Invoice',
            entityId: invoice.id,
            metadata: {
                invoiceNo: invoice.invoiceNo,
                clientId: invoice.client.id,
                grandTotal: invoice.grandTotal,
                status: invoice.status,
            },
        });
        return invoice;
    }
    async update(idOrNo, dto, currentUser) {
        const invoice = await this.invoicesService.update(idOrNo, dto, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'INVOICE_UPDATED',
            entityType: 'Invoice',
            entityId: invoice.id,
            metadata: {
                invoiceNo: invoice.invoiceNo,
                fields: Object.keys(dto),
                grandTotal: invoice.grandTotal,
            },
        });
        return invoice;
    }
    async send(idOrNo, currentUser) {
        const { invoice, resent } = await this.invoicesService.send(idOrNo, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: resent ? 'INVOICE_RESENT' : 'INVOICE_SENT',
            entityType: 'Invoice',
            entityId: invoice.id,
            metadata: { invoiceNo: invoice.invoiceNo },
        });
        return invoice;
    }
    async cancel(idOrNo, dto, currentUser) {
        const invoice = await this.invoicesService.cancel(idOrNo, dto.reason, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'INVOICE_CANCELLED',
            entityType: 'Invoice',
            entityId: invoice.id,
            metadata: { invoiceNo: invoice.invoiceNo, reason: dto.reason },
        });
        return invoice;
    }
    async remove(idOrNo, currentUser) {
        const invoice = await this.invoicesService.remove(idOrNo);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'INVOICE_DELETED',
            entityType: 'Invoice',
            entityId: invoice.id,
            metadata: { invoiceNo: invoice.invoiceNo },
        });
        return { message: 'Invoice deleted' };
    }
};
exports.InvoicesController = InvoicesController;
__decorate([
    (0, common_1.Get)(),
    (0, require_permissions_decorator_1.RequirePermissions)('invoices:read'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_invoices_dto_1.QueryInvoicesDto]),
    __metadata("design:returntype", void 0)
], InvoicesController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('export'),
    (0, require_permissions_decorator_1.RequirePermissions)('invoices:read'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_invoices_dto_1.QueryInvoicesDto, Object]),
    __metadata("design:returntype", Promise)
], InvoicesController.prototype, "export", null);
__decorate([
    (0, common_1.Get)(':idOrNo'),
    (0, require_permissions_decorator_1.RequirePermissions)('invoices:read'),
    __param(0, (0, common_1.Param)('idOrNo')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], InvoicesController.prototype, "get", null);
__decorate([
    (0, common_1.Get)(':idOrNo/activity'),
    (0, require_permissions_decorator_1.RequirePermissions)('invoices:read'),
    __param(0, (0, common_1.Param)('idOrNo')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], InvoicesController.prototype, "activity", null);
__decorate([
    (0, common_1.Get)(':idOrNo/pdf'),
    (0, require_permissions_decorator_1.RequirePermissions)('invoices:read'),
    __param(0, (0, common_1.Param)('idOrNo')),
    __param(1, (0, common_1.Query)('download')),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], InvoicesController.prototype, "pdf", null);
__decorate([
    (0, common_1.Post)(),
    (0, require_permissions_decorator_1.RequirePermissions)('invoices:create'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_invoice_dto_1.CreateInvoiceDto, Object]),
    __metadata("design:returntype", Promise)
], InvoicesController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':idOrNo'),
    (0, require_permissions_decorator_1.RequirePermissions)('invoices:update'),
    __param(0, (0, common_1.Param)('idOrNo')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_invoice_dto_1.UpdateInvoiceDto, Object]),
    __metadata("design:returntype", Promise)
], InvoicesController.prototype, "update", null);
__decorate([
    (0, common_1.Post)(':idOrNo/send'),
    (0, require_permissions_decorator_1.RequirePermissions)('invoices:send'),
    __param(0, (0, common_1.Param)('idOrNo')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], InvoicesController.prototype, "send", null);
__decorate([
    (0, common_1.Post)(':idOrNo/cancel'),
    (0, require_permissions_decorator_1.RequirePermissions)('invoices:cancel'),
    __param(0, (0, common_1.Param)('idOrNo')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, cancel_invoice_dto_1.CancelInvoiceDto, Object]),
    __metadata("design:returntype", Promise)
], InvoicesController.prototype, "cancel", null);
__decorate([
    (0, common_1.Delete)(':idOrNo'),
    (0, require_permissions_decorator_1.RequirePermissions)('invoices:delete'),
    __param(0, (0, common_1.Param)('idOrNo')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], InvoicesController.prototype, "remove", null);
exports.InvoicesController = InvoicesController = __decorate([
    (0, swagger_1.ApiTags)('billing-invoices'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)('invoices'),
    __metadata("design:paramtypes", [invoices_service_1.InvoicesService,
        invoice_pdf_service_1.InvoicePdfService,
        audit_service_1.AuditService])
], InvoicesController);
//# sourceMappingURL=invoices.controller.js.map