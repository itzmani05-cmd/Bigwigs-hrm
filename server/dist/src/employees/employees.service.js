"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeesService = exports.DEFAULT_EMPLOYEE_ROLE = void 0;
const common_1 = require("@nestjs/common");
const bcrypt = __importStar(require("bcryptjs"));
const prisma_service_1 = require("../prisma/prisma.service");
const rbac_service_1 = require("../rbac/rbac.service");
const PASSWORD_SALT_ROUNDS = 10;
exports.DEFAULT_EMPLOYEE_ROLE = 'Employee';
const ONBOARDING_ROLES = [
    exports.DEFAULT_EMPLOYEE_ROLE,
    'Team Leader',
    'Project Manager',
];
const SUPER_ADMIN_ROLE = 'Super Admin';
const EMPLOYEE_INCLUDE = {
    department: true,
    designation: true,
    shift: true,
    reportingManager: true,
    user: {
        select: {
            id: true,
            email: true,
            isActive: true,
            userRoles: {
                where: { revokedAt: null },
                select: { role: { select: { name: true } } },
            },
        },
    },
};
let EmployeesService = class EmployeesService {
    prisma;
    rbacService;
    constructor(prisma, rbacService) {
        this.prisma = prisma;
        this.rbacService = rbacService;
    }
    async listAssignableRoles(actorUserId) {
        const [roles, keys] = await Promise.all([
            this.prisma.role.findMany({
                where: { isActive: true },
                select: { id: true, name: true, description: true },
                orderBy: { name: 'asc' },
            }),
            this.rbacService.getUserPermissionKeys(actorUserId),
        ]);
        return roles.filter((role) => this.canGrantRole(role.name, keys));
    }
    canGrantRole(roleName, actorKeys) {
        if (ONBOARDING_ROLES.includes(roleName))
            return true;
        if (roleName === SUPER_ADMIN_ROLE)
            return actorKeys.has('roles:create');
        return actorKeys.has('user-roles:assign');
    }
    async resolveRoleForNewEmployee(roleId, actorUserId) {
        const role = roleId
            ? await this.prisma.role.findUnique({ where: { id: roleId } })
            : await this.prisma.role.findUnique({
                where: { name: exports.DEFAULT_EMPLOYEE_ROLE },
            });
        if (!role || !role.isActive) {
            throw roleId
                ? new common_1.BadRequestException('Selected role does not exist or is inactive')
                : new common_1.BadRequestException(`The default "${exports.DEFAULT_EMPLOYEE_ROLE}" role is missing — run the seed or pick a role`);
        }
        const keys = await this.rbacService.getUserPermissionKeys(actorUserId);
        if (!this.canGrantRole(role.name, keys)) {
            throw new common_1.ForbiddenException(`You are not allowed to grant the "${role.name}" role`);
        }
        return role;
    }
    async list(query) {
        const page = query.page ?? 1;
        const limit = query.limit ?? 20;
        const where = {
            departmentId: query.departmentId,
            designationId: query.designationId,
            employmentStatus: query.employmentStatus,
            OR: query.search
                ? [
                    {
                        firstName: {
                            contains: query.search,
                            mode: 'insensitive',
                        },
                    },
                    {
                        lastName: {
                            contains: query.search,
                            mode: 'insensitive',
                        },
                    },
                    {
                        employeeCode: {
                            contains: query.search,
                            mode: 'insensitive',
                        },
                    },
                    {
                        user: {
                            email: { contains: query.search, mode: 'insensitive' },
                        },
                    },
                ]
                : undefined,
        };
        const [items, total] = await Promise.all([
            this.prisma.employee.findMany({
                where,
                include: EMPLOYEE_INCLUDE,
                orderBy: { createdAt: 'desc' },
                skip: (page - 1) * limit,
                take: limit,
            }),
            this.prisma.employee.count({ where }),
        ]);
        return { items, total, page, limit };
    }
    async get(id) {
        const employee = await this.prisma.employee.findUnique({
            where: { id },
            include: EMPLOYEE_INCLUDE,
        });
        if (!employee) {
            throw new common_1.NotFoundException('Employee not found');
        }
        return employee;
    }
    async create(dto, createdBy) {
        const [existingUser, existingCode] = await Promise.all([
            this.prisma.user.findUnique({ where: { email: dto.email } }),
            this.prisma.employee.findUnique({
                where: { employeeCode: dto.employeeCode },
            }),
        ]);
        if (existingUser) {
            throw new common_1.ConflictException('A user with this email already exists');
        }
        if (existingCode) {
            throw new common_1.ConflictException('An employee with this code already exists');
        }
        const role = await this.resolveRoleForNewEmployee(dto.roleId, createdBy);
        const passwordHash = await bcrypt.hash(dto.password, PASSWORD_SALT_ROUNDS);
        return this.prisma.$transaction(async (tx) => {
            const user = await tx.user.create({
                data: { email: dto.email, passwordHash },
            });
            await tx.userRole.create({
                data: {
                    userId: user.id,
                    roleId: role.id,
                    assignedBy: createdBy,
                    assignedAt: new Date(),
                },
            });
            return tx.employee.create({
                data: {
                    userId: user.id,
                    employeeCode: dto.employeeCode,
                    firstName: dto.firstName,
                    lastName: dto.lastName,
                    displayName: dto.displayName,
                    departmentId: dto.departmentId,
                    designationId: dto.designationId,
                    shiftId: dto.shiftId,
                    employmentType: dto.employmentType,
                    joiningDate: new Date(dto.joiningDate),
                    reportingManagerId: dto.reportingManagerId,
                    workLocation: dto.workLocation,
                    createdBy,
                    updatedBy: createdBy,
                },
                include: EMPLOYEE_INCLUDE,
            });
        });
    }
    async update(id, dto, updatedBy) {
        await this.get(id);
        return this.prisma.employee.update({
            where: { id },
            data: {
                ...dto,
                exitDate: dto.exitDate ? new Date(dto.exitDate) : undefined,
                updatedBy,
            },
            include: EMPLOYEE_INCLUDE,
        });
    }
    async setActiveStatus(id, isActive, updatedBy) {
        const employee = await this.get(id);
        await this.prisma.$transaction([
            this.prisma.employee.update({
                where: { id },
                data: { employmentStatus: isActive ? 'ACTIVE' : 'INACTIVE', updatedBy },
            }),
            this.prisma.user.update({
                where: { id: employee.userId },
                data: { isActive },
            }),
        ]);
        return this.get(id);
    }
};
exports.EmployeesService = EmployeesService;
exports.EmployeesService = EmployeesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        rbac_service_1.RbacService])
], EmployeesService);
//# sourceMappingURL=employees.service.js.map