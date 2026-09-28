import type { User } from '../../generated/prisma/client';
import { ActivityService } from './activity.service';
import { HeartbeatDto } from './dto/heartbeat.dto';
import { PageLeaveDto } from './dto/page-leave.dto';
import { PageViewDto } from './dto/page-view.dto';
import { QuerySessionsDto } from './dto/query-sessions.dto';
export declare class ActivityController {
    private readonly activityService;
    constructor(activityService: ActivityService);
    heartbeat(dto: HeartbeatDto, currentUser: User): Promise<{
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
    pageView(dto: PageViewDto, currentUser: User): Promise<{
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
    pageLeave(dto: PageLeaveDto, currentUser: User): Promise<{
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
    me(currentUser: User): Promise<{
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
    userActivity(userId: string, currentUser: User): Promise<{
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
    sessions(userId: string, query: QuerySessionsDto, currentUser: User): Promise<{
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
}
