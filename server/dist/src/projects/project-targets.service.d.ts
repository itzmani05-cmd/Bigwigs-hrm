import { PrismaService } from '../prisma/prisma.service';
import { ProjectAccessService } from './project-access.service';
import type { CreateProjectTargetDto } from './dto/create-project-target.dto';
import type { UpdateProjectTargetDto } from './dto/update-project-target.dto';
export declare class ProjectTargetsService {
    private readonly prisma;
    private readonly access;
    constructor(prisma: PrismaService, access: ProjectAccessService);
    list(projectId: string, userId: string): Promise<({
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
    create(projectId: string, dto: CreateProjectTargetDto, userId: string): Promise<{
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
    update(projectId: string, targetId: string, dto: UpdateProjectTargetDto, userId: string): Promise<{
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
    remove(projectId: string, targetId: string, userId: string): Promise<void>;
    private getOwned;
}
