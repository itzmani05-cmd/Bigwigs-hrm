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
exports.ClientIndustriesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const audit_service_1 = require("../../audit/audit.service");
const current_user_decorator_1 = require("../../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../../auth/jwt-auth.guard");
const permissions_guard_1 = require("../../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../../rbac/require-permissions.decorator");
const client_industries_service_1 = require("./client-industries.service");
const client_industry_dto_1 = require("./dto/client-industry.dto");
let ClientIndustriesController = class ClientIndustriesController {
    industriesService;
    auditService;
    constructor(industriesService, auditService) {
        this.industriesService = industriesService;
        this.auditService = auditService;
    }
    list(includeInactive) {
        return this.industriesService.list(includeInactive);
    }
    async create(dto, currentUser) {
        const industry = await this.industriesService.create(dto);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'CLIENT_INDUSTRY_CREATED',
            entityType: 'ClientIndustry',
            entityId: industry.id,
        });
        return industry;
    }
    async update(id, dto, currentUser) {
        const industry = await this.industriesService.update(id, dto);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'CLIENT_INDUSTRY_UPDATED',
            entityType: 'ClientIndustry',
            entityId: id,
        });
        return industry;
    }
    async remove(id, currentUser) {
        await this.industriesService.remove(id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'CLIENT_INDUSTRY_DELETED',
            entityType: 'ClientIndustry',
            entityId: id,
        });
        return { message: 'Industry deleted' };
    }
};
exports.ClientIndustriesController = ClientIndustriesController;
__decorate([
    (0, common_1.Get)(),
    (0, require_permissions_decorator_1.RequirePermissions)('clients:read'),
    __param(0, (0, common_1.Query)('includeInactive', new common_1.ParseBoolPipe({ optional: true }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Boolean]),
    __metadata("design:returntype", void 0)
], ClientIndustriesController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    (0, require_permissions_decorator_1.RequirePermissions)('client-industries:manage'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [client_industry_dto_1.CreateClientIndustryDto, Object]),
    __metadata("design:returntype", Promise)
], ClientIndustriesController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, require_permissions_decorator_1.RequirePermissions)('client-industries:manage'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, client_industry_dto_1.UpdateClientIndustryDto, Object]),
    __metadata("design:returntype", Promise)
], ClientIndustriesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, require_permissions_decorator_1.RequirePermissions)('client-industries:manage'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ClientIndustriesController.prototype, "remove", null);
exports.ClientIndustriesController = ClientIndustriesController = __decorate([
    (0, swagger_1.ApiTags)('billing-clients'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)('client-industries'),
    __metadata("design:paramtypes", [client_industries_service_1.ClientIndustriesService,
        audit_service_1.AuditService])
], ClientIndustriesController);
//# sourceMappingURL=client-industries.controller.js.map