import { PrismaService } from '../prisma/prisma.service';
import { AttendanceAccessService } from '../attendance/attendance-access.service';
import type { UpdateWorkSessionDto } from './dto/update-work-session.dto';
export declare class WorkSessionsService {
    private readonly prisma;
    private readonly access;
    constructor(prisma: PrismaService, access: AttendanceAccessService);
    listForAttendance(attendanceId: string, userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        source: import("../../generated/prisma/enums").AttendanceSource;
        attendanceId: string;
        startedAt: Date;
        endedAt: Date | null;
        durationMinutes: number | null;
        activeEmployeeId: string | null;
    }[]>;
    start(attendanceId: string, userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        source: import("../../generated/prisma/enums").AttendanceSource;
        attendanceId: string;
        startedAt: Date;
        endedAt: Date | null;
        durationMinutes: number | null;
        activeEmployeeId: string | null;
    }>;
    get(sessionId: string, userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        source: import("../../generated/prisma/enums").AttendanceSource;
        attendanceId: string;
        startedAt: Date;
        endedAt: Date | null;
        durationMinutes: number | null;
        activeEmployeeId: string | null;
    }>;
    end(sessionId: string, userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        source: import("../../generated/prisma/enums").AttendanceSource;
        attendanceId: string;
        startedAt: Date;
        endedAt: Date | null;
        durationMinutes: number | null;
        activeEmployeeId: string | null;
    }>;
    update(sessionId: string, dto: UpdateWorkSessionDto, userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        source: import("../../generated/prisma/enums").AttendanceSource;
        attendanceId: string;
        startedAt: Date;
        endedAt: Date | null;
        durationMinutes: number | null;
        activeEmployeeId: string | null;
    }>;
    private recomputeAttendanceTotal;
    private requireAttendance;
    private requireSession;
}
