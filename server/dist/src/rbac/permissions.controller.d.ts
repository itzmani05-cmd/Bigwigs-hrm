import { RbacService } from './rbac.service';
export declare class PermissionsController {
    private readonly rbacService;
    constructor(rbacService: RbacService);
    list(): import("../../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        id: string;
        name: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
        module: string;
        action: string;
    }[]>;
}
