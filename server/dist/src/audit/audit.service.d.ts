import type { Prisma } from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
interface LogEntry {
    actorId?: string | null;
    action: string;
    entityType: string;
    entityId?: string | null;
    metadata?: Record<string, unknown>;
    ipAddress?: string | null;
    userAgent?: string | null;
}
export declare class AuditService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    log(entry: LogEntry): Prisma.Prisma__AuditLogClient<{
        id: string;
        createdAt: Date;
        action: string;
        ipAddress: string | null;
        userAgent: string | null;
        actorId: string | null;
        entityType: string;
        entityId: string | null;
        metadata: import("@prisma/client/runtime/client").JsonValue | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: Prisma.GlobalOmitConfig | undefined;
    }>;
    list(page: number, limit: number): Prisma.PrismaPromise<({
        actor: {
            id: string;
            email: string;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        action: string;
        ipAddress: string | null;
        userAgent: string | null;
        actorId: string | null;
        entityType: string;
        entityId: string | null;
        metadata: import("@prisma/client/runtime/client").JsonValue | null;
    })[]>;
    get(id: string): Prisma.Prisma__AuditLogClient<({
        actor: {
            id: string;
            email: string;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        action: string;
        ipAddress: string | null;
        userAgent: string | null;
        actorId: string | null;
        entityType: string;
        entityId: string | null;
        metadata: import("@prisma/client/runtime/client").JsonValue | null;
    }) | null, null, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: Prisma.GlobalOmitConfig | undefined;
    }>;
}
export {};
