import { AuditService } from '../audit/audit.service';
import type { User } from '../../generated/prisma/client';
import { WorkSessionsService } from './work-sessions.service';
export declare class AttendanceSessionsController {
    private readonly workSessionsService;
    private readonly auditService;
    constructor(workSessionsService: WorkSessionsService, auditService: AuditService);
    list(attendanceId: string, currentUser: User): Promise<{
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
    start(attendanceId: string, currentUser: User): Promise<{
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
}
