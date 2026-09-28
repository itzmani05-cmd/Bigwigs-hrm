import { AuditService } from '../audit/audit.service';
import type { User } from '../../generated/prisma/client';
import { AddProjectMemberDto } from './dto/add-project-member.dto';
import { UpdateProjectMemberDto } from './dto/update-project-member.dto';
import { ProjectMembersService } from './project-members.service';
export declare class ProjectMembersController {
    private readonly membersService;
    private readonly auditService;
    constructor(membersService: ProjectMembersService, auditService: AuditService);
    list(projectId: string, currentUser: User): Promise<({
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
    add(projectId: string, dto: AddProjectMemberDto, currentUser: User): Promise<{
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
    updateRole(projectId: string, memberId: string, dto: UpdateProjectMemberDto, currentUser: User): Promise<{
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
    remove(projectId: string, memberId: string, currentUser: User): Promise<{
        message: string;
    }>;
}
