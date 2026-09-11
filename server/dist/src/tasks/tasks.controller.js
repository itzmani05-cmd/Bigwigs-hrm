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
exports.TasksController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const audit_service_1 = require("../audit/audit.service");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permissions_guard_1 = require("../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../rbac/require-permissions.decorator");
const create_task_dto_1 = require("./dto/create-task.dto");
const move_task_dto_1 = require("./dto/move-task.dto");
const query_tasks_dto_1 = require("./dto/query-tasks.dto");
const reorder_task_dto_1 = require("./dto/reorder-task.dto");
const update_task_dto_1 = require("./dto/update-task.dto");
const tasks_service_1 = require("./tasks.service");
let TasksController = class TasksController {
    tasksService;
    auditService;
    constructor(tasksService, auditService) {
        this.tasksService = tasksService;
        this.auditService = auditService;
    }
    list(boardId, query, currentUser) {
        return this.tasksService.list(boardId, query, currentUser.id);
    }
    async create(boardId, dto, currentUser) {
        const task = await this.tasksService.create(boardId, dto, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'TASK_CREATED',
            entityType: 'Task',
            entityId: task.id,
            metadata: { boardId },
        });
        return task;
    }
    get(taskId, currentUser) {
        return this.tasksService.get(taskId, currentUser.id);
    }
    async update(taskId, dto, currentUser) {
        const task = await this.tasksService.update(taskId, dto, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'TASK_UPDATED',
            entityType: 'Task',
            entityId: taskId,
        });
        return task;
    }
    async remove(taskId, currentUser) {
        await this.tasksService.remove(taskId, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'TASK_DELETED',
            entityType: 'Task',
            entityId: taskId,
        });
        return { message: 'Task deleted' };
    }
    async move(taskId, dto, currentUser) {
        const task = await this.tasksService.move(taskId, dto, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'TASK_MOVED',
            entityType: 'Task',
            entityId: taskId,
            metadata: { groupId: dto.groupId },
        });
        return task;
    }
    reorder(taskId, dto, currentUser) {
        return this.tasksService.reorder(taskId, dto, currentUser.id);
    }
};
exports.TasksController = TasksController;
__decorate([
    (0, common_1.Get)('boards/:boardId/tasks'),
    (0, require_permissions_decorator_1.RequirePermissions)('tasks:read'),
    __param(0, (0, common_1.Param)('boardId')),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, query_tasks_dto_1.QueryTasksDto, Object]),
    __metadata("design:returntype", void 0)
], TasksController.prototype, "list", null);
__decorate([
    (0, common_1.Post)('boards/:boardId/tasks'),
    (0, require_permissions_decorator_1.RequirePermissions)('tasks:create'),
    __param(0, (0, common_1.Param)('boardId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_task_dto_1.CreateTaskDto, Object]),
    __metadata("design:returntype", Promise)
], TasksController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('tasks/:taskId'),
    (0, require_permissions_decorator_1.RequirePermissions)('tasks:read'),
    __param(0, (0, common_1.Param)('taskId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], TasksController.prototype, "get", null);
__decorate([
    (0, common_1.Patch)('tasks/:taskId'),
    (0, require_permissions_decorator_1.RequirePermissions)('tasks:update'),
    __param(0, (0, common_1.Param)('taskId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_task_dto_1.UpdateTaskDto, Object]),
    __metadata("design:returntype", Promise)
], TasksController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)('tasks/:taskId'),
    (0, require_permissions_decorator_1.RequirePermissions)('tasks:delete'),
    __param(0, (0, common_1.Param)('taskId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], TasksController.prototype, "remove", null);
__decorate([
    (0, common_1.Patch)('tasks/:taskId/move'),
    (0, require_permissions_decorator_1.RequirePermissions)('tasks:update'),
    __param(0, (0, common_1.Param)('taskId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, move_task_dto_1.MoveTaskDto, Object]),
    __metadata("design:returntype", Promise)
], TasksController.prototype, "move", null);
__decorate([
    (0, common_1.Patch)('tasks/:taskId/reorder'),
    (0, require_permissions_decorator_1.RequirePermissions)('tasks:update'),
    __param(0, (0, common_1.Param)('taskId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, reorder_task_dto_1.ReorderTaskDto, Object]),
    __metadata("design:returntype", void 0)
], TasksController.prototype, "reorder", null);
exports.TasksController = TasksController = __decorate([
    (0, swagger_1.ApiTags)('tasks'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [tasks_service_1.TasksService,
        audit_service_1.AuditService])
], TasksController);
//# sourceMappingURL=tasks.controller.js.map