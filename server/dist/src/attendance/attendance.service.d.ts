import { AttendanceStatus } from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { AttendanceAccessService } from './attendance-access.service';
import type { CorrectAttendanceDto } from './dto/correct-attendance.dto';
import type { MarkAttendanceDto } from './dto/mark-attendance.dto';
import type { QueryAttendanceDto } from './dto/query-attendance.dto';
export declare class AttendanceService {
    private readonly prisma;
    private readonly access;
    constructor(prisma: PrismaService, access: AttendanceAccessService);
    list(query: QueryAttendanceDto, userId: string): Promise<{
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
            status: AttendanceStatus;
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
    listForEmployee(employeeId: string, query: QueryAttendanceDto, userId: string): Promise<{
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
            status: AttendanceStatus;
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
    get(attendanceId: string, userId: string): Promise<{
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
        status: AttendanceStatus;
        lateMinutes: number;
        totalWorkMinutes: number;
        totalBreakMinutes: number;
        source: import("../../generated/prisma/enums").AttendanceSource;
        correctionReason: string | null;
        correctedBy: string | null;
        correctedAt: Date | null;
    }>;
    checkIn(userId: string): Promise<{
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
        status: AttendanceStatus;
        lateMinutes: number;
        totalWorkMinutes: number;
        totalBreakMinutes: number;
        source: import("../../generated/prisma/enums").AttendanceSource;
        correctionReason: string | null;
        correctedBy: string | null;
        correctedAt: Date | null;
    }>;
    checkOut(userId: string): Promise<{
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
        status: AttendanceStatus;
        lateMinutes: number;
        totalWorkMinutes: number;
        totalBreakMinutes: number;
        source: import("../../generated/prisma/enums").AttendanceSource;
        correctionReason: string | null;
        correctedBy: string | null;
        correctedAt: Date | null;
    }>;
    markForEmployee(dto: MarkAttendanceDto, actorUserId: string): Promise<{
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
        status: AttendanceStatus;
        lateMinutes: number;
        totalWorkMinutes: number;
        totalBreakMinutes: number;
        source: import("../../generated/prisma/enums").AttendanceSource;
        correctionReason: string | null;
        correctedBy: string | null;
        correctedAt: Date | null;
    }>;
    correct(attendanceId: string, dto: CorrectAttendanceDto, actorUserId: string): Promise<{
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
        status: AttendanceStatus;
        lateMinutes: number;
        totalWorkMinutes: number;
        totalBreakMinutes: number;
        source: import("../../generated/prisma/enums").AttendanceSource;
        correctionReason: string | null;
        correctedBy: string | null;
        correctedAt: Date | null;
    }>;
    private assertValidTimes;
    private deriveStatus;
    private dateRangeFilter;
}
