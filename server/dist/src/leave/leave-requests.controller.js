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
exports.LeaveRequestsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const audit_service_1 = require("../audit/audit.service");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const client_1 = require("../../generated/prisma/client");
const permissions_guard_1 = require("../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../rbac/require-permissions.decorator");
const apply_leave_dto_1 = require("./dto/apply-leave.dto");
const decide_leave_dto_1 = require("./dto/decide-leave.dto");
const leave_requests_service_1 = require("./leave-requests.service");
let LeaveRequestsController = class LeaveRequestsController {
    leaveRequestsService;
    auditService;
    constructor(leaveRequestsService, auditService) {
        this.leaveRequestsService = leaveRequestsService;
        this.auditService = auditService;
    }
    async apply(dto, currentUser) {
        const leaveRequest = await this.leaveRequestsService.apply(currentUser.id, dto);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'LEAVE_REQUESTED',
            entityType: 'LeaveRequest',
            entityId: leaveRequest.id,
        });
        return leaveRequest;
    }
    list(employeeId, status) {
        return this.leaveRequestsService.list(employeeId, status);
    }
    listMine(currentUser) {
        return this.leaveRequestsService.listMine(currentUser.id);
    }
    pendingApprovals() {
        return this.leaveRequestsService.pendingApprovals();
    }
    get(id) {
        return this.leaveRequestsService.get(id);
    }
    async cancel(id, currentUser) {
        const leaveRequest = await this.leaveRequestsService.cancel(id, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'LEAVE_CANCELLED',
            entityType: 'LeaveRequest',
            entityId: id,
        });
        return leaveRequest;
    }
    async approve(id, dto, currentUser) {
        const leaveRequest = await this.leaveRequestsService.approve(id, currentUser.id, dto);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'LEAVE_APPROVED',
            entityType: 'LeaveRequest',
            entityId: id,
        });
        return leaveRequest;
    }
    async reject(id, dto, currentUser) {
        const leaveRequest = await this.leaveRequestsService.reject(id, currentUser.id, dto);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'LEAVE_REJECTED',
            entityType: 'LeaveRequest',
            entityId: id,
        });
        return leaveRequest;
    }
    async sendBack(id, dto, currentUser) {
        const leaveRequest = await this.leaveRequestsService.sendBack(id, currentUser.id, dto);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'LEAVE_SENT_BACK',
            entityType: 'LeaveRequest',
            entityId: id,
        });
        return leaveRequest;
    }
};
exports.LeaveRequestsController = LeaveRequestsController;
__decorate([
    (0, common_1.Post)(),
    (0, require_permissions_decorator_1.RequirePermissions)('leave-requests:apply'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [apply_leave_dto_1.ApplyLeaveDto, Object]),
    __metadata("design:returntype", Promise)
], LeaveRequestsController.prototype, "apply", null);
__decorate([
    (0, common_1.Get)(),
    (0, require_permissions_decorator_1.RequirePermissions)('leave-requests:read'),
    __param(0, (0, common_1.Query)('employeeId')),
    __param(1, (0, common_1.Query)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], LeaveRequestsController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('me'),
    (0, require_permissions_decorator_1.RequirePermissions)('leave-requests:apply'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], LeaveRequestsController.prototype, "listMine", null);
__decorate([
    (0, common_1.Get)('pending-approvals'),
    (0, require_permissions_decorator_1.RequirePermissions)('leave-requests:approve'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], LeaveRequestsController.prototype, "pendingApprovals", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, require_permissions_decorator_1.RequirePermissions)('leave-requests:read'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LeaveRequestsController.prototype, "get", null);
__decorate([
    (0, common_1.Patch)(':id/cancel'),
    (0, require_permissions_decorator_1.RequirePermissions)('leave-requests:cancel'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], LeaveRequestsController.prototype, "cancel", null);
__decorate([
    (0, common_1.Post)(':id/approve'),
    (0, require_permissions_decorator_1.RequirePermissions)('leave-requests:approve'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, decide_leave_dto_1.DecideLeaveDto, Object]),
    __metadata("design:returntype", Promise)
], LeaveRequestsController.prototype, "approve", null);
__decorate([
    (0, common_1.Post)(':id/reject'),
    (0, require_permissions_decorator_1.RequirePermissions)('leave-requests:approve'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, decide_leave_dto_1.DecideLeaveDto, Object]),
    __metadata("design:returntype", Promise)
], LeaveRequestsController.prototype, "reject", null);
__decorate([
    (0, common_1.Post)(':id/send-back'),
    (0, require_permissions_decorator_1.RequirePermissions)('leave-requests:approve'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, decide_leave_dto_1.DecideLeaveDto, Object]),
    __metadata("design:returntype", Promise)
], LeaveRequestsController.prototype, "sendBack", null);
exports.LeaveRequestsController = LeaveRequestsController = __decorate([
    (0, swagger_1.ApiTags)('leave-requests'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)('leave-requests'),
    __metadata("design:paramtypes", [leave_requests_service_1.LeaveRequestsService,
        audit_service_1.AuditService])
], LeaveRequestsController);
//# sourceMappingURL=leave-requests.controller.js.map