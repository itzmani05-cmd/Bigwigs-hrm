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
exports.LeaveBalancesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permissions_guard_1 = require("../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../rbac/require-permissions.decorator");
const create_leave_balance_dto_1 = require("./dto/create-leave-balance.dto");
const update_leave_balance_dto_1 = require("./dto/update-leave-balance.dto");
const leave_balances_service_1 = require("./leave-balances.service");
let LeaveBalancesController = class LeaveBalancesController {
    leaveBalancesService;
    constructor(leaveBalancesService) {
        this.leaveBalancesService = leaveBalancesService;
    }
    list(employeeId) {
        return this.leaveBalancesService.list(employeeId);
    }
    create(employeeId, dto) {
        return this.leaveBalancesService.create(employeeId, dto);
    }
    update(employeeId, balanceId, dto) {
        return this.leaveBalancesService.update(employeeId, balanceId, dto);
    }
};
exports.LeaveBalancesController = LeaveBalancesController;
__decorate([
    (0, common_1.Get)(),
    (0, require_permissions_decorator_1.RequirePermissions)('leave-balances:read'),
    __param(0, (0, common_1.Param)('employeeId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LeaveBalancesController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    (0, require_permissions_decorator_1.RequirePermissions)('leave-balances:create'),
    __param(0, (0, common_1.Param)('employeeId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_leave_balance_dto_1.CreateLeaveBalanceDto]),
    __metadata("design:returntype", void 0)
], LeaveBalancesController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':balanceId'),
    (0, require_permissions_decorator_1.RequirePermissions)('leave-balances:update'),
    __param(0, (0, common_1.Param)('employeeId')),
    __param(1, (0, common_1.Param)('balanceId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, update_leave_balance_dto_1.UpdateLeaveBalanceDto]),
    __metadata("design:returntype", void 0)
], LeaveBalancesController.prototype, "update", null);
exports.LeaveBalancesController = LeaveBalancesController = __decorate([
    (0, swagger_1.ApiTags)('leave-balances'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)('employees/:employeeId/leave-balances'),
    __metadata("design:paramtypes", [leave_balances_service_1.LeaveBalancesService])
], LeaveBalancesController);
//# sourceMappingURL=leave-balances.controller.js.map