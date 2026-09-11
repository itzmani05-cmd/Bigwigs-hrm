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
exports.TaskAssigneesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const project_access_service_1 = require("../projects/project-access.service");
const ASSIGNEE_INCLUDE = {
    employee: {
        select: {
            id: true,
            employeeCode: true,
            firstName: true,
            lastName: true,
            displayName: true,
            profilePhotoUrl: true,
        },
    },
};
let TaskAssigneesService = class TaskAssigneesService {
    prisma;
    access;
    constructor(prisma, access) {
        this.prisma = prisma;
        this.access = access;
    }
    async list(taskId, userId) {
        const projectId = await this.access.projectIdForTask(taskId);
        await this.access.assertMember(projectId, userId);
        return this.prisma.taskAssignee.findMany({
            where: { taskId },
            include: ASSIGNEE_INCLUDE,
            orderBy: { assignedAt: 'asc' },
        });
    }
    async add(taskId, dto, userId) {
        const projectId = await this.access.projectIdForTask(taskId);
        await this.access.assertMember(projectId, userId);
        const membership = await this.prisma.projectMember.findUnique({
            where: {
                projectId_employeeId: { projectId, employeeId: dto.employeeId },
            },
        });
        if (!membership || !membership.isActive) {
            throw new common_1.NotFoundException('Only active project members can be assigned to tasks');
        }
        const existing = await this.prisma.taskAssignee.findUnique({
            where: { taskId_employeeId: { taskId, employeeId: dto.employeeId } },
        });
        if (existing) {
            throw new common_1.ConflictException('This employee is already assigned to the task');
        }
        return this.prisma.taskAssignee.create({
            data: { taskId, employeeId: dto.employeeId, assignedBy: userId },
            include: ASSIGNEE_INCLUDE,
        });
    }
    async remove(taskId, employeeId, userId) {
        const projectId = await this.access.projectIdForTask(taskId);
        await this.access.assertMember(projectId, userId);
        const existing = await this.prisma.taskAssignee.findUnique({
            where: { taskId_employeeId: { taskId, employeeId } },
        });
        if (!existing) {
            throw new common_1.NotFoundException('This employee is not assigned to the task');
        }
        await this.prisma.taskAssignee.delete({ where: { id: existing.id } });
    }
};
exports.TaskAssigneesService = TaskAssigneesService;
exports.TaskAssigneesService = TaskAssigneesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        project_access_service_1.ProjectAccessService])
], TaskAssigneesService);
//# sourceMappingURL=task-assignees.service.js.map