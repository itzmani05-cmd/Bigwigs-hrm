import { AuditService } from '../audit/audit.service';
import type { User } from '../../generated/prisma/client';
import { BoardGroupsService } from './board-groups.service';
import { CreateBoardGroupDto } from './dto/create-board-group.dto';
import { ReorderBoardGroupsDto } from './dto/reorder-board-groups.dto';
import { UpdateBoardGroupDto } from './dto/update-board-group.dto';
export declare class BoardGroupsController {
    private readonly groupsService;
    private readonly auditService;
    constructor(groupsService: BoardGroupsService, auditService: AuditService);
    list(boardId: string, currentUser: User): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        position: number;
        boardId: string;
        color: string | null;
        isDone: boolean;
    }[]>;
    create(boardId: string, dto: CreateBoardGroupDto, currentUser: User): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        position: number;
        boardId: string;
        color: string | null;
        isDone: boolean;
    }>;
    reorder(boardId: string, dto: ReorderBoardGroupsDto, currentUser: User): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        position: number;
        boardId: string;
        color: string | null;
        isDone: boolean;
    }[]>;
    update(groupId: string, dto: UpdateBoardGroupDto, currentUser: User): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        position: number;
        boardId: string;
        color: string | null;
        isDone: boolean;
    }>;
    remove(groupId: string, currentUser: User): Promise<{
        message: string;
    }>;
}
