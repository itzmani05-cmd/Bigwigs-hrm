import { PrismaService } from '../prisma/prisma.service';
import { ProjectAccessService } from '../projects/project-access.service';
import type { AddTaskAssigneeDto } from './dto/add-task-assignee.dto';
export declare class TaskAssigneesService {
    private readonly prisma;
    private readonly access;
    constructor(prisma: PrismaService, access: ProjectAccessService);
    list(taskId: string, userId: string): Promise<({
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
    })[]>;
    add(taskId: string, dto: AddTaskAssigneeDto, userId: string): Promise<{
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
    }>;
    remove(taskId: string, employeeId: string, userId: string): Promise<void>;
}
