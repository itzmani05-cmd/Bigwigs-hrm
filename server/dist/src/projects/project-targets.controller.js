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
exports.ProjectTargetsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const audit_service_1 = require("../audit/audit.service");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permissions_guard_1 = require("../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../rbac/require-permissions.decorator");
const create_project_target_dto_1 = require("./dto/create-project-target.dto");
const update_project_target_dto_1 = require("./dto/update-project-target.dto");
const project_targets_service_1 = require("./project-targets.service");
let ProjectTargetsController = class ProjectTargetsController {
    targetsService;
    auditService;
    constructor(targetsService, auditService) {
        this.targetsService = targetsService;
        this.auditService = auditService;
    }
    list(projectId, currentUser) {
        return this.targetsService.list(projectId, currentUser.id);
    }
    async create(projectId, dto, currentUser) {
        const target = await this.targetsService.create(projectId, dto, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'PROJECT_TARGET_CREATED',
            entityType: 'Project',
            entityId: projectId,
            metadata: { targetId: target.id },
        });
        return target;
    }
    async update(projectId, targetId, dto, currentUser) {
        const target = await this.targetsService.update(projectId, targetId, dto, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'PROJECT_TARGET_UPDATED',
            entityType: 'Project',
            entityId: projectId,
            metadata: { targetId },
        });
        return target;
    }
    async remove(projectId, targetId, currentUser) {
        await this.targetsService.remove(projectId, targetId, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'PROJECT_TARGET_DELETED',
            entityType: 'Project',
            entityId: projectId,
            metadata: { targetId },
        });
        return { message: 'Target deleted' };
    }
};
exports.ProjectTargetsController = ProjectTargetsController;
__decorate([
    (0, common_1.Get)(),
    (0, require_permissions_decorator_1.RequirePermissions)('project-targets:read'),
    __param(0, (0, common_1.Param)('projectId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], ProjectTargetsController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    (0, require_permissions_decorator_1.RequirePermissions)('project-targets:create'),
    __param(0, (0, common_1.Param)('projectId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_project_target_dto_1.CreateProjectTargetDto, Object]),
    __metadata("design:returntype", Promise)
], ProjectTargetsController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':targetId'),
    (0, require_permissions_decorator_1.RequirePermissions)('project-targets:update'),
    __param(0, (0, common_1.Param)('projectId')),
    __param(1, (0, common_1.Param)('targetId')),
    __param(2, (0, common_1.Body)()),
    __param(3, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, update_project_target_dto_1.UpdateProjectTargetDto, Object]),
    __metadata("design:returntype", Promise)
], ProjectTargetsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':targetId'),
    (0, require_permissions_decorator_1.RequirePermissions)('project-targets:delete'),
    __param(0, (0, common_1.Param)('projectId')),
    __param(1, (0, common_1.Param)('targetId')),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], ProjectTargetsController.prototype, "remove", null);
exports.ProjectTargetsController = ProjectTargetsController = __decorate([
    (0, swagger_1.ApiTags)('project-targets'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)('projects/:projectId/targets'),
    __metadata("design:paramtypes", [project_targets_service_1.ProjectTargetsService,
        audit_service_1.AuditService])
], ProjectTargetsController);
//# sourceMappingURL=project-targets.controller.js.map