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
exports.BoardsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const project_access_service_1 = require("../projects/project-access.service");
const DEFAULT_GROUPS = [
    { name: 'To Do', position: 0, isDone: false },
    { name: 'In Progress', position: 1, isDone: false },
    { name: 'Review', position: 2, isDone: false },
    { name: 'Done', position: 3, isDone: true },
];
const BOARD_GROUP_TASK_COUNTS_INCLUDE = {
    groups: { select: { _count: { select: { tasks: true } } } },
};
const sumTaskCount = (groups) => groups.reduce((sum, group) => sum + group._count.tasks, 0);
let BoardsService = class BoardsService {
    prisma;
    access;
    constructor(prisma, access) {
        this.prisma = prisma;
        this.access = access;
    }
    async list(projectId, userId) {
        await this.access.assertMember(projectId, userId);
        const boards = await this.prisma.board.findMany({
            where: { projectId, isArchived: false },
            include: BOARD_GROUP_TASK_COUNTS_INCLUDE,
            orderBy: { position: 'asc' },
        });
        return boards.map(({ groups, ...board }) => ({
            ...board,
            _count: { tasks: sumTaskCount(groups), groups: groups.length },
        }));
    }
    async get(boardId, userId) {
        const projectId = await this.access.projectIdForBoard(boardId);
        await this.access.assertMember(projectId, userId);
        const board = await this.prisma.board.findUnique({
            where: { id: boardId },
            include: {
                groups: {
                    orderBy: { position: 'asc' },
                    include: { _count: { select: { tasks: true } } },
                },
            },
        });
        if (!board) {
            throw new common_1.NotFoundException('Board not found');
        }
        return {
            ...board,
            groups: board.groups.map(({ _count, ...group }) => group),
            _count: { tasks: sumTaskCount(board.groups), groups: board.groups.length },
        };
    }
    async create(projectId, dto, userId) {
        await this.access.assertManager(projectId, userId);
        const last = await this.prisma.board.findFirst({
            where: { projectId },
            orderBy: { position: 'desc' },
            select: { position: true },
        });
        const position = (last?.position ?? -1) + 1;
        return this.prisma.$transaction(async (tx) => {
            const board = await tx.board.create({
                data: {
                    projectId,
                    name: dto.name,
                    description: dto.description,
                    boardType: dto.boardType,
                    position,
                    createdBy: userId,
                },
            });
            await tx.boardGroup.createMany({
                data: DEFAULT_GROUPS.map((group) => ({ ...group, boardId: board.id })),
            });
            const full = await tx.board.findUniqueOrThrow({
                where: { id: board.id },
                include: { groups: { orderBy: { position: 'asc' } } },
            });
            return { ...full, _count: { tasks: 0, groups: full.groups.length } };
        });
    }
    async update(boardId, dto, userId) {
        const projectId = await this.access.projectIdForBoard(boardId);
        await this.access.assertManager(projectId, userId);
        const board = await this.prisma.board.update({
            where: { id: boardId },
            data: {
                name: dto.name,
                description: dto.description,
                boardType: dto.boardType,
                position: dto.position,
                isArchived: dto.isArchived,
            },
            include: BOARD_GROUP_TASK_COUNTS_INCLUDE,
        });
        const { groups, ...rest } = board;
        return { ...rest, _count: { tasks: sumTaskCount(groups), groups: groups.length } };
    }
    async remove(boardId, userId) {
        const projectId = await this.access.projectIdForBoard(boardId);
        await this.access.assertManager(projectId, userId);
        await this.prisma.board.delete({ where: { id: boardId } });
    }
};
exports.BoardsService = BoardsService;
exports.BoardsService = BoardsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        project_access_service_1.ProjectAccessService])
], BoardsService);
//# sourceMappingURL=boards.service.js.map