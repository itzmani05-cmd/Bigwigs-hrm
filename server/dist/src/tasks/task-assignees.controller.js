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
exports.TaskAssigneesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const audit_service_1 = require("../audit/audit.service");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permissions_guard_1 = require("../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../rbac/require-permissions.decorator");
const add_task_assignee_dto_1 = require("./dto/add-task-assignee.dto");
const task_assignees_service_1 = require("./task-assignees.service");
let TaskAssigneesController = class TaskAssigneesController {
    assigneesService;
    auditService;
    constructor(assigneesService, auditService) {
        this.assigneesService = assigneesService;
        this.auditService = auditService;
    }
    list(taskId, currentUser) {
        return this.assigneesService.list(taskId, currentUser.id);
    }
    async add(taskId, dto, currentUser) {
        const assignee = await this.assigneesService.add(taskId, dto, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'TASK_ASSIGNEE_ADDED',
            entityType: 'Task',
            entityId: taskId,
            metadata: { employeeId: dto.employeeId },
        });
        return assignee;
    }
    async remove(taskId, employeeId, currentUser) {
        await this.assigneesService.remove(taskId, employeeId, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'TASK_ASSIGNEE_REMOVED',
            entityType: 'Task',
            entityId: taskId,
            metadata: { employeeId },
        });
        return { message: 'Assignee removed' };
    }
};
exports.TaskAssigneesController = TaskAssigneesController;
__decorate([
    (0, common_1.Get)(),
    (0, require_permissions_decorator_1.RequirePermissions)('task-assignees:read'),
    __param(0, (0, common_1.Param)('taskId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], TaskAssigneesController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    (0, require_permissions_decorator_1.RequirePermissions)('task-assignees:manage'),
    __param(0, (0, common_1.Param)('taskId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, add_task_assignee_dto_1.AddTaskAssigneeDto, Object]),
    __metadata("design:returntype", Promise)
], TaskAssigneesController.prototype, "add", null);
__decorate([
    (0, common_1.Delete)(':userId'),
    (0, require_permissions_decorator_1.RequirePermissions)('task-assignees:manage'),
    __param(0, (0, common_1.Param)('taskId')),
    __param(1, (0, common_1.Param)('userId')),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], TaskAssigneesController.prototype, "remove", null);
exports.TaskAssigneesController = TaskAssigneesController = __decorate([
    (0, swagger_1.ApiTags)('task-assignees'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)('tasks/:taskId/assignees'),
    __metadata("design:paramtypes", [task_assignees_service_1.TaskAssigneesService,
        audit_service_1.AuditService])
], TaskAssigneesController);
//# sourceMappingURL=task-assignees.controller.js.map