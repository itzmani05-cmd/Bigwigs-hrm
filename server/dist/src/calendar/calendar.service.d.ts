import { PrismaService } from '../prisma/prisma.service';
interface Range {
    from?: string;
    to?: string;
}
export declare class CalendarService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getBirthdays(): Promise<{
        employeeId: string;
        name: string;
        month: number;
        day: number;
    }[]>;
    getCombined(range: Range): Promise<{
        holidays: {
            id: string;
            name: string;
            description: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string;
            holidayDate: Date;
            holidayType: import("../../generated/prisma/enums").HolidayType;
            isOptional: boolean;
        }[];
        leaves: ({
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
            leaveType: {
                id: string;
                name: string;
                description: string | null;
                isActive: boolean;
                createdAt: Date;
                updatedAt: Date;
                code: string;
                defaultDaysPerYear: import("@prisma/client-runtime-utils").Decimal;
                isPaid: boolean;
                allowHalfDay: boolean;
                requiresAttachment: boolean;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            employeeId: string;
            status: import("../../generated/prisma/enums").LeaveStatus;
            leaveTypeId: string;
            workflowId: string | null;
            startDate: Date;
            endDate: Date;
            durationDays: import("@prisma/client-runtime-utils").Decimal;
            isHalfDay: boolean;
            halfDayType: import("../../generated/prisma/enums").HalfDayType | null;
            reason: string | null;
            attachmentId: string | null;
            currentApprovalLevel: number | null;
            appliedAt: Date;
        })[];
        events: {
            id: string;
            description: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string;
            title: string;
            startAt: Date;
            endAt: Date | null;
            location: string | null;
        }[];
    }>;
    getForEmployee(employeeId: string, range: Range): Promise<{
        holidays: {
            id: string;
            name: string;
            description: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string;
            holidayDate: Date;
            holidayType: import("../../generated/prisma/enums").HolidayType;
            isOptional: boolean;
        }[];
        leaves: ({
            leaveType: {
                id: string;
                name: string;
                description: string | null;
                isActive: boolean;
                createdAt: Date;
                updatedAt: Date;
                code: string;
                defaultDaysPerYear: import("@prisma/client-runtime-utils").Decimal;
                isPaid: boolean;
                allowHalfDay: boolean;
                requiresAttachment: boolean;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            employeeId: string;
            status: import("../../generated/prisma/enums").LeaveStatus;
            leaveTypeId: string;
            workflowId: string | null;
            startDate: Date;
            endDate: Date;
            durationDays: import("@prisma/client-runtime-utils").Decimal;
            isHalfDay: boolean;
            halfDayType: import("../../generated/prisma/enums").HalfDayType | null;
            reason: string | null;
            attachmentId: string | null;
            currentApprovalLevel: number | null;
            appliedAt: Date;
        })[];
        events: {
            id: string;
            description: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string;
            title: string;
            startAt: Date;
            endAt: Date | null;
            location: string | null;
        }[];
    }>;
    private buildDateFilter;
}
export {};
