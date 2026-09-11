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
        source: string;
        attendanceId: string;
        startedAt: Date;
        endedAt: Date | null;
        durationMinutes: number | null;
    }>;
    update(sessionId: string, dto: UpdateWorkSessionDto, currentUser: User): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        source: string;
        attendanceId: string;
        startedAt: Date;
        endedAt: Date | null;
        durationMinutes: number | null;
    }>;
    end(sessionId: string, currentUser: User): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        source: string;
        attendanceId: string;
        startedAt: Date;
        endedAt: Date | null;
        durationMinutes: number | null;
    }>;
}
