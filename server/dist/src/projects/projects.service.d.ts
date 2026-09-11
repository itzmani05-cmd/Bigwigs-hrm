import { PrismaService } from '../prisma/prisma.service';
import { ProjectAccessService } from './project-access.service';
import type { CreateProjectDto } from './dto/create-project.dto';
import type { QueryProjectsDto } from './dto/query-projects.dto';
import type { UpdateProjectDto } from './dto/update-project.dto';
export declare class ProjectsService {
    private readonly prisma;
    private readonly access;
    constructor(prisma: PrismaService, access: ProjectAccessService);
    list(query: QueryProjectsDto, userId: string): Promise<{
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
    get(id: string, userId: string): Promise<{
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
    create(dto: CreateProjectDto, userId: string): Promise<{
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
    update(id: string, dto: UpdateProjectDto, userId: string): Promise<{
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
    remove(id: string, userId: string): Promise<void>;
    private assertCodeFree;
}
