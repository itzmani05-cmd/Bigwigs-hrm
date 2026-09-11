import type { User } from '../../generated/prisma/client';
import { ActivityService } from './activity.service';
import { QuerySessionsDto } from './dto/query-sessions.dto';
export declare class PresenceController {
    private readonly activityService;
    constructor(activityService: ActivityService);
    list(query: QuerySessionsDto): Promise<{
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
    get(userId: string, currentUser: User): Promise<{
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
}
