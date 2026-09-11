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
exports.TaskCommentsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const audit_service_1 = require("../audit/audit.service");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permissions_guard_1 = require("../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../rbac/require-permissions.decorator");
const create_task_comment_dto_1 = require("./dto/create-task-comment.dto");
const update_task_comment_dto_1 = require("./dto/update-task-comment.dto");
const task_comments_service_1 = require("./task-comments.service");
let TaskCommentsController = class TaskCommentsController {
    commentsService;
    auditService;
    constructor(commentsService, auditService) {
        this.commentsService = commentsService;
        this.auditService = auditService;
    }
    list(taskId, currentUser) {
        return this.commentsService.list(taskId, currentUser.id);
    }
    async create(taskId, dto, currentUser) {
        const comment = await this.commentsService.create(taskId, dto, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'TASK_COMMENT_ADDED',
            entityType: 'Task',
            entityId: taskId,
            metadata: { commentId: comment.id },
        });
        return comment;
    }
    async update(commentId, dto, currentUser) {
        const comment = await this.commentsService.update(commentId, dto, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'TASK_COMMENT_UPDATED',
            entityType: 'TaskComment',
            entityId: commentId,
        });
        return comment;
    }
    async remove(commentId, currentUser) {
        await this.commentsService.remove(commentId, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'TASK_COMMENT_DELETED',
            entityType: 'TaskComment',
            entityId: commentId,
        });
        return { message: 'Comment deleted' };
    }
};
exports.TaskCommentsController = TaskCommentsController;
__decorate([
    (0, common_1.Get)('tasks/:taskId/comments'),
    (0, require_permissions_decorator_1.RequirePermissions)('task-comments:read'),
    __param(0, (0, common_1.Param)('taskId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], TaskCommentsController.prototype, "list", null);
__decorate([
    (0, common_1.Post)('tasks/:taskId/comments'),
    (0, require_permissions_decorator_1.RequirePermissions)('task-comments:create'),
    __param(0, (0, common_1.Param)('taskId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_task_comment_dto_1.CreateTaskCommentDto, Object]),
    __metadata("design:returntype", Promise)
], TaskCommentsController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)('comments/:commentId'),
    (0, require_permissions_decorator_1.RequirePermissions)('task-comments:create'),
    __param(0, (0, common_1.Param)('commentId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_task_comment_dto_1.UpdateTaskCommentDto, Object]),
    __metadata("design:returntype", Promise)
], TaskCommentsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)('comments/:commentId'),
    (0, require_permissions_decorator_1.RequirePermissions)('task-comments:create'),
    __param(0, (0, common_1.Param)('commentId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], TaskCommentsController.prototype, "remove", null);
exports.TaskCommentsController = TaskCommentsController = __decorate([
    (0, swagger_1.ApiTags)('task-comments'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [task_comments_service_1.TaskCommentsService,
        audit_service_1.AuditService])
], TaskCommentsController);
//# sourceMappingURL=task-comments.controller.js.map