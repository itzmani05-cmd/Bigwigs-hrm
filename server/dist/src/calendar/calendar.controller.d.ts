import { CalendarService } from './calendar.service';
import { CalendarQueryDto } from './dto/calendar-query.dto';
export declare class CalendarController {
    private readonly calendarService;
    constructor(calendarService: CalendarService);
    getCombined(query: CalendarQueryDto): Promise<{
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
    getBirthdays(): Promise<{
        employeeId: string;
        name: string;
        month: number;
        day: number;
    }[]>;
    getForEmployee(employeeId: string, query: CalendarQueryDto): Promise<{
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
}
