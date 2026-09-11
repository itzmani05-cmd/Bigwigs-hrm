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
exports.WorkSessionsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const audit_service_1 = require("../audit/audit.service");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permissions_guard_1 = require("../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../rbac/require-permissions.decorator");
const update_work_session_dto_1 = require("./dto/update-work-session.dto");
const work_sessions_service_1 = require("./work-sessions.service");
let WorkSessionsController = class WorkSessionsController {
    workSessionsService;
    auditService;
    constructor(workSessionsService, auditService) {
        this.workSessionsService = workSessionsService;
        this.auditService = auditService;
    }
    get(sessionId, currentUser) {
        return this.workSessionsService.get(sessionId, currentUser.id);
    }
    async update(sessionId, dto, currentUser) {
        const session = await this.workSessionsService.update(sessionId, dto, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'WORK_SESSION_UPDATED',
            entityType: 'WorkSession',
            entityId: sessionId,
        });
        return session;
    }
    async end(sessionId, currentUser) {
        const session = await this.workSessionsService.end(sessionId, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'WORK_SESSION_ENDED',
            entityType: 'WorkSession',
            entityId: sessionId,
        });
        return session;
    }
};
exports.WorkSessionsController = WorkSessionsController;
__decorate([
    (0, common_1.Get)(':sessionId'),
    (0, require_permissions_decorator_1.RequirePermissions)('work-sessions:read'),
    __param(0, (0, common_1.Param)('sessionId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], WorkSessionsController.prototype, "get", null);
__decorate([
    (0, common_1.Patch)(':sessionId'),
    (0, require_permissions_decorator_1.RequirePermissions)('work-sessions:manage'),
    __param(0, (0, common_1.Param)('sessionId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_work_session_dto_1.UpdateWorkSessionDto, Object]),
    __metadata("design:returntype", Promise)
], WorkSessionsController.prototype, "update", null);
__decorate([
    (0, common_1.Post)(':sessionId/end'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, require_permissions_decorator_1.RequirePermissions)('work-sessions:manage'),
    __param(0, (0, common_1.Param)('sessionId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], WorkSessionsController.prototype, "end", null);
exports.WorkSessionsController = WorkSessionsController = __decorate([
    (0, swagger_1.ApiTags)('work-sessions'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)('work-sessions'),
    __metadata("design:paramtypes", [work_sessions_service_1.WorkSessionsService,
        audit_service_1.AuditService])
], WorkSessionsController);
//# sourceMappingURL=work-sessions.controller.js.map