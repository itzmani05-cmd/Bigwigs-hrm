import { PrismaService } from '../prisma/prisma.service';
import { ProjectAccessService } from '../projects/project-access.service';
import type { CreateBoardDto } from './dto/create-board.dto';
import type { UpdateBoardDto } from './dto/update-board.dto';
export declare class BoardsService {
    private readonly prisma;
    private readonly access;
    constructor(prisma: PrismaService, access: ProjectAccessService);
    list(projectId: string, userId: string): Promise<({
        _count: {
            tasks: number;
            groups: number;
        };
    } & {
        id: string;
        name: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        isArchived: boolean;
        projectId: string;
        boardType: string | null;
        position: number;
    })[]>;
    get(boardId: string, userId: string): Promise<{
        _count: {
            tasks: number;
            groups: number;
        };
        groups: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            position: number;
            boardId: string;
            color: string | null;
            isDone: boolean;
        }[];
    } & {
        id: string;
        name: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        isArchived: boolean;
        projectId: string;
        boardType: string | null;
        position: number;
    }>;
    create(projectId: string, dto: CreateBoardDto, userId: string): Promise<{
        _count: {
            tasks: number;
            groups: number;
        };
        groups: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            position: number;
            boardId: string;
            color: string | null;
            isDone: boolean;
        }[];
    } & {
        id: string;
        name: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        isArchived: boolean;
        projectId: string;
        boardType: string | null;
        position: number;
    }>;
    update(boardId: string, dto: UpdateBoardDto, userId: string): Promise<{
        _count: {
            tasks: number;
            groups: number;
        };
    } & {
        id: string;
        name: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        isArchived: boolean;
        projectId: string;
        boardType: string | null;
        position: number;
    }>;
    remove(boardId: string, userId: string): Promise<void>;
}
