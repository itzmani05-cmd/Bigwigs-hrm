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
exports.UserRolesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const audit_service_1 = require("../audit/audit.service");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const assign_role_dto_1 = require("./dto/assign-role.dto");
const permissions_guard_1 = require("./permissions.guard");
const rbac_service_1 = require("./rbac.service");
const require_permissions_decorator_1 = require("./require-permissions.decorator");
let UserRolesController = class UserRolesController {
    rbacService;
    auditService;
    constructor(rbacService, auditService) {
        this.rbacService = rbacService;
        this.auditService = auditService;
    }
    list(userId) {
        return this.rbacService.getUserRoles(userId);
    }
    async assign(userId, dto, currentUser) {
        const userRole = await this.rbacService.assignRole(userId, dto.roleId, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'ROLE_ASSIGNED',
            entityType: 'User',
            entityId: userId,
            metadata: { roleId: dto.roleId },
        });
        return userRole;
    }
    async remove(userId, roleId, currentUser) {
        await this.rbacService.removeRole(userId, roleId);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'ROLE_REMOVED',
            entityType: 'User',
            entityId: userId,
            metadata: { roleId },
        });
        return { message: 'Role removed' };
    }
};
exports.UserRolesController = UserRolesController;
__decorate([
    (0, common_1.Get)(),
    (0, require_permissions_decorator_1.RequirePermissions)('user-roles:assign'),
    __param(0, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], UserRolesController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    (0, require_permissions_decorator_1.RequirePermissions)('user-roles:assign'),
    __param(0, (0, common_1.Param)('userId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, assign_role_dto_1.AssignRoleDto, Object]),
    __metadata("design:returntype", Promise)
], UserRolesController.prototype, "assign", null);
__decorate([
    (0, common_1.Delete)(':roleId'),
    (0, require_permissions_decorator_1.RequirePermissions)('user-roles:remove'),
    __param(0, (0, common_1.Param)('userId')),
    __param(1, (0, common_1.Param)('roleId')),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], UserRolesController.prototype, "remove", null);
exports.UserRolesController = UserRolesController = __decorate([
    (0, swagger_1.ApiTags)('user-roles'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)('users/:userId/roles'),
    __metadata("design:paramtypes", [rbac_service_1.RbacService,
        audit_service_1.AuditService])
], UserRolesController);
//# sourceMappingURL=user-roles.controller.js.map