import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { AuditService } from './audit.service';
export declare class AuditLogsController {
    private readonly auditService;
    constructor(auditService: AuditService);
    list(query: PaginationQueryDto): import("../../generated/prisma/internal/prismaNamespace").PrismaPromise<({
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
    get(id: string): import("../../generated/prisma/models").Prisma__AuditLogClient<({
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
        omit: import("../../generated/prisma/internal/prismaNamespace").GlobalOmitConfig | undefined;
    }>;
}
