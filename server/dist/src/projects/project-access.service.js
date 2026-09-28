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
exports.ProjectAccessService = exports.PROJECT_READ_ALL_PERMISSION = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const rbac_service_1 = require("../rbac/rbac.service");
exports.PROJECT_READ_ALL_PERMISSION = 'projects:read-all';
let ProjectAccessService = class ProjectAccessService {
    prisma;
    rbacService;
    constructor(prisma, rbacService) {
        this.prisma = prisma;
        this.rbacService = rbacService;
    }
    async requireEmployeeId(userId) {
        const employee = await this.prisma.employee.findUnique({
            where: { userId },
            select: { id: true },
        });
        if (!employee) {
            throw new common_1.ForbiddenException('Your account is not linked to an employee profile');
        }
        return employee.id;
    }
    async hasFullAccess(userId) {
        const keys = await this.rbacService.getUserPermissionKeys(userId);
        return keys.has(exports.PROJECT_READ_ALL_PERMISSION);
    }
    async getMembership(projectId, employeeId) {
        return this.prisma.projectMember.findFirst({
            where: { projectId, employeeId, isActive: true },
        });
    }
    async assertProjectExists(projectId) {
        const exists = await this.prisma.project.findUnique({
            where: { id: projectId },
            select: { id: true },
        });
        if (!exists) {
            throw new common_1.NotFoundException('Project not found');
        }
    }
    async assertMember(projectId, userId) {
        const fullAccess = await this.hasFullAccess(userId);
        if (fullAccess) {
            await this.assertProjectExists(projectId);
            return { employeeId: null, isElevated: true };
        }
        const employeeId = await this.requireEmployeeId(userId);
        const membership = await this.getMembership(projectId, employeeId);
        if (!membership || !membership.isActive) {
            throw new common_1.ForbiddenException('You are not a member of this project');
        }
        return { employeeId, isElevated: false };
    }
    async assertManager(projectId, userId) {
        return this.assertRole(projectId, userId, ['OWNER', 'MANAGER']);
    }
    async assertRole(projectId, userId, roles) {
        const fullAccess = await this.hasFullAccess(userId);
        if (fullAccess) {
            await this.assertProjectExists(projectId);
            return { employeeId: null, isElevated: true };
        }
        const employeeId = await this.requireEmployeeId(userId);
        const membership = await this.getMembership(projectId, employeeId);
        if (!membership ||
            !membership.isActive ||
            !roles.includes(membership.role)) {
            throw new common_1.ForbiddenException('You do not have the required project role for this action');
        }
        return { employeeId, isElevated: false };
    }
    async projectIdForBoard(boardId) {
        const board = await this.prisma.board.findUnique({
            where: { id: boardId },
            select: { projectId: true },
        });
        if (!board) {
            throw new common_1.NotFoundException('Board not found');
        }
        return board.projectId;
    }
    async projectIdForGroup(groupId) {
        const group = await this.prisma.boardGroup.findUnique({
            where: { id: groupId },
            select: { boardId: true, board: { select: { projectId: true } } },
        });
        if (!group) {
            throw new common_1.NotFoundException('Board group not found');
        }
        return { projectId: group.board.projectId, boardId: group.boardId };
    }
    async projectIdForTask(taskId) {
        const task = await this.prisma.task.findUnique({
            where: { id: taskId },
            select: { group: { select: { board: { select: { projectId: true } } } } },
        });
        if (!task) {
            throw new common_1.NotFoundException('Task not found');
        }
        return task.group.board.projectId;
    }
    async projectIdForComment(commentId) {
        const comment = await this.prisma.taskComment.findUnique({
            where: { id: commentId },
            select: {
                task: {
                    select: { group: { select: { board: { select: { projectId: true } } } } },
                },
            },
        });
        if (!comment) {
            throw new common_1.NotFoundException('Comment not found');
        }
        return comment.task.group.board.projectId;
    }
    async projectIdForAttachment(attachmentId) {
        const attachment = await this.prisma.taskAttachment.findUnique({
            where: { id: attachmentId },
            select: {
                task: {
                    select: { group: { select: { board: { select: { projectId: true } } } } },
                },
            },
        });
        if (!attachment) {
            throw new common_1.NotFoundException('Attachment not found');
        }
        return attachment.task.group.board.projectId;
    }
};
exports.ProjectAccessService = ProjectAccessService;
exports.ProjectAccessService = ProjectAccessService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        rbac_service_1.RbacService])
], ProjectAccessService);
//# sourceMappingURL=project-access.service.js.map