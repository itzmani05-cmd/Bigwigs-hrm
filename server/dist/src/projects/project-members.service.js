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
exports.ProjectMembersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const project_access_service_1 = require("./project-access.service");
const MEMBER_INCLUDE = {
    employee: {
        select: {
            id: true,
            employeeCode: true,
            firstName: true,
            lastName: true,
            displayName: true,
            profilePhotoUrl: true,
            designation: { select: { id: true, name: true } },
            department: { select: { id: true, name: true } },
            user: { select: { id: true, email: true } },
        },
    },
};
let ProjectMembersService = class ProjectMembersService {
    prisma;
    access;
    constructor(prisma, access) {
        this.prisma = prisma;
        this.access = access;
    }
    async list(projectId, userId) {
        await this.access.assertMember(projectId, userId);
        return this.prisma.projectMember.findMany({
            where: { projectId, isActive: true },
            include: MEMBER_INCLUDE,
            orderBy: { joinedAt: 'asc' },
        });
    }
    async add(projectId, dto, userId) {
        await this.access.assertManager(projectId, userId);
        const employee = await this.prisma.employee.findUnique({
            where: { id: dto.employeeId },
        });
        if (!employee) {
            throw new common_1.NotFoundException('Employee not found');
        }
        const existing = await this.prisma.projectMember.findUnique({
            where: {
                projectId_employeeId: { projectId, employeeId: dto.employeeId },
            },
        });
        if (existing && existing.isActive) {
            throw new common_1.ConflictException('This employee is already a project member');
        }
        if (existing) {
            return this.prisma.projectMember.update({
                where: { id: existing.id },
                data: {
                    isActive: true,
                    role: dto.role ?? existing.role,
                    joinedAt: new Date(),
                    leftAt: null,
                },
                include: MEMBER_INCLUDE,
            });
        }
        return this.prisma.projectMember.create({
            data: {
                projectId,
                employeeId: dto.employeeId,
                role: dto.role ?? 'MEMBER',
                joinedAt: new Date(),
            },
            include: MEMBER_INCLUDE,
        });
    }
    async updateRole(projectId, memberId, dto, userId) {
        await this.access.assertManager(projectId, userId);
        const member = await this.getOwned(projectId, memberId);
        if (member.role === 'OWNER' && dto.role !== 'OWNER') {
            const otherOwners = await this.prisma.projectMember.count({
                where: {
                    projectId,
                    role: 'OWNER',
                    isActive: true,
                    id: { not: memberId },
                },
            });
            if (otherOwners === 0) {
                throw new common_1.ConflictException('A project must have at least one owner');
            }
        }
        return this.prisma.projectMember.update({
            where: { id: memberId },
            data: { role: dto.role },
            include: MEMBER_INCLUDE,
        });
    }
    async remove(projectId, memberId, userId) {
        await this.access.assertManager(projectId, userId);
        const member = await this.getOwned(projectId, memberId);
        if (member.role === 'OWNER') {
            const otherOwners = await this.prisma.projectMember.count({
                where: {
                    projectId,
                    role: 'OWNER',
                    isActive: true,
                    id: { not: memberId },
                },
            });
            if (otherOwners === 0) {
                throw new common_1.ConflictException('Cannot remove the last owner of a project');
            }
        }
        await this.prisma.projectMember.update({
            where: { id: memberId },
            data: { isActive: false, leftAt: new Date() },
        });
    }
    async getOwned(projectId, memberId) {
        const member = await this.prisma.projectMember.findUnique({
            where: { id: memberId },
        });
        if (!member || member.projectId !== projectId || !member.isActive) {
            throw new common_1.NotFoundException('Project member not found');
        }
        return member;
    }
};
exports.ProjectMembersService = ProjectMembersService;
exports.ProjectMembersService = ProjectMembersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        project_access_service_1.ProjectAccessService])
], ProjectMembersService);
//# sourceMappingURL=project-members.service.js.map