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
exports.AttendanceController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const audit_service_1 = require("../audit/audit.service");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permissions_guard_1 = require("../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../rbac/require-permissions.decorator");
const attendance_service_1 = require("./attendance.service");
const correct_attendance_dto_1 = require("./dto/correct-attendance.dto");
const mark_attendance_dto_1 = require("./dto/mark-attendance.dto");
const query_attendance_dto_1 = require("./dto/query-attendance.dto");
let AttendanceController = class AttendanceController {
    attendanceService;
    auditService;
    constructor(attendanceService, auditService) {
        this.attendanceService = attendanceService;
        this.auditService = auditService;
    }
    list(query, currentUser) {
        return this.attendanceService.list(query, currentUser.id);
    }
    async checkIn(currentUser) {
        const attendance = await this.attendanceService.checkIn(currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'ATTENDANCE_CHECKED_IN',
            entityType: 'Attendance',
            entityId: attendance.id,
        });
        return attendance;
    }
    async checkOut(currentUser) {
        const attendance = await this.attendanceService.checkOut(currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'ATTENDANCE_CHECKED_OUT',
            entityType: 'Attendance',
            entityId: attendance.id,
        });
        return attendance;
    }
    async markForEmployee(dto, currentUser) {
        const attendance = await this.attendanceService.markForEmployee(dto, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'ATTENDANCE_MARKED',
            entityType: 'Attendance',
            entityId: attendance.id,
            metadata: {
                reason: dto.reason,
                employeeId: dto.employeeId,
                checkInAt: attendance.checkInAt,
                checkOutAt: attendance.checkOutAt,
                status: attendance.status,
            },
        });
        return attendance;
    }
    get(attendanceId, currentUser) {
        return this.attendanceService.get(attendanceId, currentUser.id);
    }
    async update(attendanceId, dto, currentUser) {
        return this.correctAndAudit(attendanceId, dto, currentUser);
    }
    async correctAttendance(attendanceId, dto, currentUser) {
        return this.correctAndAudit(attendanceId, dto, currentUser);
    }
    async correctAndAudit(attendanceId, dto, currentUser) {
        const before = await this.attendanceService.get(attendanceId, currentUser.id);
        const attendance = await this.attendanceService.correct(attendanceId, dto, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'ATTENDANCE_CORRECTED',
            entityType: 'Attendance',
            entityId: attendanceId,
            metadata: {
                reason: dto.reason,
                before: {
                    checkInAt: before.checkInAt,
                    checkOutAt: before.checkOutAt,
                    status: before.status,
                },
                after: {
                    checkInAt: attendance.checkInAt,
                    checkOutAt: attendance.checkOutAt,
                    status: attendance.status,
                },
            },
        });
        return attendance;
    }
};
exports.AttendanceController = AttendanceController;
__decorate([
    (0, common_1.Get)(),
    (0, require_permissions_decorator_1.RequirePermissions)('attendance:read'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_attendance_dto_1.QueryAttendanceDto, Object]),
    __metadata("design:returntype", void 0)
], AttendanceController.prototype, "list", null);
__decorate([
    (0, common_1.Post)('check-in'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, require_permissions_decorator_1.RequirePermissions)('attendance:check-in'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttendanceController.prototype, "checkIn", null);
__decorate([
    (0, common_1.Post)('check-out'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, require_permissions_decorator_1.RequirePermissions)('attendance:check-out'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttendanceController.prototype, "checkOut", null);
__decorate([
    (0, common_1.Post)('manual'),
    (0, require_permissions_decorator_1.RequirePermissions)('attendance:correct'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [mark_attendance_dto_1.MarkAttendanceDto, Object]),
    __metadata("design:returntype", Promise)
], AttendanceController.prototype, "markForEmployee", null);
__decorate([
    (0, common_1.Get)(':attendanceId'),
    (0, require_permissions_decorator_1.RequirePermissions)('attendance:read'),
    __param(0, (0, common_1.Param)('attendanceId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], AttendanceController.prototype, "get", null);
__decorate([
    (0, common_1.Patch)(':attendanceId'),
    (0, require_permissions_decorator_1.RequirePermissions)('attendance:correct'),
    __param(0, (0, common_1.Param)('attendanceId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, correct_attendance_dto_1.CorrectAttendanceDto, Object]),
    __metadata("design:returntype", Promise)
], AttendanceController.prototype, "update", null);
__decorate([
    (0, common_1.Post)(':attendanceId/correct'),
    (0, require_permissions_decorator_1.RequirePermissions)('attendance:correct'),
    __param(0, (0, common_1.Param)('attendanceId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, correct_attendance_dto_1.CorrectAttendanceDto, Object]),
    __metadata("design:returntype", Promise)
], AttendanceController.prototype, "correctAttendance", null);
exports.AttendanceController = AttendanceController = __decorate([
    (0, swagger_1.ApiTags)('attendance'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)('attendance'),
    __metadata("design:paramtypes", [attendance_service_1.AttendanceService,
        audit_service_1.AuditService])
], AttendanceController);
//# sourceMappingURL=attendance.controller.js.map