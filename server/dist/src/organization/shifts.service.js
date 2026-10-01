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
exports.ShiftsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_errors_1 = require("../common/prisma-errors");
const prisma_service_1 = require("../prisma/prisma.service");
let ShiftsService = class ShiftsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    list() {
        return this.prisma.shift.findMany({ orderBy: { name: 'asc' } });
    }
    async get(id) {
        const shift = await this.prisma.shift.findUnique({ where: { id } });
        if (!shift) {
            throw new common_1.NotFoundException('Shift not found');
        }
        return shift;
    }
    async create(dto) {
        await this.assertCodeFree(dto.code);
        return this.prisma.shift.create({
            data: {
                ...dto,
                startTime: this.toTime(dto.startTime),
                endTime: this.toTime(dto.endTime),
            },
        });
    }
    async update(id, dto) {
        await this.get(id);
        if (dto.code) {
            await this.assertCodeFree(dto.code, id);
        }
        return this.prisma.shift.update({
            where: { id },
            data: {
                ...dto,
                startTime: dto.startTime ? this.toTime(dto.startTime) : undefined,
                endTime: dto.endTime ? this.toTime(dto.endTime) : undefined,
            },
        });
    }
    async remove(id) {
        await this.get(id);
        try {
            await this.prisma.shift.delete({ where: { id } });
        }
        catch (error) {
            (0, prisma_errors_1.rethrowIfInUse)(error, 'shift');
        }
    }
    toTime(value) {
        return new Date(`1970-01-01T${value}:00.000Z`);
    }
    async assertCodeFree(code, excludeId) {
        const existing = await this.prisma.shift.findFirst({
            where: { code, id: excludeId ? { not: excludeId } : undefined },
        });
        if (existing) {
            throw new common_1.ConflictException('A shift with this code already exists');
        }
    }
};
exports.ShiftsService = ShiftsService;
exports.ShiftsService = ShiftsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ShiftsService);
//# sourceMappingURL=shifts.service.js.map