import { PrismaService } from '../prisma/prisma.service';
import { ProjectAccessService } from '../projects/project-access.service';
import type { CreateTaskDto } from './dto/create-task.dto';
import type { MoveTaskDto } from './dto/move-task.dto';
import type { QueryTasksDto } from './dto/query-tasks.dto';
import type { ReorderTaskDto } from './dto/reorder-task.dto';
import type { UpdateTaskDto } from './dto/update-task.dto';
export declare class TasksService {
    private readonly prisma;
    private readonly access;
    constructor(prisma: PrismaService, access: ProjectAccessService);
    list(boardId: string, query: QueryTasksDto, userId: string): Promise<({
        _count: {
            comments: number;
            attachments: number;
        };
        assignees: ({
            employee: {
                id: string;
                employeeCode: string;
                firstName: string;
                lastName: string | null;
                displayName: string | null;
                profilePhotoUrl: string | null;
            };
        } & {
            id: string;
            assignedBy: string | null;
            assignedAt: Date;
            employeeId: string;
            taskId: string;
        })[];
    } & {
        id: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        startDate: Date | null;
        title: string;
        priority: string;
        isArchived: boolean;
        projectId: string;
        dueDate: Date | null;
        position: number;
        boardId: string;
        groupId: string;
        completedAt: Date | null;
    })[]>;
    get(taskId: string, userId: string): Promise<{
        _count: {
            comments: number;
            attachments: number;
        };
        board: {
            id: string;
            name: string;
            projectId: string;
        };
        group: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            position: number;
            boardId: string;
            color: string | null;
            isDone: boolean;
        };
        assignees: ({
            employee: {
                id: string;
                employeeCode: string;
                firstName: string;
                lastName: string | null;
                displayName: string | null;
                profilePhotoUrl: string | null;
            };
        } & {
            id: string;
            assignedBy: string | null;
            assignedAt: Date;
            employeeId: string;
            taskId: string;
        })[];
    } & {
        id: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        startDate: Date | null;
        title: string;
        priority: string;
        isArchived: boolean;
        projectId: string;
        dueDate: Date | null;
        position: number;
        boardId: string;
        groupId: string;
        completedAt: Date | null;
    }>;
    create(boardId: string, dto: CreateTaskDto, userId: string): Promise<{
        _count: {
            comments: number;
            attachments: number;
        };
        assignees: ({
            employee: {
                id: string;
                employeeCode: string;
                firstName: string;
                lastName: string | null;
                displayName: string | null;
                profilePhotoUrl: string | null;
            };
        } & {
            id: string;
            assignedBy: string | null;
            assignedAt: Date;
            employeeId: string;
            taskId: string;
        })[];
    } & {
        id: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        startDate: Date | null;
        title: string;
        priority: string;
        isArchived: boolean;
        projectId: string;
        dueDate: Date | null;
        position: number;
        boardId: string;
        groupId: string;
        completedAt: Date | null;
    }>;
    update(taskId: string, dto: UpdateTaskDto, userId: string): Promise<{
        _count: {
            comments: number;
            attachments: number;
        };
        board: {
            id: string;
            name: string;
            projectId: string;
        };
        group: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            position: number;
            boardId: string;
            color: string | null;
            isDone: boolean;
        };
        assignees: ({
            employee: {
                id: string;
                employeeCode: string;
                firstName: string;
                lastName: string | null;
                displayName: string | null;
                profilePhotoUrl: string | null;
            };
        } & {
            id: string;
            assignedBy: string | null;
            assignedAt: Date;
            employeeId: string;
            taskId: string;
        })[];
    } & {
        id: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        startDate: Date | null;
        title: string;
        priority: string;
        isArchived: boolean;
        projectId: string;
        dueDate: Date | null;
        position: number;
        boardId: string;
        groupId: string;
        completedAt: Date | null;
    }>;
    remove(taskId: string, userId: string): Promise<void>;
    move(taskId: string, dto: MoveTaskDto, userId: string): Promise<{
        _count: {
            comments: number;
            attachments: number;
        };
        board: {
            id: string;
            name: string;
            projectId: string;
        };
        group: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            position: number;
            boardId: string;
            color: string | null;
            isDone: boolean;
        };
        assignees: ({
            employee: {
                id: string;
                employeeCode: string;
                firstName: string;
                lastName: string | null;
                displayName: string | null;
                profilePhotoUrl: string | null;
            };
        } & {
            id: string;
            assignedBy: string | null;
            assignedAt: Date;
            employeeId: string;
            taskId: string;
        })[];
    } & {
        id: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        startDate: Date | null;
        title: string;
        priority: string;
        isArchived: boolean;
        projectId: string;
        dueDate: Date | null;
        position: number;
        boardId: string;
        groupId: string;
        completedAt: Date | null;
    }>;
    reorder(taskId: string, dto: ReorderTaskDto, userId: string): Promise<{
        _count: {
            comments: number;
            attachments: number;
        };
        board: {
            id: string;
            name: string;
            projectId: string;
        };
        group: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            position: number;
            boardId: string;
            color: string | null;
            isDone: boolean;
        };
        assignees: ({
            employee: {
                id: string;
                employeeCode: string;
                firstName: string;
                lastName: string | null;
                displayName: string | null;
                profilePhotoUrl: string | null;
            };
        } & {
            id: string;
            assignedBy: string | null;
            assignedAt: Date;
            employeeId: string;
            taskId: string;
        })[];
    } & {
        id: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        startDate: Date | null;
        title: string;
        priority: string;
        isArchived: boolean;
        projectId: string;
        dueDate: Date | null;
        position: number;
        boardId: string;
        groupId: string;
        completedAt: Date | null;
    }>;
}
