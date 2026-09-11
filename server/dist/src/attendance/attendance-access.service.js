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
exports.AttendanceAccessService = exports.ATTENDANCE_CORRECT_PERMISSION = exports.ACTIVITY_READ_ALL_PERMISSION = exports.WORK_SESSIONS_READ_ALL_PERMISSION = exports.ATTENDANCE_READ_ALL_PERMISSION = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const rbac_service_1 = require("../rbac/rbac.service");
exports.ATTENDANCE_READ_ALL_PERMISSION = 'attendance:read-all';
exports.WORK_SESSIONS_READ_ALL_PERMISSION = 'work-sessions:read-all';
exports.ACTIVITY_READ_ALL_PERMISSION = 'activity:read-all';
exports.ATTENDANCE_CORRECT_PERMISSION = 'attendance:correct';
let AttendanceAccessService = class AttendanceAccessService {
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
    async assertOwnOrElevated(userId, readAllPermission, targetEmployeeId) {
        const isElevated = await this.hasPermission(userId, readAllPermission);
        if (isElevated) {
            return { employeeId: null, isElevated: true };
        }
        const employeeId = await this.requireEmployeeId(userId);
        if (targetEmployeeId && targetEmployeeId !== employeeId) {
            throw new common_1.ForbiddenException('You can only access your own attendance records');
        }
        return { employeeId, isElevated: false };
    }
};
exports.AttendanceAccessService = AttendanceAccessService;
exports.AttendanceAccessService = AttendanceAccessService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        rbac_service_1.RbacService])
], AttendanceAccessService);
//# sourceMappingURL=attendance-access.service.js.map