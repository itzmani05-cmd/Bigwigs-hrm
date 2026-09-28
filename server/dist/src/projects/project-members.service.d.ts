import { PrismaService } from '../prisma/prisma.service';
import { ProjectAccessService } from './project-access.service';
import type { AddProjectMemberDto } from './dto/add-project-member.dto';
import type { UpdateProjectMemberDto } from './dto/update-project-member.dto';
export declare class ProjectMembersService {
    private readonly prisma;
    private readonly access;
    constructor(prisma: PrismaService, access: ProjectAccessService);
    list(projectId: string, userId: string): Promise<({
        employee: {
            id: string;
            employeeCode: string;
            firstName: string;
            lastName: string | null;
            displayName: string | null;
            profilePhotoUrl: string | null;
            user: {
                id: string;
                email: string;
            };
            department: {
                id: string;
                name: string;
            } | null;
            designation: {
                id: string;
                name: string;
            } | null;
        };
    } & {
        id: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        joinedAt: Date;
        leftAt: Date | null;
        projectId: string;
        role: import("../../generated/prisma/enums").ProjectMemberRole;
    })[]>;
    add(projectId: string, dto: AddProjectMemberDto, userId: string): Promise<{
        employee: {
            id: string;
            employeeCode: string;
            firstName: string;
            lastName: string | null;
            displayName: string | null;
            profilePhotoUrl: string | null;
            user: {
                id: string;
                email: string;
            };
            department: {
                id: string;
                name: string;
            } | null;
            designation: {
                id: string;
                name: string;
            } | null;
        };
    } & {
        id: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        joinedAt: Date;
        leftAt: Date | null;
        projectId: string;
        role: import("../../generated/prisma/enums").ProjectMemberRole;
    }>;
    updateRole(projectId: string, memberId: string, dto: UpdateProjectMemberDto, userId: string): Promise<{
        employee: {
            id: string;
            employeeCode: string;
            firstName: string;
            lastName: string | null;
            displayName: string | null;
            profilePhotoUrl: string | null;
            user: {
                id: string;
                email: string;
            };
            department: {
                id: string;
                name: string;
            } | null;
            designation: {
                id: string;
                name: string;
            } | null;
        };
    } & {
        id: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        joinedAt: Date;
        leftAt: Date | null;
        projectId: string;
        role: import("../../generated/prisma/enums").ProjectMemberRole;
    }>;
    remove(projectId: string, memberId: string, userId: string): Promise<void>;
    private getOwned;
}
