import { AuditService } from '../audit/audit.service';
import type { User } from '../../generated/prisma/client';
import { CreateProjectTargetDto } from './dto/create-project-target.dto';
import { UpdateProjectTargetDto } from './dto/update-project-target.dto';
import { ProjectTargetsService } from './project-targets.service';
export declare class ProjectTargetsController {
    private readonly targetsService;
    private readonly auditService;
    constructor(targetsService: ProjectTargetsService, auditService: AuditService);
    list(projectId: string, currentUser: User): Promise<({
        id: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        status: import("../../generated/prisma/enums").ProjectTargetStatus;
        startDate: Date | null;
        title: string;
        projectId: string;
        targetValue: import("@prisma/client-runtime-utils").Decimal;
        currentValue: import("@prisma/client-runtime-utils").Decimal;
        unit: string | null;
        dueDate: Date | null;
    } & {
        targetValue: number;
        currentValue: number;
        percentComplete: number;
    })[]>;
    create(projectId: string, dto: CreateProjectTargetDto, currentUser: User): Promise<{
        id: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        status: import("../../generated/prisma/enums").ProjectTargetStatus;
        startDate: Date | null;
        title: string;
        projectId: string;
        targetValue: import("@prisma/client-runtime-utils").Decimal;
        currentValue: import("@prisma/client-runtime-utils").Decimal;
        unit: string | null;
        dueDate: Date | null;
    } & {
        targetValue: number;
        currentValue: number;
        percentComplete: number;
    }>;
    update(projectId: string, targetId: string, dto: UpdateProjectTargetDto, currentUser: User): Promise<{
        id: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        status: import("../../generated/prisma/enums").ProjectTargetStatus;
        startDate: Date | null;
        title: string;
        projectId: string;
        targetValue: import("@prisma/client-runtime-utils").Decimal;
        currentValue: import("@prisma/client-runtime-utils").Decimal;
        unit: string | null;
        dueDate: Date | null;
    } & {
        targetValue: number;
        currentValue: number;
        percentComplete: number;
    }>;
    remove(projectId: string, targetId: string, currentUser: User): Promise<{
        message: string;
    }>;
}
