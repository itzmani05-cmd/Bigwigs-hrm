import { AuditService } from '../audit/audit.service';
import type { User } from '../../generated/prisma/client';
import { CreateProjectDto } from './dto/create-project.dto';
import { QueryProjectsDto } from './dto/query-projects.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { ProjectsService } from './projects.service';
export declare class ProjectsController {
    private readonly projectsService;
    private readonly auditService;
    constructor(projectsService: ProjectsService, auditService: AuditService);
    list(query: QueryProjectsDto, currentUser: User): Promise<{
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
            taskProgress: import("./projects.service").TaskProgress;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    summary(id: string, currentUser: User): Promise<{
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
    get(id: string, currentUser: User): Promise<{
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
        taskProgress: import("./projects.service").TaskProgress;
    }>;
    create(dto: CreateProjectDto, currentUser: User): Promise<{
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
    update(id: string, dto: UpdateProjectDto, currentUser: User): Promise<{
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
    remove(id: string, currentUser: User): Promise<{
        message: string;
    }>;
}
