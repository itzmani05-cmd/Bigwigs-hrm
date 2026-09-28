import { AddTeamMemberDto } from './dto/add-team-member.dto';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
import { TeamsService } from './teams.service';
export declare class TeamsController {
    private readonly teamsService;
    constructor(teamsService: TeamsService);
    list(): import("../../generated/prisma/internal/prismaNamespace").PrismaPromise<({
        department: {
            id: string;
            name: string;
            description: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            code: string;
        } | null;
        teamLeader: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            employeeCode: string;
            firstName: string;
            lastName: string | null;
            displayName: string | null;
            profilePhotoUrl: string | null;
            departmentId: string | null;
            designationId: string | null;
            shiftId: string | null;
            employmentType: import("../../generated/prisma/enums").EmploymentType | null;
            employmentStatus: import("../../generated/prisma/enums").EmploymentStatus;
            joiningDate: Date;
            exitDate: Date | null;
            reportingManagerId: string | null;
            workLocation: string | null;
            createdBy: string | null;
            updatedBy: string | null;
        } | null;
    } & {
        id: string;
        name: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        code: string;
        departmentId: string | null;
        teamLeaderId: string | null;
    })[]>;
    get(id: string): Promise<{
        department: {
            id: string;
            name: string;
            description: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            code: string;
        } | null;
        members: ({
            employee: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                userId: string;
                employeeCode: string;
                firstName: string;
                lastName: string | null;
                displayName: string | null;
                profilePhotoUrl: string | null;
                departmentId: string | null;
                designationId: string | null;
                shiftId: string | null;
                employmentType: import("../../generated/prisma/enums").EmploymentType | null;
                employmentStatus: import("../../generated/prisma/enums").EmploymentStatus;
                joiningDate: Date;
                exitDate: Date | null;
                reportingManagerId: string | null;
                workLocation: string | null;
                createdBy: string | null;
                updatedBy: string | null;
            };
        } & {
            id: string;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            teamId: string;
            employeeId: string;
            joinedAt: Date;
            leftAt: Date | null;
        })[];
        teamLeader: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            employeeCode: string;
            firstName: string;
            lastName: string | null;
            displayName: string | null;
            profilePhotoUrl: string | null;
            departmentId: string | null;
            designationId: string | null;
            shiftId: string | null;
            employmentType: import("../../generated/prisma/enums").EmploymentType | null;
            employmentStatus: import("../../generated/prisma/enums").EmploymentStatus;
            joiningDate: Date;
            exitDate: Date | null;
            reportingManagerId: string | null;
            workLocation: string | null;
            createdBy: string | null;
            updatedBy: string | null;
        } | null;
    } & {
        id: string;
        name: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        code: string;
        departmentId: string | null;
        teamLeaderId: string | null;
    }>;
    create(dto: CreateTeamDto): Promise<{
        id: string;
        name: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        code: string;
        departmentId: string | null;
        teamLeaderId: string | null;
    }>;
    update(id: string, dto: UpdateTeamDto): Promise<{
        id: string;
        name: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        code: string;
        departmentId: string | null;
        teamLeaderId: string | null;
    }>;
    remove(id: string): Promise<{
        message: string;
    }>;
    listMembers(teamId: string): Promise<({
        employee: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            employeeCode: string;
            firstName: string;
            lastName: string | null;
            displayName: string | null;
            profilePhotoUrl: string | null;
            departmentId: string | null;
            designationId: string | null;
            shiftId: string | null;
            employmentType: import("../../generated/prisma/enums").EmploymentType | null;
            employmentStatus: import("../../generated/prisma/enums").EmploymentStatus;
            joiningDate: Date;
            exitDate: Date | null;
            reportingManagerId: string | null;
            workLocation: string | null;
            createdBy: string | null;
            updatedBy: string | null;
        };
    } & {
        id: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        teamId: string;
        employeeId: string;
        joinedAt: Date;
        leftAt: Date | null;
    })[]>;
    addMember(teamId: string, dto: AddTeamMemberDto): Promise<{
        id: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        teamId: string;
        employeeId: string;
        joinedAt: Date;
        leftAt: Date | null;
    }>;
    removeMember(teamId: string, employeeId: string): Promise<{
        message: string;
    }>;
}
