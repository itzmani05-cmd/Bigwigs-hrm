import { AuditService } from '../audit/audit.service';
import type { User } from '../../generated/prisma/client';
import { BoardsService } from './boards.service';
import { CreateBoardDto } from './dto/create-board.dto';
import { UpdateBoardDto } from './dto/update-board.dto';
export declare class BoardsController {
    private readonly boardsService;
    private readonly auditService;
    constructor(boardsService: BoardsService, auditService: AuditService);
    list(projectId: string, currentUser: User): Promise<({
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
    create(projectId: string, dto: CreateBoardDto, currentUser: User): Promise<{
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
    get(boardId: string, currentUser: User): Promise<{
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
    update(boardId: string, dto: UpdateBoardDto, currentUser: User): Promise<{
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
    remove(boardId: string, currentUser: User): Promise<{
        message: string;
    }>;
}
