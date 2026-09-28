import { AuditService } from '../audit/audit.service';
import type { User } from '../../generated/prisma/client';
import { UpdateWorkSessionDto } from './dto/update-work-session.dto';
import { WorkSessionsService } from './work-sessions.service';
export declare class WorkSessionsController {
    private readonly workSessionsService;
    private readonly auditService;
    constructor(workSessionsService: WorkSessionsService, auditService: AuditService);
    get(sessionId: string, currentUser: User): Promise<{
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
    update(sessionId: string, dto: UpdateWorkSessionDto, currentUser: User): Promise<{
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
    end(sessionId: string, currentUser: User): Promise<{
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
