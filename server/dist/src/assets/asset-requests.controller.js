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
exports.MyAssetsController = exports.AssetRequestsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const audit_service_1 = require("../audit/audit.service");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permissions_guard_1 = require("../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../rbac/require-permissions.decorator");
const asset_requests_service_1 = require("./asset-requests.service");
const asset_requests_dto_1 = require("./dto/asset-requests.dto");
let AssetRequestsController = class AssetRequestsController {
    requestsService;
    auditService;
    constructor(requestsService, auditService) {
        this.requestsService = requestsService;
        this.auditService = auditService;
    }
    list(query) {
        return this.requestsService.list(query);
    }
    async approve(id, dto, currentUser) {
        const request = await this.requestsService.approve(id, dto.comments, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'ASSET_REQUEST_APPROVED',
            entityType: 'AssetRequest',
            entityId: id,
            metadata: {
                requestType: request.requestType,
                assetId: request.asset?.id,
            },
        });
        return request;
    }
    async reject(id, dto, currentUser) {
        const request = await this.requestsService.reject(id, dto.comments, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'ASSET_REQUEST_REJECTED',
            entityType: 'AssetRequest',
            entityId: id,
        });
        return request;
    }
};
exports.AssetRequestsController = AssetRequestsController;
__decorate([
    (0, common_1.Get)(),
    (0, require_permissions_decorator_1.RequirePermissions)('asset-requests:review'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [asset_requests_dto_1.QueryAssetRequestsDto]),
    __metadata("design:returntype", void 0)
], AssetRequestsController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(':id/approve'),
    (0, require_permissions_decorator_1.RequirePermissions)('asset-requests:review'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, asset_requests_dto_1.ReviewAssetRequestDto, Object]),
    __metadata("design:returntype", Promise)
], AssetRequestsController.prototype, "approve", null);
__decorate([
    (0, common_1.Post)(':id/reject'),
    (0, require_permissions_decorator_1.RequirePermissions)('asset-requests:review'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, asset_requests_dto_1.ReviewAssetRequestDto, Object]),
    __metadata("design:returntype", Promise)
], AssetRequestsController.prototype, "reject", null);
exports.AssetRequestsController = AssetRequestsController = __decorate([
    (0, swagger_1.ApiTags)('asset-requests'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)('asset-requests'),
    __metadata("design:paramtypes", [asset_requests_service_1.AssetRequestsService,
        audit_service_1.AuditService])
], AssetRequestsController);
let MyAssetsController = class MyAssetsController {
    requestsService;
    constructor(requestsService) {
        this.requestsService = requestsService;
    }
    overview(currentUser) {
        return this.requestsService.myOverview(currentUser.id);
    }
    createRequest(dto, currentUser) {
        return this.requestsService.createRequest(currentUser.id, dto);
    }
    cancelRequest(id, currentUser) {
        return this.requestsService.cancelRequest(currentUser.id, id);
    }
};
exports.MyAssetsController = MyAssetsController;
__decorate([
    (0, common_1.Get)(),
    (0, require_permissions_decorator_1.RequirePermissions)('my-assets:read'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], MyAssetsController.prototype, "overview", null);
__decorate([
    (0, common_1.Post)('requests'),
    (0, require_permissions_decorator_1.RequirePermissions)('my-assets:request'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [asset_requests_dto_1.CreateAssetRequestDto, Object]),
    __metadata("design:returntype", void 0)
], MyAssetsController.prototype, "createRequest", null);
__decorate([
    (0, common_1.Post)('requests/:id/cancel'),
    (0, require_permissions_decorator_1.RequirePermissions)('my-assets:request'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], MyAssetsController.prototype, "cancelRequest", null);
exports.MyAssetsController = MyAssetsController = __decorate([
    (0, swagger_1.ApiTags)('my-assets'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)('my-assets'),
    __metadata("design:paramtypes", [asset_requests_service_1.AssetRequestsService])
], MyAssetsController);
//# sourceMappingURL=asset-requests.controller.js.map