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
exports.ProjectsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const project_access_service_1 = require("./project-access.service");
const PROJECT_OWNER_SELECT = {
    id: true,
    employeeCode: true,
    firstName: true,
    lastName: true,
    displayName: true,
    profilePhotoUrl: true,
};
const PROJECT_INCLUDE = {
    owner: { select: PROJECT_OWNER_SELECT },
    _count: {
        select: { members: true, boards: true, tasks: true, targets: true },
    },
};
let ProjectsService = class ProjectsService {
    prisma;
    access;
    constructor(prisma, access) {
        this.prisma = prisma;
        this.access = access;
    }
    async list(query, userId) {
        const page = query.page ?? 1;
        const limit = query.limit ?? 20;
        const fullAccess = await this.access.hasFullAccess(userId);
        const where = {
            status: query.status,
            priority: query.priority,
            OR: query.search
                ? [
                    { name: { contains: query.search, mode: 'insensitive' } },
                    {
                        projectCode: {
                            contains: query.search,
                            mode: 'insensitive',
                        },
                    },
                ]
                : undefined,
            members: fullAccess
                ? undefined
                : {
                    some: {
                        employeeId: await this.access.requireEmployeeId(userId),
                        isActive: true,
                    },
                },
        };
        const [items, total] = await this.prisma.$transaction([
            this.prisma.project.findMany({
                where,
                include: PROJECT_INCLUDE,
                orderBy: { createdAt: 'desc' },
                skip: (page - 1) * limit,
                take: limit,
            }),
            this.prisma.project.count({ where }),
        ]);
        return { items, total, page, limit };
    }
    async get(id, userId) {
        await this.access.assertMember(id, userId);
        const project = await this.prisma.project.findUnique({
            where: { id },
            include: PROJECT_INCLUDE,
        });
        if (!project) {
            throw new common_1.NotFoundException('Project not found');
        }
        const [totalTasks, completedTasks] = await Promise.all([
            this.prisma.task.count({ where: { projectId: id, isArchived: false } }),
            this.prisma.task.count({
                where: { projectId: id, isArchived: false, group: { isDone: true } },
            }),
        ]);
        return {
            ...project,
            taskProgress: {
                total: totalTasks,
                completed: completedTasks,
                percent: totalTasks === 0
                    ? 0
                    : Math.round((completedTasks / totalTasks) * 100),
            },
        };
    }
    async create(dto, userId) {
        await this.assertCodeFree(dto.projectCode);
        const fullAccess = await this.access.hasFullAccess(userId);
        const employee = await this.prisma.employee.findUnique({
            where: { userId },
            select: { id: true },
        });
        const employeeId = employee?.id ?? null;
        if (!fullAccess && !employeeId) {
            throw new common_1.ForbiddenException('Your account is not linked to an employee profile');
        }
        return this.prisma.$transaction(async (tx) => {
            const project = await tx.project.create({
                data: {
                    name: dto.name,
                    description: dto.description,
                    projectCode: dto.projectCode,
                    status: dto.status,
                    priority: dto.priority,
                    startDate: dto.startDate ? new Date(dto.startDate) : undefined,
                    endDate: dto.endDate ? new Date(dto.endDate) : undefined,
                    ownerId: dto.ownerId ?? employeeId ?? undefined,
                    createdBy: userId,
                    updatedBy: userId,
                },
                include: PROJECT_INCLUDE,
            });
            if (employeeId) {
                await tx.projectMember.create({
                    data: {
                        projectId: project.id,
                        employeeId,
                        role: 'OWNER',
                        joinedAt: new Date(),
                    },
                });
            }
            return project;
        });
    }
    async update(id, dto, userId) {
        await this.access.assertManager(id, userId);
        if (dto.projectCode) {
            await this.assertCodeFree(dto.projectCode, id);
        }
        return this.prisma.project.update({
            where: { id },
            data: {
                name: dto.name,
                description: dto.description,
                projectCode: dto.projectCode,
                status: dto.status,
                priority: dto.priority,
                startDate: dto.startDate ? new Date(dto.startDate) : undefined,
                endDate: dto.endDate ? new Date(dto.endDate) : undefined,
                ownerId: dto.ownerId,
                isArchived: dto.isArchived,
                updatedBy: userId,
            },
            include: PROJECT_INCLUDE,
        });
    }
    async remove(id, userId) {
        await this.access.assertRole(id, userId, ['OWNER']);
        await this.prisma.project.delete({ where: { id } });
    }
    async assertCodeFree(projectCode, excludeId) {
        const existing = await this.prisma.project.findFirst({
            where: { projectCode, id: excludeId ? { not: excludeId } : undefined },
        });
        if (existing) {
            throw new common_1.ConflictException('A project with this code already exists');
        }
    }
};
exports.ProjectsService = ProjectsService;
exports.ProjectsService = ProjectsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        project_access_service_1.ProjectAccessService])
], ProjectsService);
//# sourceMappingURL=projects.service.js.map