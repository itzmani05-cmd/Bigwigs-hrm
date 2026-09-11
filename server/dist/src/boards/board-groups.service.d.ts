import { PrismaService } from '../prisma/prisma.service';
import { ProjectAccessService } from '../projects/project-access.service';
import type { CreateBoardGroupDto } from './dto/create-board-group.dto';
import type { ReorderBoardGroupsDto } from './dto/reorder-board-groups.dto';
import type { UpdateBoardGroupDto } from './dto/update-board-group.dto';
export declare class BoardGroupsService {
    private readonly prisma;
    private readonly access;
    constructor(prisma: PrismaService, access: ProjectAccessService);
    list(boardId: string, userId: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        position: number;
        boardId: string;
        color: string | null;
        isDone: boolean;
    }[]>;
    create(boardId: string, dto: CreateBoardGroupDto, userId: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        position: number;
        boardId: string;
        color: string | null;
        isDone: boolean;
    }>;
    update(groupId: string, dto: UpdateBoardGroupDto, userId: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        position: number;
        boardId: string;
        color: string | null;
        isDone: boolean;
    }>;
    remove(groupId: string, userId: string): Promise<void>;
    reorder(boardId: string, dto: ReorderBoardGroupsDto, userId: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        position: number;
        boardId: string;
        color: string | null;
        isDone: boolean;
    }[]>;
}
