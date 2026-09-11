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
exports.ActivityController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permissions_guard_1 = require("../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../rbac/require-permissions.decorator");
const activity_service_1 = require("./activity.service");
const heartbeat_dto_1 = require("./dto/heartbeat.dto");
const page_leave_dto_1 = require("./dto/page-leave.dto");
const page_view_dto_1 = require("./dto/page-view.dto");
const query_sessions_dto_1 = require("./dto/query-sessions.dto");
let ActivityController = class ActivityController {
    activityService;
    constructor(activityService) {
        this.activityService = activityService;
    }
    heartbeat(dto, currentUser) {
        return this.activityService.heartbeat(currentUser.id, dto);
    }
    pageView(dto, currentUser) {
        return this.activityService.pageView(currentUser.id, dto);
    }
    pageLeave(dto, currentUser) {
        return this.activityService.pageLeave(currentUser.id, dto);
    }
    me(currentUser) {
        return this.activityService.me(currentUser.id);
    }
    userActivity(userId, currentUser) {
        return this.activityService.userActivity(currentUser.id, userId);
    }
    sessions(userId, query, currentUser) {
        return this.activityService.listSessions(currentUser.id, userId, query);
    }
};
exports.ActivityController = ActivityController;
__decorate([
    (0, common_1.Post)('heartbeat'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, require_permissions_decorator_1.RequirePermissions)('activity:read'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [heartbeat_dto_1.HeartbeatDto, Object]),
    __metadata("design:returntype", void 0)
], ActivityController.prototype, "heartbeat", null);
__decorate([
    (0, common_1.Post)('page-view'),
    (0, require_permissions_decorator_1.RequirePermissions)('activity:read'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [page_view_dto_1.PageViewDto, Object]),
    __metadata("design:returntype", void 0)
], ActivityController.prototype, "pageView", null);
__decorate([
    (0, common_1.Post)('page-leave'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, require_permissions_decorator_1.RequirePermissions)('activity:read'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [page_leave_dto_1.PageLeaveDto, Object]),
    __metadata("design:returntype", void 0)
], ActivityController.prototype, "pageLeave", null);
__decorate([
    (0, common_1.Get)('me'),
    (0, require_permissions_decorator_1.RequirePermissions)('activity:read'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ActivityController.prototype, "me", null);
__decorate([
    (0, common_1.Get)('users/:userId'),
    (0, require_permissions_decorator_1.RequirePermissions)('activity:read'),
    __param(0, (0, common_1.Param)('userId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], ActivityController.prototype, "userActivity", null);
__decorate([
    (0, common_1.Get)('users/:userId/sessions'),
    (0, require_permissions_decorator_1.RequirePermissions)('activity:read'),
    __param(0, (0, common_1.Param)('userId')),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, query_sessions_dto_1.QuerySessionsDto, Object]),
    __metadata("design:returntype", void 0)
], ActivityController.prototype, "sessions", null);
exports.ActivityController = ActivityController = __decorate([
    (0, swagger_1.ApiTags)('activity'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)('activity'),
    __metadata("design:paramtypes", [activity_service_1.ActivityService])
], ActivityController);
//# sourceMappingURL=activity.controller.js.map