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
exports.AssetsController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const swagger_1 = require("@nestjs/swagger");
const audit_service_1 = require("../audit/audit.service");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permissions_guard_1 = require("../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../rbac/require-permissions.decorator");
const multer_exception_filter_1 = require("../tasks/multer-exception.filter");
const task_attachments_storage_1 = require("../tasks/task-attachments.storage");
const assets_service_1 = require("./assets.service");
const asset_actions_dto_1 = require("./dto/asset-actions.dto");
const create_asset_dto_1 = require("./dto/create-asset.dto");
const query_assets_dto_1 = require("./dto/query-assets.dto");
const update_asset_dto_1 = require("./dto/update-asset.dto");
let AssetsController = class AssetsController {
    assetsService;
    auditService;
    constructor(assetsService, auditService) {
        this.assetsService = assetsService;
        this.auditService = auditService;
    }
    list(query) {
        return this.assetsService.list(query);
    }
    filters() {
        return this.assetsService.filters();
    }
    assignableEmployees(search) {
        return this.assetsService.assignableEmployees(search);
    }
    async downloadDocument(documentId, res) {
        const { document, filePath } = await this.assetsService.getDocumentForDownload(documentId);
        res.download(filePath, document.documentName);
    }
    async removeDocument(documentId, currentUser) {
        const document = await this.assetsService.removeDocument(documentId);
        await this.log(currentUser, 'ASSET_DOCUMENT_DELETED', document.assetId, {
            documentId,
            documentName: document.documentName,
        });
        return { message: 'Document deleted' };
    }
    get(id) {
        return this.assetsService.get(id);
    }
    async create(dto, currentUser) {
        const asset = await this.assetsService.create(dto, currentUser.id);
        await this.log(currentUser, 'ASSET_CREATED', asset.id, {
            assetTag: asset.assetTag,
            name: asset.name,
        });
        return asset;
    }
    async update(id, dto, currentUser) {
        const asset = await this.assetsService.update(id, dto, currentUser.id);
        await this.log(currentUser, 'ASSET_UPDATED', id, {
            fields: Object.keys(dto),
        });
        return asset;
    }
    async remove(id, currentUser) {
        await this.assetsService.remove(id);
        await this.log(currentUser, 'ASSET_DELETED', id);
        return { message: 'Asset deleted' };
    }
    async assign(id, dto, currentUser) {
        const asset = await this.assetsService.assign(id, dto, currentUser.id);
        await this.log(currentUser, 'ASSET_ASSIGNED', id, {
            employeeId: dto.employeeId,
        });
        return asset;
    }
    async markReturned(id, dto, currentUser) {
        const asset = await this.assetsService.markReturned(id, dto, currentUser.id);
        await this.log(currentUser, 'ASSET_RETURNED', id);
        return asset;
    }
    async startMaintenance(id, dto, currentUser) {
        const asset = await this.assetsService.startMaintenance(id, dto, currentUser.id);
        await this.log(currentUser, 'ASSET_MAINTENANCE_STARTED', id);
        return asset;
    }
    async resolveMaintenance(id, dto, currentUser) {
        const asset = await this.assetsService.resolveMaintenance(id, dto, currentUser.id);
        await this.log(currentUser, 'ASSET_MAINTENANCE_RESOLVED', id);
        return asset;
    }
    async retire(id, currentUser) {
        await this.assetsService.retire(id, currentUser.id);
        await this.log(currentUser, 'ASSET_RETIRED', id);
        return this.assetsService.get(id);
    }
    async restore(id, currentUser) {
        await this.assetsService.restore(id, currentUser.id);
        await this.log(currentUser, 'ASSET_RESTORED', id);
        return this.assetsService.get(id);
    }
    async uploadDocument(id, file, dto, currentUser) {
        if (!file)
            return { message: 'No file was uploaded' };
        const document = await this.assetsService.addDocument(id, file, dto.documentType, currentUser.id);
        await this.log(currentUser, 'ASSET_DOCUMENT_UPLOADED', id, {
            documentId: document.id,
            documentName: document.documentName,
        });
        return document;
    }
    log(currentUser, action, assetId, metadata) {
        return this.auditService.log({
            actorId: currentUser.id,
            action,
            entityType: 'Asset',
            entityId: assetId,
            metadata,
        });
    }
};
exports.AssetsController = AssetsController;
__decorate([
    (0, common_1.Get)(),
    (0, require_permissions_decorator_1.RequirePermissions)('assets:read'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_assets_dto_1.QueryAssetsDto]),
    __metadata("design:returntype", void 0)
], AssetsController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('filters'),
    (0, require_permissions_decorator_1.RequirePermissions)('assets:read'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AssetsController.prototype, "filters", null);
