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
exports.DocumentsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const audit_service_1 = require("../audit/audit.service");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permissions_guard_1 = require("../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../rbac/require-permissions.decorator");
const create_document_dto_1 = require("./dto/create-document.dto");
const documents_service_1 = require("./documents.service");
let DocumentsController = class DocumentsController {
    documentsService;
    auditService;
    constructor(documentsService, auditService) {
        this.documentsService = documentsService;
        this.auditService = auditService;
    }
    list(employeeId) {
        return this.documentsService.list(employeeId);
    }
    create(employeeId, dto, currentUser) {
        return this.documentsService.create(employeeId, dto, currentUser.id);
    }
    async verify(employeeId, documentId, currentUser) {
        const document = await this.documentsService.verify(employeeId, documentId, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'DOCUMENT_VERIFIED',
            entityType: 'EmployeeDocument',
            entityId: documentId,
        });
        return document;
    }
    async remove(employeeId, documentId) {
        await this.documentsService.remove(employeeId, documentId);
        return { message: 'Document deleted' };
    }
};
exports.DocumentsController = DocumentsController;
__decorate([
    (0, common_1.Get)(),
    (0, require_permissions_decorator_1.RequirePermissions)('employee-documents:read'),
    __param(0, (0, common_1.Param)('employeeId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DocumentsController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    (0, require_permissions_decorator_1.RequirePermissions)('employee-documents:create'),
    __param(0, (0, common_1.Param)('employeeId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_document_dto_1.CreateDocumentDto, Object]),
    __metadata("design:returntype", void 0)
], DocumentsController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':documentId/verify'),
    (0, require_permissions_decorator_1.RequirePermissions)('employee-documents:verify'),
    __param(0, (0, common_1.Param)('employeeId')),
    __param(1, (0, common_1.Param)('documentId')),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], DocumentsController.prototype, "verify", null);
__decorate([
    (0, common_1.Delete)(':documentId'),
    (0, require_permissions_decorator_1.RequirePermissions)('employee-documents:delete'),
    __param(0, (0, common_1.Param)('employeeId')),
    __param(1, (0, common_1.Param)('documentId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], DocumentsController.prototype, "remove", null);
exports.DocumentsController = DocumentsController = __decorate([
    (0, swagger_1.ApiTags)('employee-documents'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)('employees/:employeeId/documents'),
    __metadata("design:paramtypes", [documents_service_1.DocumentsService,
        audit_service_1.AuditService])
], DocumentsController);
//# sourceMappingURL=documents.controller.js.map