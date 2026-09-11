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
exports.BoardGroupsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const project_access_service_1 = require("../projects/project-access.service");
let BoardGroupsService = class BoardGroupsService {
    prisma;
    access;
    constructor(prisma, access) {
        this.prisma = prisma;
        this.access = access;
    }
    async list(boardId, userId) {
        const projectId = await this.access.projectIdForBoard(boardId);
        await this.access.assertMember(projectId, userId);
        return this.prisma.boardGroup.findMany({
            where: { boardId },
            orderBy: { position: 'asc' },
        });
    }
    async create(boardId, dto, userId) {
        const projectId = await this.access.projectIdForBoard(boardId);
        await this.access.assertManager(projectId, userId);
        const last = await this.prisma.boardGroup.findFirst({
            where: { boardId },
            orderBy: { position: 'desc' },
            select: { position: true },
        });
        return this.prisma.boardGroup.create({
            data: {
                boardId,
                name: dto.name,
                color: dto.color,
                position: (last?.position ?? -1) + 1,
            },
        });
    }
    async update(groupId, dto, userId) {
        const { projectId } = await this.access.projectIdForGroup(groupId);
        await this.access.assertManager(projectId, userId);
        return this.prisma.boardGroup.update({
            where: { id: groupId },
            data: { name: dto.name, color: dto.color, isDone: dto.isDone },
        });
    }
    async remove(groupId, userId) {
        const { projectId, boardId } = await this.access.projectIdForGroup(groupId);
        await this.access.assertManager(projectId, userId);
        const taskCount = await this.prisma.task.count({ where: { groupId } });
        if (taskCount > 0) {
            throw new common_1.ConflictException('Move or delete all tasks in this group before deleting it');
        }
        const groupCount = await this.prisma.boardGroup.count({
            where: { boardId },
        });
        if (groupCount <= 1) {
            throw new common_1.ConflictException('A board must have at least one group');
        }
        await this.prisma.boardGroup.delete({ where: { id: groupId } });
    }
    async reorder(boardId, dto, userId) {
        const projectId = await this.access.projectIdForBoard(boardId);
        await this.access.assertManager(projectId, userId);
        const groups = await this.prisma.boardGroup.findMany({
            where: { boardId },
            select: { id: true },
        });
        const validIds = new Set(groups.map((group) => group.id));
        const requestedIds = dto.groups.map((entry) => entry.id);
        if (requestedIds.length !== validIds.size ||
            !requestedIds.every((id) => validIds.has(id))) {
            throw new common_1.NotFoundException('The reorder list must include exactly this board’s groups');
        }
        await this.prisma.$transaction(requestedIds.map((id, index) => this.prisma.boardGroup.update({
            where: { id },
            data: { position: index },
        })));
        return this.list(boardId, userId);
    }
};
exports.BoardGroupsService = BoardGroupsService;
exports.BoardGroupsService = BoardGroupsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        project_access_service_1.ProjectAccessService])
], BoardGroupsService);
//# sourceMappingURL=board-groups.service.js.map