__decorate([
    (0, common_1.Get)('assignable-employees'),
    (0, require_permissions_decorator_1.RequirePermissions)('assets:assign'),
    __param(0, (0, common_1.Query)('search')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AssetsController.prototype, "assignableEmployees", null);
__decorate([
    (0, common_1.Get)('documents/:documentId/download'),
    (0, require_permissions_decorator_1.RequirePermissions)('assets:read'),
    __param(0, (0, common_1.Param)('documentId', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], AssetsController.prototype, "downloadDocument", null);
__decorate([
    (0, common_1.Delete)('documents/:documentId'),
    (0, require_permissions_decorator_1.RequirePermissions)('assets:update'),
    __param(0, (0, common_1.Param)('documentId', common_1.ParseUUIDPipe)),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], AssetsController.prototype, "removeDocument", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, require_permissions_decorator_1.RequirePermissions)('assets:read'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AssetsController.prototype, "get", null);
__decorate([
    (0, common_1.Post)(),
    (0, require_permissions_decorator_1.RequirePermissions)('assets:create'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_asset_dto_1.CreateAssetDto, Object]),
    __metadata("design:returntype", Promise)
], AssetsController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, require_permissions_decorator_1.RequirePermissions)('assets:update'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_asset_dto_1.UpdateAssetDto, Object]),
    __metadata("design:returntype", Promise)
], AssetsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, require_permissions_decorator_1.RequirePermissions)('assets:delete'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], AssetsController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)(':id/assign'),
    (0, require_permissions_decorator_1.RequirePermissions)('assets:assign'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, asset_actions_dto_1.AssignAssetDto, Object]),
    __metadata("design:returntype", Promise)
], AssetsController.prototype, "assign", null);
__decorate([
    (0, common_1.Post)(':id/return'),
    (0, require_permissions_decorator_1.RequirePermissions)('assets:assign'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, asset_actions_dto_1.ReturnAssetDto, Object]),
    __metadata("design:returntype", Promise)
], AssetsController.prototype, "markReturned", null);
__decorate([
    (0, common_1.Post)(':id/maintenance'),
    (0, require_permissions_decorator_1.RequirePermissions)('assets:maintain'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, asset_actions_dto_1.StartMaintenanceDto, Object]),
    __metadata("design:returntype", Promise)
], AssetsController.prototype, "startMaintenance", null);
__decorate([
    (0, common_1.Post)(':id/maintenance/resolve'),
    (0, require_permissions_decorator_1.RequirePermissions)('assets:maintain'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, asset_actions_dto_1.ResolveMaintenanceDto, Object]),
    __metadata("design:returntype", Promise)
], AssetsController.prototype, "resolveMaintenance", null);
__decorate([
    (0, common_1.Post)(':id/retire'),
    (0, require_permissions_decorator_1.RequirePermissions)('assets:retire'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], AssetsController.prototype, "retire", null);
__decorate([
    (0, common_1.Post)(':id/restore'),
    (0, require_permissions_decorator_1.RequirePermissions)('assets:retire'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], AssetsController.prototype, "restore", null);
__decorate([
    (0, common_1.Post)(':id/documents'),
    (0, require_permissions_decorator_1.RequirePermissions)('assets:update'),
    (0, common_1.UseFilters)(multer_exception_filter_1.MulterExceptionFilter),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', task_attachments_storage_1.attachmentMulterOptions)),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.UploadedFile)()),
    __param(2, (0, common_1.Body)()),
    __param(3, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, asset_actions_dto_1.UploadAssetDocumentDto, Object]),
    __metadata("design:returntype", Promise)
], AssetsController.prototype, "uploadDocument", null);
exports.AssetsController = AssetsController = __decorate([
    (0, swagger_1.ApiTags)('assets'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)('assets'),
    __metadata("design:paramtypes", [assets_service_1.AssetsService,
        audit_service_1.AuditService])
], AssetsController);
//# sourceMappingURL=assets.controller.js.map