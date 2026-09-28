import { PrismaService } from '../prisma/prisma.service';
import { RbacService } from '../rbac/rbac.service';
import type { CreateEmployeeDto } from './dto/create-employee.dto';
import type { QueryEmployeesDto } from './dto/query-employees.dto';
import type { UpdateEmployeeDto } from './dto/update-employee.dto';
export declare const DEFAULT_EMPLOYEE_ROLE = "Employee";
export declare class EmployeesService {
    private readonly prisma;
    private readonly rbacService;
    constructor(prisma: PrismaService, rbacService: RbacService);
    listAssignableRoles(actorUserId: string): Promise<{
        id: string;
        name: string;
        description: string | null;
    }[]>;
    private canGrantRole;
    private resolveRoleForNewEmployee;
    list(query: QueryEmployeesDto): Promise<{
        items: ({
            shift: {
                id: string;
                name: string;
                isActive: boolean;
                createdAt: Date;
                updatedAt: Date;
                code: string;
                startTime: Date;
                endTime: Date;
                breakDurationMinutes: number;
                lateGraceMinutes: number;
                isOvernight: boolean;
            } | null;
            user: {
                id: string;
                isActive: boolean;
                email: string;
                userRoles: {
                    role: {
                        name: string;
                    };
                }[];
            };
            department: {
                id: string;
                name: string;
                description: string | null;
                isActive: boolean;
                createdAt: Date;
                updatedAt: Date;
                code: string;
            } | null;
            designation: {
                id: string;
                name: string;
                description: string | null;
                isActive: boolean;
                createdAt: Date;
                updatedAt: Date;
                code: string;
            } | null;
            reportingManager: {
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
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    get(id: string): Promise<{
        shift: {
            id: string;
            name: string;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            code: string;
            startTime: Date;
            endTime: Date;
            breakDurationMinutes: number;
            lateGraceMinutes: number;
            isOvernight: boolean;
        } | null;
        user: {
            id: string;
            isActive: boolean;
            email: string;
            userRoles: {
                role: {
                    name: string;
                };
            }[];
        };
        department: {
            id: string;
            name: string;
            description: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            code: string;
        } | null;
        designation: {
            id: string;
            name: string;
            description: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            code: string;
        } | null;
        reportingManager: {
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
    }>;
    create(dto: CreateEmployeeDto, createdBy: string): Promise<{
        shift: {
            id: string;
            name: string;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            code: string;
            startTime: Date;
            endTime: Date;
            breakDurationMinutes: number;
            lateGraceMinutes: number;
            isOvernight: boolean;
        } | null;
        user: {
            id: string;
            isActive: boolean;
            email: string;
            userRoles: {
                role: {
                    name: string;
                };
            }[];
        };
        department: {
            id: string;
            name: string;
            description: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            code: string;
        } | null;
        designation: {
            id: string;
            name: string;
            description: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            code: string;
        } | null;
        reportingManager: {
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
    }>;
    update(id: string, dto: UpdateEmployeeDto, updatedBy: string): Promise<{
        shift: {
            id: string;
            name: string;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            code: string;
            startTime: Date;
            endTime: Date;
            breakDurationMinutes: number;
            lateGraceMinutes: number;
            isOvernight: boolean;
        } | null;
        user: {
            id: string;
            isActive: boolean;
            email: string;
            userRoles: {
                role: {
                    name: string;
                };
            }[];
        };
        department: {
            id: string;
            name: string;
            description: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            code: string;
        } | null;
        designation: {
            id: string;
            name: string;
            description: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            code: string;
        } | null;
        reportingManager: {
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
    }>;
    setActiveStatus(id: string, isActive: boolean, updatedBy: string): Promise<{
        shift: {
            id: string;
            name: string;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            code: string;
            startTime: Date;
            endTime: Date;
            breakDurationMinutes: number;
            lateGraceMinutes: number;
            isOvernight: boolean;
        } | null;
        user: {
            id: string;
            isActive: boolean;
            email: string;
            userRoles: {
                role: {
                    name: string;
                };
            }[];
        };
        department: {
            id: string;
            name: string;
            description: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            code: string;
        } | null;
        designation: {
            id: string;
            name: string;
            description: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            code: string;
        } | null;
        reportingManager: {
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
    }>;
}
