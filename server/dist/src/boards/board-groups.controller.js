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
exports.BoardGroupsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const audit_service_1 = require("../audit/audit.service");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permissions_guard_1 = require("../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../rbac/require-permissions.decorator");
const board_groups_service_1 = require("./board-groups.service");
const create_board_group_dto_1 = require("./dto/create-board-group.dto");
const reorder_board_groups_dto_1 = require("./dto/reorder-board-groups.dto");
const update_board_group_dto_1 = require("./dto/update-board-group.dto");
let BoardGroupsController = class BoardGroupsController {
    groupsService;
    auditService;
    constructor(groupsService, auditService) {
        this.groupsService = groupsService;
        this.auditService = auditService;
    }
    list(boardId, currentUser) {
        return this.groupsService.list(boardId, currentUser.id);
    }
    async create(boardId, dto, currentUser) {
        const group = await this.groupsService.create(boardId, dto, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'BOARD_GROUP_CREATED',
            entityType: 'BoardGroup',
            entityId: group.id,
            metadata: { boardId },
        });
        return group;
    }
    reorder(boardId, dto, currentUser) {
        return this.groupsService.reorder(boardId, dto, currentUser.id);
    }
    async update(groupId, dto, currentUser) {
        const group = await this.groupsService.update(groupId, dto, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'BOARD_GROUP_UPDATED',
            entityType: 'BoardGroup',
            entityId: groupId,
        });
        return group;
    }
    async remove(groupId, currentUser) {
        await this.groupsService.remove(groupId, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'BOARD_GROUP_DELETED',
            entityType: 'BoardGroup',
            entityId: groupId,
        });
        return { message: 'Group deleted' };
    }
};
exports.BoardGroupsController = BoardGroupsController;
__decorate([
    (0, common_1.Get)('boards/:boardId/groups'),
    (0, require_permissions_decorator_1.RequirePermissions)('board-groups:read'),
    __param(0, (0, common_1.Param)('boardId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], BoardGroupsController.prototype, "list", null);
__decorate([
    (0, common_1.Post)('boards/:boardId/groups'),
    (0, require_permissions_decorator_1.RequirePermissions)('board-groups:manage'),
    __param(0, (0, common_1.Param)('boardId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_board_group_dto_1.CreateBoardGroupDto, Object]),
    __metadata("design:returntype", Promise)
], BoardGroupsController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)('boards/:boardId/groups/reorder'),
    (0, require_permissions_decorator_1.RequirePermissions)('board-groups:manage'),
    __param(0, (0, common_1.Param)('boardId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, reorder_board_groups_dto_1.ReorderBoardGroupsDto, Object]),
    __metadata("design:returntype", void 0)
], BoardGroupsController.prototype, "reorder", null);
__decorate([
    (0, common_1.Patch)('groups/:groupId'),
    (0, require_permissions_decorator_1.RequirePermissions)('board-groups:manage'),
    __param(0, (0, common_1.Param)('groupId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_board_group_dto_1.UpdateBoardGroupDto, Object]),
    __metadata("design:returntype", Promise)
], BoardGroupsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)('groups/:groupId'),
    (0, require_permissions_decorator_1.RequirePermissions)('board-groups:manage'),
    __param(0, (0, common_1.Param)('groupId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], BoardGroupsController.prototype, "remove", null);
exports.BoardGroupsController = BoardGroupsController = __decorate([
    (0, swagger_1.ApiTags)('board-groups'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [board_groups_service_1.BoardGroupsService,
        audit_service_1.AuditService])
], BoardGroupsController);
//# sourceMappingURL=board-groups.controller.js.map