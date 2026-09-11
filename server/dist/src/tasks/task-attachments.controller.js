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
exports.TaskAttachmentsController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const swagger_1 = require("@nestjs/swagger");
const audit_service_1 = require("../audit/audit.service");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permissions_guard_1 = require("../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../rbac/require-permissions.decorator");
const multer_exception_filter_1 = require("./multer-exception.filter");
const task_attachments_storage_1 = require("./task-attachments.storage");
const task_attachments_service_1 = require("./task-attachments.service");
let TaskAttachmentsController = class TaskAttachmentsController {
    attachmentsService;
    auditService;
    constructor(attachmentsService, auditService) {
        this.attachmentsService = attachmentsService;
        this.auditService = auditService;
    }
    list(taskId, currentUser) {
        return this.attachmentsService.list(taskId, currentUser.id);
    }
    async create(taskId, file, currentUser) {
        if (!file) {
            return { message: 'No file was uploaded' };
        }
        const attachment = await this.attachmentsService.create(taskId, file, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'TASK_ATTACHMENT_UPLOADED',
            entityType: 'Task',
            entityId: taskId,
            metadata: { attachmentId: attachment.id, fileName: attachment.fileName },
        });
        return attachment;
    }
    async download(attachmentId, currentUser, res) {
        const { attachment, filePath } = await this.attachmentsService.getForDownload(attachmentId, currentUser.id);
        res.download(filePath, attachment.fileName);
    }
    async remove(attachmentId, currentUser) {
        await this.attachmentsService.remove(attachmentId, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'TASK_ATTACHMENT_DELETED',
            entityType: 'TaskAttachment',
            entityId: attachmentId,
        });
        return { message: 'Attachment deleted' };
    }
};
exports.TaskAttachmentsController = TaskAttachmentsController;
__decorate([
    (0, common_1.Get)('tasks/:taskId/attachments'),
    (0, require_permissions_decorator_1.RequirePermissions)('task-attachments:read'),
    __param(0, (0, common_1.Param)('taskId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], TaskAttachmentsController.prototype, "list", null);
__decorate([
    (0, common_1.Post)('tasks/:taskId/attachments'),
    (0, require_permissions_decorator_1.RequirePermissions)('task-attachments:create'),
    (0, common_1.UseFilters)(multer_exception_filter_1.MulterExceptionFilter),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', task_attachments_storage_1.attachmentMulterOptions)),
    __param(0, (0, common_1.Param)('taskId')),
    __param(1, (0, common_1.UploadedFile)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], TaskAttachmentsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('attachments/:attachmentId/download'),
    (0, require_permissions_decorator_1.RequirePermissions)('task-attachments:read'),
    __param(0, (0, common_1.Param)('attachmentId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], TaskAttachmentsController.prototype, "download", null);
__decorate([
    (0, common_1.Delete)('attachments/:attachmentId'),
    (0, require_permissions_decorator_1.RequirePermissions)('task-attachments:delete'),
    __param(0, (0, common_1.Param)('attachmentId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], TaskAttachmentsController.prototype, "remove", null);
exports.TaskAttachmentsController = TaskAttachmentsController = __decorate([
    (0, swagger_1.ApiTags)('task-attachments'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [task_attachments_service_1.TaskAttachmentsService,
        audit_service_1.AuditService])
], TaskAttachmentsController);
//# sourceMappingURL=task-attachments.controller.js.map