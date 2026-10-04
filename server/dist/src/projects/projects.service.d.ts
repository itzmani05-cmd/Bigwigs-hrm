import { PrismaService } from '../prisma/prisma.service';
import { ProjectAccessService } from './project-access.service';
import type { CreateProjectDto } from './dto/create-project.dto';
import type { QueryProjectsDto } from './dto/query-projects.dto';
import type { UpdateProjectDto } from './dto/update-project.dto';
export interface TaskProgress {
    total: number;
    completed: number;
    percent: number;
}
export declare class ProjectsService {
    private readonly prisma;
    private readonly access;
    constructor(prisma: PrismaService, access: ProjectAccessService);
    list(query: QueryProjectsDto, userId: string): Promise<{
        items: ({
            _count: {
                boards: number;
                members: number;
                targets: number;
            };
            owner: {
                id: string;
                employeeCode: string;
                firstName: string;
                lastName: string | null;
                displayName: string | null;
                profilePhotoUrl: string | null;
            } | null;
            client: {
                id: string;
                name: string;
            } | null;
        } & {
            id: string;
            name: string;
            description: string | null;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string;
            updatedBy: string | null;
            status: import("../../generated/prisma/enums").ProjectStatus;
            startDate: Date | null;
            endDate: Date | null;
            projectCode: string;
            priority: import("../../generated/prisma/enums").Priority;
            ownerId: string | null;
            clientId: string | null;
            isArchived: boolean;
        } & {
            _count: {
                tasks: number;
            };
            taskProgress: TaskProgress;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    get(id: string, userId: string): Promise<{
        _count: {
            boards: number;
            members: number;
            targets: number;
        };
        owner: {
            id: string;
            employeeCode: string;
            firstName: string;
            lastName: string | null;
            displayName: string | null;
            profilePhotoUrl: string | null;
        } | null;
        client: {
            id: string;
            name: string;
        } | null;
    } & {
        id: string;
        name: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        updatedBy: string | null;
        status: import("../../generated/prisma/enums").ProjectStatus;
        startDate: Date | null;
        endDate: Date | null;
        projectCode: string;
        priority: import("../../generated/prisma/enums").Priority;
        ownerId: string | null;
        clientId: string | null;
        isArchived: boolean;
    } & {
        _count: {
            tasks: number;
        };
        taskProgress: TaskProgress;
    }>;
    summary(id: string, userId: string): Promise<{
        createdAt: Date;
        updatedAt: Date;
        createdBy: {
            name: string | null;
            email: string;
        } | null;
        lastCompletedAt: Date | null;
        tasks: {
            open: number;
            overdue: number;
            dueNext7Days: number;
            completedLast7Days: number;
            unassignedOpen: number;
            total: number;
            completed: number;
            percent: number;
        };
        byStatus: {
            name: string;
            isDone: boolean;
            color: string | null;
            count: number;
        }[];
        byPriority: {
            [k: string]: number;
        };
        members: {
            role: import("../../generated/prisma/enums").ProjectMemberRole;
            joinedAt: Date;
            employee: {
                id: string;
                employeeCode: string;
                firstName: string;
                lastName: string | null;
                displayName: string | null;
                profilePhotoUrl: string | null;
                designation: {
                    name: string;
                } | null;
            };
            assigned: number;
            completed: number;
            overdue: number;
        }[];
    }>;
    private withTaskProgress;
    create(dto: CreateProjectDto, userId: string): Promise<{
        _count: {
            boards: number;
            members: number;
            targets: number;
        };
        owner: {
            id: string;
            employeeCode: string;
            firstName: string;
            lastName: string | null;
            displayName: string | null;
            profilePhotoUrl: string | null;
        } | null;
        client: {
            id: string;
            name: string;
        } | null;
    } & {
        id: string;
        name: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        updatedBy: string | null;
        status: import("../../generated/prisma/enums").ProjectStatus;
        startDate: Date | null;
        endDate: Date | null;
        projectCode: string;
        priority: import("../../generated/prisma/enums").Priority;
        ownerId: string | null;
        clientId: string | null;
        isArchived: boolean;
    }>;
    update(id: string, dto: UpdateProjectDto, userId: string): Promise<{
        _count: {
            boards: number;
            members: number;
            targets: number;
        };
        owner: {
            id: string;
            employeeCode: string;
            firstName: string;
            lastName: string | null;
            displayName: string | null;
            profilePhotoUrl: string | null;
        } | null;
        client: {
            id: string;
            name: string;
        } | null;
    } & {
        id: string;
        name: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        updatedBy: string | null;
        status: import("../../generated/prisma/enums").ProjectStatus;
        startDate: Date | null;
        endDate: Date | null;
        projectCode: string;
        priority: import("../../generated/prisma/enums").Priority;
        ownerId: string | null;
        clientId: string | null;
        isArchived: boolean;
    }>;
    remove(id: string, userId: string): Promise<void>;
    private assertClientExists;
    private assertCodeFree;
}
