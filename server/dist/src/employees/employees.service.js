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
exports.EmployeesService = void 0;
const common_1 = require("@nestjs/common");
const bcrypt = __importStar(require("bcryptjs"));
const prisma_service_1 = require("../prisma/prisma.service");
const PASSWORD_SALT_ROUNDS = 10;
const EMPLOYEE_INCLUDE = {
    department: true,
    designation: true,
    shift: true,
    reportingManager: true,
    user: { select: { id: true, email: true, isActive: true } },
};
let EmployeesService = class EmployeesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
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
        const [items, total] = await this.prisma.$transaction([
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
        const passwordHash = await bcrypt.hash(dto.password, PASSWORD_SALT_ROUNDS);
        const user = await this.prisma.user.create({
            data: { email: dto.email, passwordHash },
        });
        return this.prisma.employee.create({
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
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], EmployeesService);
//# sourceMappingURL=employees.service.js.map