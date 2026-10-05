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
exports.AssetSetupController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permissions_guard_1 = require("../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../rbac/require-permissions.decorator");
const asset_setup_service_1 = require("./asset-setup.service");
const asset_setup_dto_1 = require("./dto/asset-setup.dto");
let AssetSetupController = class AssetSetupController {
    setupService;
    constructor(setupService) {
        this.setupService = setupService;
    }
    listCategories() {
        return this.setupService.listCategories();
    }
    createCategory(dto) {
        return this.setupService.createCategory(dto);
    }
    updateCategory(id, dto) {
        return this.setupService.updateCategory(id, dto);
    }
    async removeCategory(id) {
        await this.setupService.removeCategory(id);
        return { message: 'Category deleted' };
    }
    listLocations() {
        return this.setupService.listLocations();
    }
    createLocation(dto) {
        return this.setupService.createLocation(dto);
    }
    updateLocation(id, dto) {
        return this.setupService.updateLocation(id, dto);
    }
    async removeLocation(id) {
        await this.setupService.removeLocation(id);
        return { message: 'Location deleted' };
    }
    listVendors() {
        return this.setupService.listVendors();
    }
    createVendor(dto) {
        return this.setupService.createVendor(dto);
    }
    updateVendor(id, dto) {
        return this.setupService.updateVendor(id, dto);
    }
    async removeVendor(id) {
        await this.setupService.removeVendor(id);
        return { message: 'Vendor deleted' };
    }
};
exports.AssetSetupController = AssetSetupController;
__decorate([
    (0, common_1.Get)('asset-categories'),
    (0, require_permissions_decorator_1.RequirePermissions)('assets:read'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AssetSetupController.prototype, "listCategories", null);
__decorate([
    (0, common_1.Post)('asset-categories'),
    (0, require_permissions_decorator_1.RequirePermissions)('asset-setup:manage'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [asset_setup_dto_1.CreateAssetCategoryDto]),
    __metadata("design:returntype", void 0)
], AssetSetupController.prototype, "createCategory", null);
__decorate([
    (0, common_1.Patch)('asset-categories/:id'),
    (0, require_permissions_decorator_1.RequirePermissions)('asset-setup:manage'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, asset_setup_dto_1.UpdateAssetCategoryDto]),
    __metadata("design:returntype", void 0)
], AssetSetupController.prototype, "updateCategory", null);
__decorate([
    (0, common_1.Delete)('asset-categories/:id'),
    (0, require_permissions_decorator_1.RequirePermissions)('asset-setup:manage'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AssetSetupController.prototype, "removeCategory", null);
__decorate([
    (0, common_1.Get)('asset-locations'),
    (0, require_permissions_decorator_1.RequirePermissions)('assets:read'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AssetSetupController.prototype, "listLocations", null);
__decorate([
    (0, common_1.Post)('asset-locations'),
    (0, require_permissions_decorator_1.RequirePermissions)('asset-setup:manage'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [asset_setup_dto_1.CreateAssetLocationDto]),
    __metadata("design:returntype", void 0)
], AssetSetupController.prototype, "createLocation", null);
__decorate([
    (0, common_1.Patch)('asset-locations/:id'),
    (0, require_permissions_decorator_1.RequirePermissions)('asset-setup:manage'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, asset_setup_dto_1.UpdateAssetLocationDto]),
    __metadata("design:returntype", void 0)
], AssetSetupController.prototype, "updateLocation", null);
__decorate([
    (0, common_1.Delete)('asset-locations/:id'),
    (0, require_permissions_decorator_1.RequirePermissions)('asset-setup:manage'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AssetSetupController.prototype, "removeLocation", null);
__decorate([
    (0, common_1.Get)('asset-vendors'),
    (0, require_permissions_decorator_1.RequirePermissions)('assets:read'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AssetSetupController.prototype, "listVendors", null);
__decorate([
    (0, common_1.Post)('asset-vendors'),
    (0, require_permissions_decorator_1.RequirePermissions)('asset-setup:manage'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [asset_setup_dto_1.CreateAssetVendorDto]),
    __metadata("design:returntype", void 0)
], AssetSetupController.prototype, "createVendor", null);
__decorate([
    (0, common_1.Patch)('asset-vendors/:id'),
    (0, require_permissions_decorator_1.RequirePermissions)('asset-setup:manage'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, asset_setup_dto_1.UpdateAssetVendorDto]),
    __metadata("design:returntype", void 0)
], AssetSetupController.prototype, "updateVendor", null);
__decorate([
    (0, common_1.Delete)('asset-vendors/:id'),
    (0, require_permissions_decorator_1.RequirePermissions)('asset-setup:manage'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AssetSetupController.prototype, "removeVendor", null);
exports.AssetSetupController = AssetSetupController = __decorate([
    (0, swagger_1.ApiTags)('asset-setup'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [asset_setup_service_1.AssetSetupService])
], AssetSetupController);
//# sourceMappingURL=asset-setup.controller.js.map