import { PrismaService } from '../prisma/prisma.service';
import { ProjectAccessService } from '../projects/project-access.service';
import { RbacService } from '../rbac/rbac.service';
import type { CreateTaskCommentDto } from './dto/create-task-comment.dto';
import type { UpdateTaskCommentDto } from './dto/update-task-comment.dto';
export declare class TaskCommentsService {
    private readonly prisma;
    private readonly access;
    private readonly rbacService;
    constructor(prisma: PrismaService, access: ProjectAccessService, rbacService: RbacService);
    list(taskId: string, userId: string): Promise<({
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
    create(taskId: string, dto: CreateTaskCommentDto, userId: string): Promise<{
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
    update(commentId: string, dto: UpdateTaskCommentDto, userId: string): Promise<{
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
    remove(commentId: string, userId: string): Promise<void>;
    private findEmployeeId;
    private getComment;
}
