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
exports.AttendanceSessionsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const audit_service_1 = require("../audit/audit.service");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permissions_guard_1 = require("../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../rbac/require-permissions.decorator");
const work_sessions_service_1 = require("./work-sessions.service");
let AttendanceSessionsController = class AttendanceSessionsController {
    workSessionsService;
    auditService;
    constructor(workSessionsService, auditService) {
        this.workSessionsService = workSessionsService;
        this.auditService = auditService;
    }
    list(attendanceId, currentUser) {
        return this.workSessionsService.listForAttendance(attendanceId, currentUser.id);
    }
    async start(attendanceId, currentUser) {
        const session = await this.workSessionsService.start(attendanceId, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'WORK_SESSION_STARTED',
            entityType: 'WorkSession',
            entityId: session.id,
        });
        return session;
    }
};
exports.AttendanceSessionsController = AttendanceSessionsController;
__decorate([
    (0, common_1.Get)(),
    (0, require_permissions_decorator_1.RequirePermissions)('work-sessions:read'),
    __param(0, (0, common_1.Param)('attendanceId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], AttendanceSessionsController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    (0, require_permissions_decorator_1.RequirePermissions)('work-sessions:manage'),
    __param(0, (0, common_1.Param)('attendanceId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], AttendanceSessionsController.prototype, "start", null);
exports.AttendanceSessionsController = AttendanceSessionsController = __decorate([
    (0, swagger_1.ApiTags)('work-sessions'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)('attendance/:attendanceId/sessions'),
    __metadata("design:paramtypes", [work_sessions_service_1.WorkSessionsService,
        audit_service_1.AuditService])
], AttendanceSessionsController);
//# sourceMappingURL=attendance-sessions.controller.js.map