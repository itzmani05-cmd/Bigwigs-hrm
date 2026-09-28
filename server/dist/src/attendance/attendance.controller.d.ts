import { AuditService } from '../audit/audit.service';
import type { User } from '../../generated/prisma/client';
import { AttendanceService } from './attendance.service';
import { CorrectAttendanceDto } from './dto/correct-attendance.dto';
import { MarkAttendanceDto } from './dto/mark-attendance.dto';
import { QueryAttendanceDto } from './dto/query-attendance.dto';
export declare class AttendanceController {
    private readonly attendanceService;
    private readonly auditService;
    constructor(attendanceService: AttendanceService, auditService: AuditService);
    list(query: QueryAttendanceDto, currentUser: User): Promise<{
        items: ({
            employee: {
                id: string;
                employeeCode: string;
                firstName: string;
                lastName: string | null;
                displayName: string | null;
                departmentId: string | null;
                shiftId: string | null;
            };
            correctedByUser: {
                id: string;
                email: string;
            } | null;
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            employeeId: string;
            attendanceDate: Date;
            checkInAt: Date | null;
            checkOutAt: Date | null;
            status: import("../../generated/prisma/enums").AttendanceStatus;
            lateMinutes: number;
            totalWorkMinutes: number;
            totalBreakMinutes: number;
            source: import("../../generated/prisma/enums").AttendanceSource;
            correctionReason: string | null;
            correctedBy: string | null;
            correctedAt: Date | null;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    checkIn(currentUser: User): Promise<{
        employee: {
            id: string;
            employeeCode: string;
            firstName: string;
            lastName: string | null;
            displayName: string | null;
            departmentId: string | null;
            shiftId: string | null;
        };
        correctedByUser: {
            id: string;
            email: string;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        attendanceDate: Date;
        checkInAt: Date | null;
        checkOutAt: Date | null;
        status: import("../../generated/prisma/enums").AttendanceStatus;
        lateMinutes: number;
        totalWorkMinutes: number;
        totalBreakMinutes: number;
        source: import("../../generated/prisma/enums").AttendanceSource;
        correctionReason: string | null;
        correctedBy: string | null;
        correctedAt: Date | null;
    }>;
    checkOut(currentUser: User): Promise<{
        employee: {
            id: string;
            employeeCode: string;
            firstName: string;
            lastName: string | null;
            displayName: string | null;
            departmentId: string | null;
            shiftId: string | null;
        };
        correctedByUser: {
            id: string;
            email: string;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        attendanceDate: Date;
        checkInAt: Date | null;
        checkOutAt: Date | null;
        status: import("../../generated/prisma/enums").AttendanceStatus;
        lateMinutes: number;
        totalWorkMinutes: number;
        totalBreakMinutes: number;
        source: import("../../generated/prisma/enums").AttendanceSource;
        correctionReason: string | null;
        correctedBy: string | null;
        correctedAt: Date | null;
    }>;
    markForEmployee(dto: MarkAttendanceDto, currentUser: User): Promise<{
        employee: {
            id: string;
            employeeCode: string;
            firstName: string;
            lastName: string | null;
            displayName: string | null;
            departmentId: string | null;
            shiftId: string | null;
        };
        correctedByUser: {
            id: string;
            email: string;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        attendanceDate: Date;
        checkInAt: Date | null;
        checkOutAt: Date | null;
        status: import("../../generated/prisma/enums").AttendanceStatus;
        lateMinutes: number;
        totalWorkMinutes: number;
        totalBreakMinutes: number;
        source: import("../../generated/prisma/enums").AttendanceSource;
        correctionReason: string | null;
        correctedBy: string | null;
        correctedAt: Date | null;
    }>;
    get(attendanceId: string, currentUser: User): Promise<{
        employee: {
            id: string;
            employeeCode: string;
            firstName: string;
            lastName: string | null;
            displayName: string | null;
            departmentId: string | null;
            shiftId: string | null;
        };
        correctedByUser: {
            id: string;
            email: string;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        attendanceDate: Date;
        checkInAt: Date | null;
        checkOutAt: Date | null;
        status: import("../../generated/prisma/enums").AttendanceStatus;
        lateMinutes: number;
        totalWorkMinutes: number;
        totalBreakMinutes: number;
        source: import("../../generated/prisma/enums").AttendanceSource;
        correctionReason: string | null;
        correctedBy: string | null;
        correctedAt: Date | null;
    }>;
    update(attendanceId: string, dto: CorrectAttendanceDto, currentUser: User): Promise<{
        employee: {
            id: string;
            employeeCode: string;
            firstName: string;
            lastName: string | null;
            displayName: string | null;
            departmentId: string | null;
            shiftId: string | null;
        };
        correctedByUser: {
            id: string;
            email: string;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        attendanceDate: Date;
        checkInAt: Date | null;
        checkOutAt: Date | null;
        status: import("../../generated/prisma/enums").AttendanceStatus;
        lateMinutes: number;
        totalWorkMinutes: number;
        totalBreakMinutes: number;
        source: import("../../generated/prisma/enums").AttendanceSource;
        correctionReason: string | null;
        correctedBy: string | null;
        correctedAt: Date | null;
    }>;
    correctAttendance(attendanceId: string, dto: CorrectAttendanceDto, currentUser: User): Promise<{
        employee: {
            id: string;
            employeeCode: string;
            firstName: string;
            lastName: string | null;
            displayName: string | null;
            departmentId: string | null;
            shiftId: string | null;
        };
        correctedByUser: {
            id: string;
            email: string;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        attendanceDate: Date;
        checkInAt: Date | null;
        checkOutAt: Date | null;
        status: import("../../generated/prisma/enums").AttendanceStatus;
        lateMinutes: number;
        totalWorkMinutes: number;
        totalBreakMinutes: number;
        source: import("../../generated/prisma/enums").AttendanceSource;
        correctionReason: string | null;
        correctedBy: string | null;
        correctedAt: Date | null;
    }>;
    private correctAndAudit;
}
