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
exports.ClientIndustriesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const billing_util_1 = require("../billing.util");
let ClientIndustriesService = class ClientIndustriesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    list(includeInactive = false) {
        return this.prisma.clientIndustry.findMany({
            where: includeInactive ? undefined : { isActive: true },
            orderBy: { name: 'asc' },
            include: { _count: { select: { clients: true } } },
        });
    }
    async create(dto) {
        try {
            return await this.prisma.clientIndustry.create({
                data: {
                    name: dto.name,
                    label: dto.label || dto.name,
                    isActive: dto.isActive,
                },
            });
        }
        catch (error) {
            return (0, billing_util_1.rethrowIfDuplicate)(error, `Industry "${dto.name}" already exists`);
        }
    }
    async update(id, dto) {
        await this.assertExists(id);
        try {
            return await this.prisma.clientIndustry.update({
                where: { id },
                data: { name: dto.name, label: dto.label, isActive: dto.isActive },
            });
        }
        catch (error) {
            return (0, billing_util_1.rethrowIfDuplicate)(error, `Industry "${dto.name}" already exists`);
        }
    }
    async remove(id) {
        await this.assertExists(id);
        const inUse = await this.prisma.client.count({ where: { industryId: id } });
        if (inUse > 0) {
            throw new common_1.ConflictException(`This industry is used by ${inUse} client(s). Deactivate it instead of deleting it.`);
        }
        await this.prisma.clientIndustry.delete({ where: { id } });
    }
    async assertExists(id) {
        const found = await this.prisma.clientIndustry.findUnique({
            where: { id },
            select: { id: true },
        });
        if (!found)
            throw (0, billing_util_1.notFound)('Industry');
    }
};
exports.ClientIndustriesService = ClientIndustriesService;
exports.ClientIndustriesService = ClientIndustriesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ClientIndustriesService);
//# sourceMappingURL=client-industries.service.js.map