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
exports.TasksService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const project_access_service_1 = require("../projects/project-access.service");
const ASSIGNEE_EMPLOYEE_SELECT = {
    id: true,
    employeeCode: true,
    firstName: true,
    lastName: true,
    displayName: true,
    profilePhotoUrl: true,
};
const TASK_LIST_INCLUDE = {
    assignees: { include: { employee: { select: ASSIGNEE_EMPLOYEE_SELECT } } },
    _count: { select: { comments: true, attachments: true } },
};
const TASK_DETAIL_INCLUDE = {
    ...TASK_LIST_INCLUDE,
    group: {
        include: { board: { select: { id: true, name: true, projectId: true } } },
    },
};
const shapeTaskDetail = (task) => {
    const { group, ...rest } = task;
    const { board, ...groupRest } = group;
    return { ...rest, group: groupRest, board };
};
let TasksService = class TasksService {
    prisma;
    access;
    constructor(prisma, access) {
        this.prisma = prisma;
        this.access = access;
    }
    async list(boardId, query, userId) {
        const projectId = await this.access.projectIdForBoard(boardId);
        await this.access.assertMember(projectId, userId);
        return this.prisma.task.findMany({
            where: {
                group: { boardId },
                isArchived: false,
                groupId: query.groupId,
                priority: query.priority,
                assignees: query.assigneeId
                    ? { some: { employeeId: query.assigneeId } }
                    : undefined,
                title: query.search
                    ? { contains: query.search, mode: 'insensitive' }
                    : undefined,
            },
            include: TASK_LIST_INCLUDE,
            orderBy: [{ groupId: 'asc' }, { position: 'asc' }],
        });
    }
    async get(taskId, userId) {
        const projectId = await this.access.projectIdForTask(taskId);
        await this.access.assertMember(projectId, userId);
        const task = await this.prisma.task.findUnique({
            where: { id: taskId },
            include: TASK_DETAIL_INCLUDE,
        });
        if (!task) {
            throw new common_1.NotFoundException('Task not found');
        }
        return shapeTaskDetail(task);
    }
    async create(boardId, dto, userId) {
        const projectId = await this.access.projectIdForBoard(boardId);
        await this.access.assertMember(projectId, userId);
        const group = dto.groupId
            ? await this.prisma.boardGroup.findUnique({ where: { id: dto.groupId } })
            : await this.prisma.boardGroup.findFirst({
                where: { boardId },
                orderBy: { position: 'asc' },
            });
        if (!group || group.boardId !== boardId) {
            throw new common_1.BadRequestException('Group must belong to this board');
        }
        const last = await this.prisma.task.findFirst({
            where: { groupId: group.id },
            orderBy: { position: 'desc' },
            select: { position: true },
        });
        const task = await this.prisma.task.create({
            data: {
                groupId: group.id,
                title: dto.title,
                description: dto.description,
                priority: dto.priority,
                startDate: dto.startDate ? new Date(dto.startDate) : undefined,
                dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
                position: (last?.position ?? -1) + 1,
                createdBy: userId,
            },
            include: TASK_LIST_INCLUDE,
        });
        return task;
    }
    async update(taskId, dto, userId) {
        const projectId = await this.access.projectIdForTask(taskId);
        await this.access.assertMember(projectId, userId);
        const task = await this.prisma.task.update({
            where: { id: taskId },
            data: {
                title: dto.title,
                description: dto.description,
                priority: dto.priority,
                startDate: dto.startDate ? new Date(dto.startDate) : undefined,
                dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
                isArchived: dto.isArchived,
            },
            include: TASK_DETAIL_INCLUDE,
        });
        return shapeTaskDetail(task);
    }
    async remove(taskId, userId) {
        const projectId = await this.access.projectIdForTask(taskId);
        await this.access.assertManager(projectId, userId);
        await this.prisma.task.delete({ where: { id: taskId } });
    }
    async move(taskId, dto, userId) {
        const projectId = await this.access.projectIdForTask(taskId);
        await this.access.assertMember(projectId, userId);
        const task = await this.prisma.task.findUnique({
            where: { id: taskId },
            include: { group: { select: { boardId: true } } },
        });
        if (!task) {
            throw new common_1.NotFoundException('Task not found');
        }
        const targetGroup = await this.prisma.boardGroup.findUnique({
            where: { id: dto.groupId },
        });
        if (!targetGroup || targetGroup.boardId !== task.group.boardId) {
            throw new common_1.BadRequestException('Target group must belong to the same board');
        }
        const siblingIds = (await this.prisma.task.findMany({
            where: { groupId: dto.groupId, id: { not: taskId } },
            orderBy: { position: 'asc' },
            select: { id: true },
        })).map((sibling) => sibling.id);
        const insertAt = dto.position !== undefined
            ? Math.min(dto.position, siblingIds.length)
            : siblingIds.length;
        siblingIds.splice(insertAt, 0, taskId);
        const completedAt = targetGroup.isDone
            ? (task.completedAt ?? new Date())
            : null;
        await this.prisma.$transaction(siblingIds.map((id, index) => id === taskId
            ? this.prisma.task.update({
                where: { id },
                data: { position: index, groupId: dto.groupId, completedAt },
            })
            : this.prisma.task.update({
                where: { id },
                data: { position: index },
            })));
        return this.get(taskId, userId);
    }
    async reorder(taskId, dto, userId) {
        const projectId = await this.access.projectIdForTask(taskId);
        await this.access.assertMember(projectId, userId);
        const task = await this.prisma.task.findUnique({ where: { id: taskId } });
        if (!task) {
            throw new common_1.NotFoundException('Task not found');
        }
        const siblingIds = (await this.prisma.task.findMany({
            where: { groupId: task.groupId, id: { not: taskId } },
            orderBy: { position: 'asc' },
            select: { id: true },
        })).map((sibling) => sibling.id);
        const insertAt = Math.min(dto.position, siblingIds.length);
        siblingIds.splice(insertAt, 0, taskId);
        await this.prisma.$transaction(siblingIds.map((id, index) => this.prisma.task.update({ where: { id }, data: { position: index } })));
        return this.get(taskId, userId);
    }
};
exports.TasksService = TasksService;
exports.TasksService = TasksService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        project_access_service_1.ProjectAccessService])
], TasksService);
//# sourceMappingURL=tasks.service.js.map