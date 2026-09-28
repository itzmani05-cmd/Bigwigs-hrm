import { AuditService } from '../audit/audit.service';
import type { User } from '../../generated/prisma/client';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { QueryEmployeesDto } from './dto/query-employees.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { EmployeesService } from './employees.service';
export declare class EmployeesController {
    private readonly employeesService;
    private readonly auditService;
    constructor(employeesService: EmployeesService, auditService: AuditService);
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
    listAssignableRoles(currentUser: User): Promise<{
        id: string;
        name: string;
        description: string | null;
    }[]>;
    get(employeeId: string): Promise<{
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
    create(dto: CreateEmployeeDto, currentUser: User): Promise<{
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
    update(employeeId: string, dto: UpdateEmployeeDto, currentUser: User): Promise<{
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
    activate(employeeId: string, currentUser: User): Promise<{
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
    deactivate(employeeId: string, currentUser: User): Promise<{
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
