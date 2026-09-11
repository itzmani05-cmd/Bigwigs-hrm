import { AuditService } from '../audit/audit.service';
import type { User } from '../../generated/prisma/client';
import { AddTaskAssigneeDto } from './dto/add-task-assignee.dto';
import { TaskAssigneesService } from './task-assignees.service';
export declare class TaskAssigneesController {
    private readonly assigneesService;
    private readonly auditService;
    constructor(assigneesService: TaskAssigneesService, auditService: AuditService);
    list(taskId: string, currentUser: User): Promise<({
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
    add(taskId: string, dto: AddTaskAssigneeDto, currentUser: User): Promise<{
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
    remove(taskId: string, employeeId: string, currentUser: User): Promise<{
        message: string;
    }>;
}
