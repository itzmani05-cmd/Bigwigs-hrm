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
exports.BillingReportsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const audit_service_1 = require("../../audit/audit.service");
const current_user_decorator_1 = require("../../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../../auth/jwt-auth.guard");
const permissions_guard_1 = require("../../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../../rbac/require-permissions.decorator");
const billing_util_1 = require("../billing.util");
const billing_reports_service_1 = require("./billing-reports.service");
const query_billing_report_dto_1 = require("./dto/query-billing-report.dto");
let BillingReportsController = class BillingReportsController {
    reportsService;
    auditService;
    constructor(reportsService, auditService) {
        this.reportsService = reportsService;
        this.auditService = auditService;
    }
    overview() {
        return this.reportsService.overview();
    }
    summary(query) {
        return this.reportsService.summary(query);
    }
    trend(query) {
        return this.reportsService.trend(query);
    }
    statusBreakdown(query) {
        return this.reportsService.statusBreakdown(query);
    }
    byClient(query) {
        return this.reportsService.byClient(query);
    }
    byProject(query) {
        return this.reportsService.byProject(query);
    }
    aging(query) {
        return this.reportsService.aging(query);
    }
    upcomingDues(query) {
        return this.reportsService.upcomingDues(query);
    }
    async export(query, currentUser, res) {
        const csv = await this.reportsService.exportCsv(query);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'BILLING_REPORT_EXPORTED',
            entityType: 'BillingReport',
            metadata: { ...query },
        });
        res.setHeader('Content-Type', 'text/csv; charset=utf-8');
        res.setHeader('Content-Disposition', `attachment; filename="billing-${query.type}-${(0, billing_util_1.todayKey)()}.csv"`);
        return csv;
    }
};
exports.BillingReportsController = BillingReportsController;
__decorate([
    (0, common_1.Get)('overview'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], BillingReportsController.prototype, "overview", null);
__decorate([
    (0, common_1.Get)('summary'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_billing_report_dto_1.QueryBillingReportDto]),
    __metadata("design:returntype", void 0)
], BillingReportsController.prototype, "summary", null);
__decorate([
    (0, common_1.Get)('revenue-trend'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_billing_report_dto_1.QueryBillingReportDto]),
    __metadata("design:returntype", void 0)
], BillingReportsController.prototype, "trend", null);
__decorate([
    (0, common_1.Get)('status-breakdown'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_billing_report_dto_1.QueryBillingReportDto]),
    __metadata("design:returntype", void 0)
], BillingReportsController.prototype, "statusBreakdown", null);
__decorate([
    (0, common_1.Get)('revenue-by-client'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_billing_report_dto_1.QueryBillingReportDto]),
    __metadata("design:returntype", void 0)
], BillingReportsController.prototype, "byClient", null);
__decorate([
    (0, common_1.Get)('revenue-by-project'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_billing_report_dto_1.QueryBillingReportDto]),
    __metadata("design:returntype", void 0)
], BillingReportsController.prototype, "byProject", null);
__decorate([
    (0, common_1.Get)('aging'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_billing_report_dto_1.QueryBillingReportDto]),
    __metadata("design:returntype", void 0)
], BillingReportsController.prototype, "aging", null);
__decorate([
    (0, common_1.Get)('upcoming-dues'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_billing_report_dto_1.QueryUpcomingDuesDto]),
    __metadata("design:returntype", void 0)
], BillingReportsController.prototype, "upcomingDues", null);
__decorate([
    (0, common_1.Get)('export'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_billing_report_dto_1.ExportBillingReportDto, Object, Object]),
    __metadata("design:returntype", Promise)
], BillingReportsController.prototype, "export", null);
exports.BillingReportsController = BillingReportsController = __decorate([
    (0, swagger_1.ApiTags)('billing-reports'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, require_permissions_decorator_1.RequirePermissions)('billing-reports:read'),
    (0, common_1.Controller)('billing/reports'),
    __metadata("design:paramtypes", [billing_reports_service_1.BillingReportsService,
        audit_service_1.AuditService])
], BillingReportsController);
//# sourceMappingURL=billing-reports.controller.js.map