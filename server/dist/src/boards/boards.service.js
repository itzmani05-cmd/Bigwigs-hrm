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
const BOARD_INCLUDE = {
    _count: { select: { tasks: true, groups: true } },
};
let BoardsService = class BoardsService {
    prisma;
    access;
    constructor(prisma, access) {
        this.prisma = prisma;
        this.access = access;
    }
    async list(projectId, userId) {
        await this.access.assertMember(projectId, userId);
        return this.prisma.board.findMany({
            where: { projectId, isArchived: false },
            include: BOARD_INCLUDE,
            orderBy: { position: 'asc' },
        });
    }
    async get(boardId, userId) {
        const projectId = await this.access.projectIdForBoard(boardId);
        await this.access.assertMember(projectId, userId);
        const board = await this.prisma.board.findUnique({
            where: { id: boardId },
            include: {
                ...BOARD_INCLUDE,
                groups: { orderBy: { position: 'asc' } },
            },
        });
        if (!board) {
            throw new common_1.NotFoundException('Board not found');
        }
        return board;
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
            return tx.board.findUniqueOrThrow({
                where: { id: board.id },
                include: { ...BOARD_INCLUDE, groups: { orderBy: { position: 'asc' } } },
            });
        });
    }
    async update(boardId, dto, userId) {
        const projectId = await this.access.projectIdForBoard(boardId);
        await this.access.assertManager(projectId, userId);
        return this.prisma.board.update({
            where: { id: boardId },
            data: {
                name: dto.name,
                description: dto.description,
                boardType: dto.boardType,
                position: dto.position,
                isArchived: dto.isArchived,
            },
            include: BOARD_INCLUDE,
        });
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