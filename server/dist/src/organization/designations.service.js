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
exports.DesignationsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_errors_1 = require("../common/prisma-errors");
const prisma_service_1 = require("../prisma/prisma.service");
let DesignationsService = class DesignationsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    list() {
        return this.prisma.designation.findMany({ orderBy: { name: 'asc' } });
    }
    async get(id) {
        const designation = await this.prisma.designation.findUnique({
            where: { id },
        });
        if (!designation) {
            throw new common_1.NotFoundException('Designation not found');
        }
        return designation;
    }
    async create(dto) {
        await this.assertCodeFree(dto.code);
        return this.prisma.designation.create({ data: dto });
    }
    async update(id, dto) {
        await this.get(id);
        if (dto.code) {
            await this.assertCodeFree(dto.code, id);
        }
        return this.prisma.designation.update({ where: { id }, data: dto });
    }
    async remove(id) {
        await this.get(id);
        try {
            await this.prisma.designation.delete({ where: { id } });
        }
        catch (error) {
            (0, prisma_errors_1.rethrowIfInUse)(error, 'designation');
        }
    }
    async assertCodeFree(code, excludeId) {
        const existing = await this.prisma.designation.findFirst({
            where: { code, id: excludeId ? { not: excludeId } : undefined },
        });
        if (existing) {
            throw new common_1.ConflictException('A designation with this code already exists');
        }
    }
};
exports.DesignationsService = DesignationsService;
exports.DesignationsService = DesignationsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], DesignationsService);
//# sourceMappingURL=designations.service.js.map