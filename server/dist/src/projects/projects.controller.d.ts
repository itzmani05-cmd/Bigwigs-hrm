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
                tasks: number;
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
        } & {
            id: string;
            name: string;
            description: string | null;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string;
            updatedBy: string | null;
            status: string;
            startDate: Date | null;
            endDate: Date | null;
            projectCode: string;
            priority: string;
            ownerId: string | null;
            isArchived: boolean;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    get(id: string, currentUser: User): Promise<{
        taskProgress: {
            total: number;
            completed: number;
            percent: number;
        };
        _count: {
            boards: number;
            tasks: number;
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
        id: string;
        name: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        updatedBy: string | null;
        status: string;
        startDate: Date | null;
        endDate: Date | null;
        projectCode: string;
        priority: string;
        ownerId: string | null;
        isArchived: boolean;
    }>;
    create(dto: CreateProjectDto, currentUser: User): Promise<{
        _count: {
            boards: number;
            tasks: number;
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
    } & {
        id: string;
        name: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        updatedBy: string | null;
        status: string;
        startDate: Date | null;
        endDate: Date | null;
        projectCode: string;
        priority: string;
        ownerId: string | null;
        isArchived: boolean;
    }>;
    update(id: string, dto: UpdateProjectDto, currentUser: User): Promise<{
        _count: {
            boards: number;
            tasks: number;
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
    } & {
        id: string;
        name: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        updatedBy: string | null;
        status: string;
        startDate: Date | null;
        endDate: Date | null;
        projectCode: string;
        priority: string;
        ownerId: string | null;
        isArchived: boolean;
    }>;
    remove(id: string, currentUser: User): Promise<{
        message: string;
    }>;
}
