import { PrismaService } from '../prisma/prisma.service';
import { AttendanceAccessService } from '../attendance/attendance-access.service';
import type { HeartbeatDto } from './dto/heartbeat.dto';
import type { PageLeaveDto } from './dto/page-leave.dto';
import type { PageViewDto } from './dto/page-view.dto';
import type { QuerySessionsDto } from './dto/query-sessions.dto';
export declare class ActivityService {
    private readonly prisma;
    private readonly access;
    private readonly lastHeartbeatAt;
    constructor(prisma: PrismaService, access: AttendanceAccessService);
    heartbeat(userId: string, dto: HeartbeatDto): Promise<{
        ok: boolean;
        throttled: boolean;
        sessionId?: undefined;
        lastActiveAt?: undefined;
    } | {
        ok: boolean;
        sessionId: string;
        lastActiveAt: Date;
        throttled?: undefined;
    }>;
    pageView(userId: string, dto: PageViewDto): Promise<{
        url: string;
        id: string;
        createdAt: Date;
        userId: string;
        leftAt: Date | null;
        sessionId: string;
        pageName: string | null;
        visitedAt: Date;
        durationSeconds: number | null;
    }>;
    pageLeave(userId: string, dto: PageLeaveDto): Promise<{
        url: string;
        id: string;
        createdAt: Date;
        userId: string;
        leftAt: Date | null;
        sessionId: string;
        pageName: string | null;
        visitedAt: Date;
        durationSeconds: number | null;
    } | {
        ok: boolean;
        message: string;
    }>;
    me(userId: string): Promise<{
        recentPageVisits: {
            url: string;
            id: string;
            createdAt: Date;
            userId: string;
            leftAt: Date | null;
            sessionId: string;
            pageName: string | null;
            visitedAt: Date;
            durationSeconds: number | null;
        }[];
        userId: string;
        status: "OFFLINE";
        lastActiveAt: null;
        currentPath: null;
    } | {
        recentPageVisits: {
            url: string;
            id: string;
            createdAt: Date;
            userId: string;
            leftAt: Date | null;
            sessionId: string;
            pageName: string | null;
            visitedAt: Date;
            durationSeconds: number | null;
        }[];
        userId: string;
        status: "OFFLINE" | "ONLINE";
        lastActiveAt: Date;
        currentPath: string | null;
    }>;
    userActivity(callerId: string, targetUserId: string): Promise<{
        recentPageVisits: {
            url: string;
            id: string;
            createdAt: Date;
            userId: string;
            leftAt: Date | null;
            sessionId: string;
            pageName: string | null;
            visitedAt: Date;
            durationSeconds: number | null;
        }[];
        userId: string;
        status: "OFFLINE";
        lastActiveAt: null;
        currentPath: null;
    } | {
        recentPageVisits: {
            url: string;
            id: string;
            createdAt: Date;
            userId: string;
            leftAt: Date | null;
            sessionId: string;
            pageName: string | null;
            visitedAt: Date;
            durationSeconds: number | null;
        }[];
        userId: string;
        status: "OFFLINE" | "ONLINE";
        lastActiveAt: Date;
        currentPath: string | null;
    }>;
    listSessions(callerId: string, targetUserId: string, query: QuerySessionsDto): Promise<{
        items: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            status: import("../../generated/prisma/enums").UserSessionStatus;
            startedAt: Date;
            endedAt: Date | null;
            lastActiveAt: Date;
            currentPath: string | null;
        }[];
        total: number;
        page: number;
        limit: number;
    }>;
    presenceFor(callerId: string, targetUserId: string): Promise<{
        userId: string;
        status: "OFFLINE";
        lastActiveAt: null;
        currentPath: null;
    } | {
        userId: string;
        status: "OFFLINE" | "ONLINE";
        lastActiveAt: Date;
        currentPath: string | null;
    }>;
    listPresence(query: QuerySessionsDto): Promise<{
        items: {
            userId: string;
            user: {
                id: string;
                email: string;
                fullName: string | null;
            };
            status: string;
            lastActiveAt: Date;
            currentPath: string | null;
        }[];
        total: number;
        page: number;
        limit: number;
    }>;
    private isActive;
    private buildPresence;
    private assertCanView;
    private upsertOwnSession;
    private assertOwnSession;
    private closeOpenPageVisit;
}
