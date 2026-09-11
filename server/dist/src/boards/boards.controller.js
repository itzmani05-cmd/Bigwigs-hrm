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
exports.BoardsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const audit_service_1 = require("../audit/audit.service");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permissions_guard_1 = require("../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../rbac/require-permissions.decorator");
const boards_service_1 = require("./boards.service");
const create_board_dto_1 = require("./dto/create-board.dto");
const update_board_dto_1 = require("./dto/update-board.dto");
let BoardsController = class BoardsController {
    boardsService;
    auditService;
    constructor(boardsService, auditService) {
        this.boardsService = boardsService;
        this.auditService = auditService;
    }
    list(projectId, currentUser) {
        return this.boardsService.list(projectId, currentUser.id);
    }
    async create(projectId, dto, currentUser) {
        const board = await this.boardsService.create(projectId, dto, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'BOARD_CREATED',
            entityType: 'Board',
            entityId: board.id,
            metadata: { projectId },
        });
        return board;
    }
    get(boardId, currentUser) {
        return this.boardsService.get(boardId, currentUser.id);
    }
    async update(boardId, dto, currentUser) {
        const board = await this.boardsService.update(boardId, dto, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'BOARD_UPDATED',
            entityType: 'Board',
            entityId: boardId,
        });
        return board;
    }
    async remove(boardId, currentUser) {
        await this.boardsService.remove(boardId, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'BOARD_DELETED',
            entityType: 'Board',
            entityId: boardId,
        });
        return { message: 'Board deleted' };
    }
};
exports.BoardsController = BoardsController;
__decorate([
    (0, common_1.Get)('projects/:projectId/boards'),
    (0, require_permissions_decorator_1.RequirePermissions)('boards:read'),
    __param(0, (0, common_1.Param)('projectId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], BoardsController.prototype, "list", null);
__decorate([
    (0, common_1.Post)('projects/:projectId/boards'),
    (0, require_permissions_decorator_1.RequirePermissions)('boards:create'),
    __param(0, (0, common_1.Param)('projectId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_board_dto_1.CreateBoardDto, Object]),
    __metadata("design:returntype", Promise)
], BoardsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('boards/:boardId'),
    (0, require_permissions_decorator_1.RequirePermissions)('boards:read'),
    __param(0, (0, common_1.Param)('boardId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], BoardsController.prototype, "get", null);
__decorate([
    (0, common_1.Patch)('boards/:boardId'),
    (0, require_permissions_decorator_1.RequirePermissions)('boards:update'),
    __param(0, (0, common_1.Param)('boardId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_board_dto_1.UpdateBoardDto, Object]),
    __metadata("design:returntype", Promise)
], BoardsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)('boards/:boardId'),
    (0, require_permissions_decorator_1.RequirePermissions)('boards:delete'),
    __param(0, (0, common_1.Param)('boardId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], BoardsController.prototype, "remove", null);
exports.BoardsController = BoardsController = __decorate([
    (0, swagger_1.ApiTags)('boards'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [boards_service_1.BoardsService,
        audit_service_1.AuditService])
], BoardsController);
//# sourceMappingURL=boards.controller.js.map