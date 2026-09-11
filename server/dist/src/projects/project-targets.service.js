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
exports.ProjectTargetsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("../../generated/prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const project_access_service_1 = require("./project-access.service");
const toDecimal = (value) => new client_1.Prisma.Decimal(value);
const withPercent = (target) => {
    const targetValue = target.targetValue.toNumber();
    const currentValue = target.currentValue.toNumber();
    const percent = targetValue <= 0
        ? 0
        : Math.min(100, Math.round((currentValue / targetValue) * 100));
    return { ...target, targetValue, currentValue, percentComplete: percent };
};
let ProjectTargetsService = class ProjectTargetsService {
    prisma;
    access;
    constructor(prisma, access) {
        this.prisma = prisma;
        this.access = access;
    }
    async list(projectId, userId) {
        await this.access.assertMember(projectId, userId);
        const targets = await this.prisma.projectTarget.findMany({
            where: { projectId },
            orderBy: { createdAt: 'asc' },
        });
        return targets.map(withPercent);
    }
    async create(projectId, dto, userId) {
        await this.access.assertManager(projectId, userId);
        if (dto.currentValue !== undefined && dto.currentValue > dto.targetValue) {
            throw new common_1.BadRequestException('Current value cannot exceed the target value');
        }
        const target = await this.prisma.projectTarget.create({
            data: {
                projectId,
                title: dto.title,
                description: dto.description,
                targetValue: toDecimal(dto.targetValue),
                currentValue: toDecimal(dto.currentValue ?? 0),
                unit: dto.unit,
                startDate: dto.startDate ? new Date(dto.startDate) : undefined,
                dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
                status: dto.status,
                createdBy: userId,
            },
        });
        return withPercent(target);
    }
    async update(projectId, targetId, dto, userId) {
        await this.access.assertManager(projectId, userId);
        const existing = await this.getOwned(projectId, targetId);
        const nextTargetValue = dto.targetValue ?? existing.targetValue.toNumber();
        const nextCurrentValue = dto.currentValue ?? existing.currentValue.toNumber();
        if (nextCurrentValue > nextTargetValue) {
            throw new common_1.BadRequestException('Current value cannot exceed the target value');
        }
        if (nextTargetValue <= 0) {
            throw new common_1.BadRequestException('Target value must be greater than zero');
        }
        const status = dto.status ??
            (nextCurrentValue >= nextTargetValue ? 'COMPLETED' : existing.status);
        const target = await this.prisma.projectTarget.update({
            where: { id: targetId },
            data: {
                title: dto.title,
                description: dto.description,
                targetValue: dto.targetValue !== undefined
                    ? toDecimal(dto.targetValue)
                    : undefined,
                currentValue: dto.currentValue !== undefined
                    ? toDecimal(dto.currentValue)
                    : undefined,
                unit: dto.unit,
                startDate: dto.startDate ? new Date(dto.startDate) : undefined,
                dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
                status,
            },
        });
        return withPercent(target);
    }
    async remove(projectId, targetId, userId) {
        await this.access.assertManager(projectId, userId);
        await this.getOwned(projectId, targetId);
        await this.prisma.projectTarget.delete({ where: { id: targetId } });
    }
    async getOwned(projectId, targetId) {
        const target = await this.prisma.projectTarget.findUnique({
            where: { id: targetId },
        });
        if (!target || target.projectId !== projectId) {
            throw new common_1.NotFoundException('Project target not found');
        }
        return target;
    }
};
exports.ProjectTargetsService = ProjectTargetsService;
exports.ProjectTargetsService = ProjectTargetsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        project_access_service_1.ProjectAccessService])
], ProjectTargetsService);
//# sourceMappingURL=project-targets.service.js.map