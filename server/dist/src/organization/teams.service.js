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
exports.TeamsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let TeamsService = class TeamsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    list() {
        return this.prisma.team.findMany({
            include: { department: true, teamLeader: true },
            orderBy: { name: 'asc' },
        });
    }
    async get(id) {
        const team = await this.prisma.team.findUnique({
            where: { id },
            include: {
                department: true,
                teamLeader: true,
                members: { include: { employee: true } },
            },
        });
        if (!team) {
            throw new common_1.NotFoundException('Team not found');
        }
        return team;
    }
    async create(dto) {
        await this.assertCodeFree(dto.code);
        return this.prisma.team.create({ data: dto });
    }
    async update(id, dto) {
        await this.get(id);
        if (dto.code) {
            await this.assertCodeFree(dto.code, id);
        }
        return this.prisma.team.update({ where: { id }, data: dto });
    }
    async remove(id) {
        await this.get(id);
        await this.prisma.team.delete({ where: { id } });
    }
    async listMembers(teamId) {
        await this.get(teamId);
        return this.prisma.teamMember.findMany({
            where: { teamId, isActive: true },
            include: { employee: true },
        });
    }
    async addMember(teamId, dto) {
        await this.get(teamId);
        const existing = await this.prisma.teamMember.findUnique({
            where: { teamId_employeeId: { teamId, employeeId: dto.employeeId } },
        });
        if (existing && existing.isActive) {
            throw new common_1.ConflictException('Employee is already a member of this team');
        }
        if (existing) {
            return this.prisma.teamMember.update({
                where: { id: existing.id },
                data: { isActive: true, joinedAt: new Date(), leftAt: null },
            });
        }
        return this.prisma.teamMember.create({
            data: { teamId, employeeId: dto.employeeId, joinedAt: new Date() },
        });
    }
    async removeMember(teamId, employeeId) {
        const existing = await this.prisma.teamMember.findUnique({
            where: { teamId_employeeId: { teamId, employeeId } },
        });
        if (!existing || !existing.isActive) {
            throw new common_1.NotFoundException('This employee is not an active member of the team');
        }
        await this.prisma.teamMember.update({
            where: { id: existing.id },
            data: { isActive: false, leftAt: new Date() },
        });
    }
    async assertCodeFree(code, excludeId) {
        const existing = await this.prisma.team.findFirst({
            where: { code, id: excludeId ? { not: excludeId } : undefined },
        });
        if (existing) {
            throw new common_1.ConflictException('A team with this code already exists');
        }
    }
};
exports.TeamsService = TeamsService;
exports.TeamsService = TeamsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TeamsService);
//# sourceMappingURL=teams.service.js.map