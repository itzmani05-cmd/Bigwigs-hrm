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
exports.DepartmentsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_errors_1 = require("../common/prisma-errors");
const prisma_service_1 = require("../prisma/prisma.service");
let DepartmentsService = class DepartmentsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    list() {
        return this.prisma.department.findMany({ orderBy: { name: 'asc' } });
    }
    async get(id) {
        const department = await this.prisma.department.findUnique({
            where: { id },
        });
        if (!department) {
            throw new common_1.NotFoundException('Department not found');
        }
        return department;
    }
    async create(dto) {
        await this.assertCodeAndNameFree(dto.code, dto.name);
        return this.prisma.department.create({ data: dto });
    }
    async update(id, dto) {
        await this.get(id);
        if (dto.code || dto.name) {
            await this.assertCodeAndNameFree(dto.code, dto.name, id);
        }
        return this.prisma.department.update({ where: { id }, data: dto });
    }
    async remove(id) {
        await this.get(id);
        try {
            await this.prisma.department.delete({ where: { id } });
        }
        catch (error) {
            (0, prisma_errors_1.rethrowIfInUse)(error, 'department');
        }
    }
    async assertCodeAndNameFree(code, name, excludeId) {
        if (!code && !name) {
            return;
        }
        const existing = await this.prisma.department.findFirst({
            where: {
                id: excludeId ? { not: excludeId } : undefined,
                OR: [code ? { code } : undefined, name ? { name } : undefined].filter(Boolean),
            },
        });
        if (existing) {
            throw new common_1.ConflictException('A department with this name or code already exists');
        }
    }
};
exports.DepartmentsService = DepartmentsService;
exports.DepartmentsService = DepartmentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], DepartmentsService);
//# sourceMappingURL=departments.service.js.map