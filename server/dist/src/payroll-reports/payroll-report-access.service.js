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
Object.defineProperty(exports, "__esModule", { value: true });
exports.PayrollReportAccessService = exports.PAYROLL_REPORTS_READ_ALL_PERMISSION = exports.PAYROLL_REPORTS_READ_PERMISSION = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const rbac_service_1 = require("../rbac/rbac.service");
exports.PAYROLL_REPORTS_READ_PERMISSION = 'payroll-reports:read';
exports.PAYROLL_REPORTS_READ_ALL_PERMISSION = 'payroll-reports:read-all';
let PayrollReportAccessService = class PayrollReportAccessService {
    prisma;
    rbacService;
    constructor(prisma, rbacService) {
        this.prisma = prisma;
        this.rbacService = rbacService;
    }
    async requireEmployeeId(userId) {
        const employee = await this.prisma.employee.findUnique({
            where: { userId },
            select: { id: true },
        });
        if (!employee) {
            throw new common_1.ForbiddenException('Your account is not linked to an employee profile');
        }
        return employee.id;
    }
    async hasPermission(userId, permission) {
        const keys = await this.rbacService.getUserPermissionKeys(userId);
        return keys.has(permission);
    }
    async assertOwnOrElevated(userId, targetEmployeeId) {
        const isElevated = await this.hasPermission(userId, exports.PAYROLL_REPORTS_READ_ALL_PERMISSION);
        if (isElevated) {
            return { employeeId: null, isElevated: true };
        }
        const employeeId = await this.requireEmployeeId(userId);
        if (targetEmployeeId && targetEmployeeId !== employeeId) {
            throw new common_1.ForbiddenException('You can only access your own payroll reports');
        }
        return { employeeId, isElevated: false };
    }
    async assertElevated(userId) {
        const isElevated = await this.hasPermission(userId, exports.PAYROLL_REPORTS_READ_ALL_PERMISSION);
        if (!isElevated) {
            throw new common_1.ForbiddenException('You do not have permission to access this report');
        }
    }
};
exports.PayrollReportAccessService = PayrollReportAccessService;
exports.PayrollReportAccessService = PayrollReportAccessService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        rbac_service_1.RbacService])
], PayrollReportAccessService);
//# sourceMappingURL=payroll-report-access.service.js.map