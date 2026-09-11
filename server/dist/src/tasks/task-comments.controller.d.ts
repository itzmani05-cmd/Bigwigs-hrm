import { AuditService } from '../audit/audit.service';
import type { User } from '../../generated/prisma/client';
import { CreateTaskCommentDto } from './dto/create-task-comment.dto';
import { UpdateTaskCommentDto } from './dto/update-task-comment.dto';
import { TaskCommentsService } from './task-comments.service';
export declare class TaskCommentsController {
    private readonly commentsService;
    private readonly auditService;
    constructor(commentsService: TaskCommentsService, auditService: AuditService);
    list(taskId: string, currentUser: User): Promise<({
        author: {
            id: string;
            employeeCode: string;
            firstName: string;
            lastName: string | null;
            displayName: string | null;
            profilePhotoUrl: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        taskId: string;
        authorId: string;
        content: string;
    })[]>;
    create(taskId: string, dto: CreateTaskCommentDto, currentUser: User): Promise<{
        author: {
            id: string;
            employeeCode: string;
            firstName: string;
            lastName: string | null;
            displayName: string | null;
            profilePhotoUrl: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        taskId: string;
        authorId: string;
        content: string;
    }>;
    update(commentId: string, dto: UpdateTaskCommentDto, currentUser: User): Promise<{
        author: {
            id: string;
            employeeCode: string;
            firstName: string;
            lastName: string | null;
            displayName: string | null;
            profilePhotoUrl: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        taskId: string;
        authorId: string;
        content: string;
    }>;
    remove(commentId: string, currentUser: User): Promise<{
        message: string;
    }>;
}
