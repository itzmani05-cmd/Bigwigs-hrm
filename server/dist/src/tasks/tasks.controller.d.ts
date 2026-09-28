import { AuditService } from '../audit/audit.service';
import type { User } from '../../generated/prisma/client';
import { CreateTaskDto } from './dto/create-task.dto';
import { MoveTaskDto } from './dto/move-task.dto';
import { QueryTasksDto } from './dto/query-tasks.dto';
import { ReorderTaskDto } from './dto/reorder-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TasksService } from './tasks.service';
export declare class TasksController {
    private readonly tasksService;
    private readonly auditService;
    constructor(tasksService: TasksService, auditService: AuditService);
    list(boardId: string, query: QueryTasksDto, currentUser: User): Promise<({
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
        priority: import("../../generated/prisma/enums").Priority;
        isArchived: boolean;
        dueDate: Date | null;
        position: number;
        groupId: string;
        completedAt: Date | null;
    })[]>;
    create(boardId: string, dto: CreateTaskDto, currentUser: User): Promise<{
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
        priority: import("../../generated/prisma/enums").Priority;
        isArchived: boolean;
        dueDate: Date | null;
        position: number;
        groupId: string;
        completedAt: Date | null;
    }>;
    get(taskId: string, currentUser: User): Promise<Omit<{
        _count: {
            comments: number;
            attachments: number;
        };
        group: {
            board: {
                id: string;
                name: string;
                projectId: string;
            };
        } & {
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
        priority: import("../../generated/prisma/enums").Priority;
        isArchived: boolean;
        dueDate: Date | null;
        position: number;
        groupId: string;
        completedAt: Date | null;
    }, "group"> & {
        group: {
            [x: string]: unknown;
        };
        board: unknown;
    }>;
    update(taskId: string, dto: UpdateTaskDto, currentUser: User): Promise<Omit<{
        _count: {
            comments: number;
            attachments: number;
        };
        group: {
            board: {
                id: string;
                name: string;
                projectId: string;
            };
        } & {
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
        priority: import("../../generated/prisma/enums").Priority;
        isArchived: boolean;
        dueDate: Date | null;
        position: number;
        groupId: string;
        completedAt: Date | null;
    }, "group"> & {
        group: {
            [x: string]: unknown;
        };
        board: unknown;
    }>;
    remove(taskId: string, currentUser: User): Promise<{
        message: string;
    }>;
    move(taskId: string, dto: MoveTaskDto, currentUser: User): Promise<Omit<{
        _count: {
            comments: number;
            attachments: number;
        };
        group: {
            board: {
                id: string;
                name: string;
                projectId: string;
            };
        } & {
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
        priority: import("../../generated/prisma/enums").Priority;
        isArchived: boolean;
        dueDate: Date | null;
        position: number;
        groupId: string;
        completedAt: Date | null;
    }, "group"> & {
        group: {
            [x: string]: unknown;
        };
        board: unknown;
    }>;
    reorder(taskId: string, dto: ReorderTaskDto, currentUser: User): Promise<Omit<{
        _count: {
            comments: number;
            attachments: number;
        };
        group: {
            board: {
                id: string;
                name: string;
                projectId: string;
            };
        } & {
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
        priority: import("../../generated/prisma/enums").Priority;
        isArchived: boolean;
        dueDate: Date | null;
        position: number;
        groupId: string;
        completedAt: Date | null;
    }, "group"> & {
        group: {
            [x: string]: unknown;
        };
        board: unknown;
    }>;
}
