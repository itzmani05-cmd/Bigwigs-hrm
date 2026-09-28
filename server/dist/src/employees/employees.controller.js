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
exports.EmployeesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const audit_service_1 = require("../audit/audit.service");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permissions_guard_1 = require("../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../rbac/require-permissions.decorator");
const create_employee_dto_1 = require("./dto/create-employee.dto");
const query_employees_dto_1 = require("./dto/query-employees.dto");
const update_employee_dto_1 = require("./dto/update-employee.dto");
const employees_service_1 = require("./employees.service");
let EmployeesController = class EmployeesController {
    employeesService;
    auditService;
    constructor(employeesService, auditService) {
        this.employeesService = employeesService;
        this.auditService = auditService;
    }
    list(query) {
        return this.employeesService.list(query);
    }
    listAssignableRoles(currentUser) {
        return this.employeesService.listAssignableRoles(currentUser.id);
    }
    get(employeeId) {
        return this.employeesService.get(employeeId);
    }
    async create(dto, currentUser) {
        const employee = await this.employeesService.create(dto, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'EMPLOYEE_CREATED',
            entityType: 'Employee',
            entityId: employee.id,
            metadata: { roleId: dto.roleId ?? null },
        });
        return employee;
    }
    async update(employeeId, dto, currentUser) {
        const employee = await this.employeesService.update(employeeId, dto, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'EMPLOYEE_UPDATED',
            entityType: 'Employee',
            entityId: employeeId,
        });
        return employee;
    }
    async activate(employeeId, currentUser) {
        const employee = await this.employeesService.setActiveStatus(employeeId, true, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'EMPLOYEE_ACTIVATED',
            entityType: 'Employee',
            entityId: employeeId,
        });
        return employee;
    }
    async deactivate(employeeId, currentUser) {
        const employee = await this.employeesService.setActiveStatus(employeeId, false, currentUser.id);
        await this.auditService.log({
            actorId: currentUser.id,
            action: 'EMPLOYEE_DEACTIVATED',
            entityType: 'Employee',
            entityId: employeeId,
        });
        return employee;
    }
};
exports.EmployeesController = EmployeesController;
__decorate([
    (0, common_1.Get)(),
    (0, require_permissions_decorator_1.RequirePermissions)('employees:read'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_employees_dto_1.QueryEmployeesDto]),
    __metadata("design:returntype", void 0)
], EmployeesController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('assignable-roles'),
    (0, require_permissions_decorator_1.RequirePermissions)('employees:create'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], EmployeesController.prototype, "listAssignableRoles", null);
__decorate([
    (0, common_1.Get)(':employeeId'),
    (0, require_permissions_decorator_1.RequirePermissions)('employees:read'),
    __param(0, (0, common_1.Param)('employeeId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], EmployeesController.prototype, "get", null);
__decorate([
    (0, common_1.Post)(),
    (0, require_permissions_decorator_1.RequirePermissions)('employees:create'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_employee_dto_1.CreateEmployeeDto, Object]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':employeeId'),
    (0, require_permissions_decorator_1.RequirePermissions)('employees:update'),
    __param(0, (0, common_1.Param)('employeeId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_employee_dto_1.UpdateEmployeeDto, Object]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "update", null);
__decorate([
    (0, common_1.Patch)(':employeeId/activate'),
    (0, require_permissions_decorator_1.RequirePermissions)('employees:activate'),
    __param(0, (0, common_1.Param)('employeeId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "activate", null);
__decorate([
    (0, common_1.Patch)(':employeeId/deactivate'),
    (0, require_permissions_decorator_1.RequirePermissions)('employees:deactivate'),
    __param(0, (0, common_1.Param)('employeeId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "deactivate", null);
exports.EmployeesController = EmployeesController = __decorate([
    (0, swagger_1.ApiTags)('employees'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)('employees'),
    __metadata("design:paramtypes", [employees_service_1.EmployeesService,
        audit_service_1.AuditService])
], EmployeesController);
//# sourceMappingURL=employees.controller.js.map