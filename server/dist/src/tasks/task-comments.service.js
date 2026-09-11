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
exports.TaskCommentsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const project_access_service_1 = require("../projects/project-access.service");
const rbac_service_1 = require("../rbac/rbac.service");
const COMMENT_INCLUDE = {
    author: {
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
let TaskCommentsService = class TaskCommentsService {
    prisma;
    access;
    rbacService;
    constructor(prisma, access, rbacService) {
        this.prisma = prisma;
        this.access = access;
        this.rbacService = rbacService;
    }
    async list(taskId, userId) {
        const projectId = await this.access.projectIdForTask(taskId);
        await this.access.assertMember(projectId, userId);
        return this.prisma.taskComment.findMany({
            where: { taskId },
            include: COMMENT_INCLUDE,
            orderBy: { createdAt: 'asc' },
        });
    }
    async create(taskId, dto, userId) {
        const projectId = await this.access.projectIdForTask(taskId);
        const { employeeId } = await this.access.assertMember(projectId, userId);
        const authorId = employeeId ?? (await this.access.requireEmployeeId(userId));
        return this.prisma.taskComment.create({
            data: { taskId, authorId, content: dto.content },
            include: COMMENT_INCLUDE,
        });
    }
    async update(commentId, dto, userId) {
        const comment = await this.getComment(commentId);
        const projectId = await this.access.projectIdForComment(commentId);
        const { employeeId } = await this.access.assertMember(projectId, userId);
        const effectiveEmployeeId = employeeId ?? (await this.access.requireEmployeeId(userId));
        if (comment.authorId !== effectiveEmployeeId) {
            throw new common_1.ForbiddenException('You can only edit your own comments');
        }
        return this.prisma.taskComment.update({
            where: { id: commentId },
            data: { content: dto.content },
            include: COMMENT_INCLUDE,
        });
    }
    async remove(commentId, userId) {
        const comment = await this.getComment(commentId);
        const projectId = await this.access.projectIdForComment(commentId);
        const { employeeId } = await this.access.assertMember(projectId, userId);
        const effectiveEmployeeId = employeeId ?? (await this.findEmployeeId(userId));
        if (comment.authorId !== effectiveEmployeeId) {
            const permissions = await this.rbacService.getUserPermissionKeys(userId);
            const canModerate = permissions.has('task-comments:moderate') ||
                (await this.access.assertManager(projectId, userId).then(() => true, () => false));
            if (!canModerate) {
                throw new common_1.ForbiddenException('You can only delete your own comments');
            }
        }
        await this.prisma.taskComment.delete({ where: { id: commentId } });
    }
    async findEmployeeId(userId) {
        const employee = await this.prisma.employee.findUnique({
            where: { userId },
            select: { id: true },
        });
        return employee?.id ?? null;
    }
    async getComment(commentId) {
        const comment = await this.prisma.taskComment.findUnique({
            where: { id: commentId },
        });
        if (!comment) {
            throw new common_1.NotFoundException('Comment not found');
        }
        return comment;
    }
};
exports.TaskCommentsService = TaskCommentsService;
exports.TaskCommentsService = TaskCommentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        project_access_service_1.ProjectAccessService,
        rbac_service_1.RbacService])
], TaskCommentsService);
//# sourceMappingURL=task-comments.service.js.map