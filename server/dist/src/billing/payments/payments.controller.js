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
exports.PaymentsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const audit_service_1 = require("../../audit/audit.service");
const current_user_decorator_1 = require("../../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../../auth/jwt-auth.guard");
const permissions_guard_1 = require("../../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../../rbac/require-permissions.decorator");
const billing_util_1 = require("../billing.util");
const create_payment_dto_1 = require("./dto/create-payment.dto");
const query_payments_dto_1 = require("./dto/query-payments.dto");
const update_payment_dto_1 = require("./dto/update-payment.dto");
const payments_service_1 = require("./payments.service");
const STATUS_ACTION = {
    COMPLETED: 'PAYMENT_COMPLETED',
    FAILED: 'PAYMENT_FAILED',
    REVERSED: 'PAYMENT_REVERSED',
};
let PaymentsController = class PaymentsController {
    paymentsService;
    auditService;
    constructor(paymentsService, auditService) {
        this.paymentsService = paymentsService;
        this.auditService = auditService;
    }
    list(query) {
        return this.paymentsService.list(query);
    }
    async export(query, res) {
        const csv = await this.paymentsService.exportCsv(query);
        res.setHeader('Content-Type', 'text/csv; charset=utf-8');
        res.setHeader('Content-Disposition', `attachment; filename="payments-${(0, billing_util_1.todayKey)()}.csv"`);
        return csv;
    }
    openInvoices(clientId) {
        return this.paymentsService.openInvoices(clientId);
    }
    get(idOrNo) {
        return this.paymentsService.get(idOrNo);
    }
    async create(dto, currentUser) {
        const payment = await this.paymentsService.create(dto, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'PAYMENT_RECORDED',
            entityType: 'Payment',
            entityId: payment.id,
            metadata: {
                paymentNo: payment.paymentNo,
                clientId: payment.client.id,
                amount: payment.amount,
                status: payment.status,
                invoices: payment.allocations.map((a) => ({
                    invoiceNo: a.invoiceNo,
                    amountApplied: a.amountApplied,
                })),
            },
        });
        return payment;
    }
    async update(idOrNo, dto, currentUser) {
        const { payment, previousStatus, status } = await this.paymentsService.update(idOrNo, dto);
        await this.auditService.log({
            actorId: currentUser.id,
            action: status !== previousStatus
                ? (STATUS_ACTION[status] ?? 'PAYMENT_UPDATED')
                : 'PAYMENT_UPDATED',
            entityType: 'Payment',
            entityId: payment.id,
            metadata: {
                paymentNo: payment.paymentNo,
                fields: Object.keys(dto),
                previousStatus,
                status,
                amount: payment.amount,
            },
        });
        return payment;
    }
    async remove(idOrNo, currentUser) {
        const payment = await this.paymentsService.remove(idOrNo);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'PAYMENT_DELETED',
            entityType: 'Payment',
            entityId: payment.id,
            metadata: { paymentNo: payment.paymentNo },
        });
        return { message: 'Payment deleted' };
    }
};
exports.PaymentsController = PaymentsController;
__decorate([
    (0, common_1.Get)(),
    (0, require_permissions_decorator_1.RequirePermissions)('payments:read'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_payments_dto_1.QueryPaymentsDto]),
    __metadata("design:returntype", void 0)
], PaymentsController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('export'),
    (0, require_permissions_decorator_1.RequirePermissions)('payments:read'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_payments_dto_1.QueryPaymentsDto, Object]),
    __metadata("design:returntype", Promise)
], PaymentsController.prototype, "export", null);
__decorate([
    (0, common_1.Get)('open-invoices/:clientId'),
    (0, require_permissions_decorator_1.RequirePermissions)('payments:create'),
    __param(0, (0, common_1.Param)('clientId', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PaymentsController.prototype, "openInvoices", null);
__decorate([
    (0, common_1.Get)(':idOrNo'),
    (0, require_permissions_decorator_1.RequirePermissions)('payments:read'),
    __param(0, (0, common_1.Param)('idOrNo')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PaymentsController.prototype, "get", null);
__decorate([
    (0, common_1.Post)(),
    (0, require_permissions_decorator_1.RequirePermissions)('payments:create'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_payment_dto_1.CreatePaymentDto, Object]),
    __metadata("design:returntype", Promise)
], PaymentsController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':idOrNo'),
    (0, require_permissions_decorator_1.RequirePermissions)('payments:update'),
    __param(0, (0, common_1.Param)('idOrNo')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_payment_dto_1.UpdatePaymentDto, Object]),
    __metadata("design:returntype", Promise)
], PaymentsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':idOrNo'),
    (0, require_permissions_decorator_1.RequirePermissions)('payments:delete'),
    __param(0, (0, common_1.Param)('idOrNo')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PaymentsController.prototype, "remove", null);
exports.PaymentsController = PaymentsController = __decorate([
    (0, swagger_1.ApiTags)('billing-payments'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)('payments'),
    __metadata("design:paramtypes", [payments_service_1.PaymentsService,
        audit_service_1.AuditService])
], PaymentsController);
//# sourceMappingURL=payments.controller.js.map