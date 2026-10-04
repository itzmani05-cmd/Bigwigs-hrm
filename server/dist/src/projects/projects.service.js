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
const timezone_util_1 = require("../common/timezone.util");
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
    client: { select: { id: true, name: true } },
    _count: {
        select: { members: true, boards: true, targets: true },
    },
};
const projectTasksWhere = (projectIds) => ({
    isArchived: false,
    group: { board: { projectId: { in: projectIds } } },
});
const toProgress = (total, completed) => ({
    total,
    completed,
    percent: total === 0 ? 0 : Math.round((completed / total) * 100),
});
const PRIORITIES = ['LOW', 'MEDIUM', 'HIGH', 'URGENT'];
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
        return { items: await this.withTaskProgress(items), total, page, limit };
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
        const [withProgress] = await this.withTaskProgress([project]);
        return withProgress;
    }
    async summary(id, userId) {
        await this.access.assertMember(id, userId);
        const project = await this.prisma.project.findUnique({
            where: { id },
            select: { createdBy: true, createdAt: true, updatedAt: true },
        });
        if (!project) {
            throw new common_1.NotFoundException('Project not found');
        }
        const [tasks, members, creator] = await Promise.all([
            this.prisma.task.findMany({
                where: projectTasksWhere([id]),
                select: {
                    priority: true,
                    dueDate: true,
                    completedAt: true,
                    group: { select: { name: true, isDone: true, color: true } },
                    assignees: { select: { employeeId: true } },
                },
            }),
            this.prisma.projectMember.findMany({
                where: { projectId: id, isActive: true },
                orderBy: { joinedAt: 'asc' },
                select: {
                    role: true,
                    joinedAt: true,
                    employee: {
                        select: {
                            ...PROJECT_OWNER_SELECT,
                            designation: { select: { name: true } },
                        },
                    },
                },
            }),
            this.prisma.user.findUnique({
                where: { id: project.createdBy },
                select: {
                    email: true,
                    employee: {
                        select: { firstName: true, lastName: true, displayName: true },
                    },
                },
            }),
        ]);
        const todayKey = (0, timezone_util_1.toDateKey)(new Date(), (0, timezone_util_1.getCompanyTimeZone)());
        const weekAheadKey = new Date(new Date(`${todayKey}T00:00:00.000Z`).getTime() + 7 * 86_400_000)
            .toISOString()
            .slice(0, 10);
        const weekAgo = Date.now() - 7 * 86_400_000;
        const isDone = (task) => task.group.isDone;
        const dueKey = (task) => task.dueDate ? task.dueDate.toISOString().slice(0, 10) : null;
        const isOverdue = (task) => {
            const key = dueKey(task);
            return !isDone(task) && key !== null && key < todayKey;
        };
        const byStatus = new Map();
        for (const task of tasks) {
            const entry = byStatus.get(task.group.name) ?? {
                name: task.group.name,
                isDone: task.group.isDone,
                color: task.group.color,
                count: 0,
            };
            entry.count += 1;
            byStatus.set(task.group.name, entry);
        }
        const byPriority = Object.fromEntries(PRIORITIES.map((priority) => [
            priority,
            tasks.filter((task) => task.priority === priority).length,
        ]));
        const completed = tasks.filter(isDone);
        const lastCompletedAt = completed.reduce((latest, task) => task.completedAt && (!latest || task.completedAt > latest)
            ? task.completedAt
            : latest, null);
        const creatorName = creator?.employee
            ? creator.employee.displayName ||
                [creator.employee.firstName, creator.employee.lastName]
                    .filter(Boolean)
                    .join(' ')
            : null;
        return {
            createdAt: project.createdAt,
            updatedAt: project.updatedAt,
            createdBy: creator ? { name: creatorName, email: creator.email } : null,
            lastCompletedAt,
            tasks: {
                ...toProgress(tasks.length, completed.length),
                open: tasks.length - completed.length,
                overdue: tasks.filter(isOverdue).length,
                dueNext7Days: tasks.filter((task) => {
                    const key = dueKey(task);
                    return (!isDone(task) &&
                        key !== null &&
                        key >= todayKey &&
                        key <= weekAheadKey);
                }).length,
                completedLast7Days: completed.filter((task) => task.completedAt && task.completedAt.getTime() >= weekAgo).length,
                unassignedOpen: tasks.filter((task) => !isDone(task) && task.assignees.length === 0).length,
            },
            byStatus: [...byStatus.values()].sort((a, b) => Number(a.isDone) - Number(b.isDone)),
            byPriority,
            members: members.map((member) => {
                const assigned = tasks.filter((task) => task.assignees.some((assignee) => assignee.employeeId === member.employee.id));
                return {
                    role: member.role,
                    joinedAt: member.joinedAt,
                    employee: member.employee,
                    assigned: assigned.length,
                    completed: assigned.filter(isDone).length,
                    overdue: assigned.filter(isOverdue).length,
                };
            }),
        };
    }
    async withTaskProgress(projects) {
        if (projects.length === 0)
            return [];
        const tasks = await this.prisma.task.findMany({
            where: projectTasksWhere(projects.map((project) => project.id)),
            select: {
                group: {
                    select: { isDone: true, board: { select: { projectId: true } } },
                },
            },
        });
        const counts = new Map();
        for (const task of tasks) {
            const projectId = task.group.board.projectId;
            const entry = counts.get(projectId) ?? { total: 0, completed: 0 };
            entry.total += 1;
            if (task.group.isDone)
                entry.completed += 1;
            counts.set(projectId, entry);
        }
        return projects.map((project) => {
            const { total, completed } = counts.get(project.id) ?? {
                total: 0,
                completed: 0,
            };
            return {
                ...project,
                _count: { ...project._count, tasks: total },
                taskProgress: toProgress(total, completed),
            };
        });
    }
    async create(dto, userId) {
        await this.assertCodeFree(dto.projectCode);
        await this.assertClientExists(dto.clientId);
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
                    clientId: dto.clientId ?? undefined,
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
        await this.assertClientExists(dto.clientId);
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
                clientId: dto.clientId,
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
    async assertClientExists(clientId) {
        if (!clientId)
            return;
        const client = await this.prisma.client.findUnique({
            where: { id: clientId },
            select: { id: true },
        });
        if (!client) {
            throw new common_1.BadRequestException('Client not found');
        }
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