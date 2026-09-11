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
exports.ProjectMembersController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const audit_service_1 = require("../audit/audit.service");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permissions_guard_1 = require("../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../rbac/require-permissions.decorator");
const add_project_member_dto_1 = require("./dto/add-project-member.dto");
const update_project_member_dto_1 = require("./dto/update-project-member.dto");
const project_members_service_1 = require("./project-members.service");
let ProjectMembersController = class ProjectMembersController {
    membersService;
    auditService;
    constructor(membersService, auditService) {
        this.membersService = membersService;
        this.auditService = auditService;
    }
    list(projectId, currentUser) {
        return this.membersService.list(projectId, currentUser.id);
    }
    async add(projectId, dto, currentUser) {
        const member = await this.membersService.add(projectId, dto, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'PROJECT_MEMBER_ADDED',
            entityType: 'Project',
            entityId: projectId,
            metadata: { employeeId: dto.employeeId, role: member.role },
        });
        return member;
    }
    async updateRole(projectId, memberId, dto, currentUser) {
        const member = await this.membersService.updateRole(projectId, memberId, dto, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'PROJECT_MEMBER_ROLE_UPDATED',
            entityType: 'Project',
            entityId: projectId,
            metadata: { memberId, role: dto.role },
        });
        return member;
    }
    async remove(projectId, memberId, currentUser) {
        await this.membersService.remove(projectId, memberId, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'PROJECT_MEMBER_REMOVED',
            entityType: 'Project',
            entityId: projectId,
            metadata: { memberId },
        });
        return { message: 'Member removed from project' };
    }
};
exports.ProjectMembersController = ProjectMembersController;
__decorate([
    (0, common_1.Get)(),
    (0, require_permissions_decorator_1.RequirePermissions)('project-members:read'),
    __param(0, (0, common_1.Param)('projectId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], ProjectMembersController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    (0, require_permissions_decorator_1.RequirePermissions)('project-members:manage'),
    __param(0, (0, common_1.Param)('projectId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, add_project_member_dto_1.AddProjectMemberDto, Object]),
    __metadata("design:returntype", Promise)
], ProjectMembersController.prototype, "add", null);
__decorate([
    (0, common_1.Patch)(':memberId'),
    (0, require_permissions_decorator_1.RequirePermissions)('project-members:manage'),
    __param(0, (0, common_1.Param)('projectId')),
    __param(1, (0, common_1.Param)('memberId')),
    __param(2, (0, common_1.Body)()),
    __param(3, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, update_project_member_dto_1.UpdateProjectMemberDto, Object]),
    __metadata("design:returntype", Promise)
], ProjectMembersController.prototype, "updateRole", null);
__decorate([
    (0, common_1.Delete)(':memberId'),
    (0, require_permissions_decorator_1.RequirePermissions)('project-members:manage'),
    __param(0, (0, common_1.Param)('projectId')),
    __param(1, (0, common_1.Param)('memberId')),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], ProjectMembersController.prototype, "remove", null);
exports.ProjectMembersController = ProjectMembersController = __decorate([
    (0, swagger_1.ApiTags)('project-members'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)('projects/:projectId/members'),
    __metadata("design:paramtypes", [project_members_service_1.ProjectMembersService,
        audit_service_1.AuditService])
], ProjectMembersController);
//# sourceMappingURL=project-members.controller.js.map