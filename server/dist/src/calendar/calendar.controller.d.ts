import type { Response } from 'express';
import { CalendarPdfService } from './calendar-pdf.service';
import { CalendarService } from './calendar.service';
import { CalendarDownloadQueryDto } from './dto/calendar-download-query.dto';
import { CalendarQueryDto } from './dto/calendar-query.dto';
export declare class CalendarController {
    private readonly calendarService;
    private readonly calendarPdfService;
    constructor(calendarService: CalendarService, calendarPdfService: CalendarPdfService);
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
            holidayType: string;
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
                employmentType: string | null;
                employmentStatus: string;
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
            status: string;
            leaveTypeId: string;
            workflowId: string | null;
            startDate: Date;
            endDate: Date;
            durationDays: import("@prisma/client-runtime-utils").Decimal;
            isHalfDay: boolean;
            halfDayType: string | null;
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
            holidayType: string;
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
            status: string;
            leaveTypeId: string;
            workflowId: string | null;
            startDate: Date;
            endDate: Date;
            durationDays: import("@prisma/client-runtime-utils").Decimal;
            isHalfDay: boolean;
            halfDayType: string | null;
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
    downloadMonth(query: CalendarDownloadQueryDto, res: Response): Promise<void>;
    downloadYear(query: CalendarDownloadQueryDto, res: Response): Promise<void>;
}
