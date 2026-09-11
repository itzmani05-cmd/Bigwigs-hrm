import { AuditService } from '../audit/audit.service';
import type { User } from '../../generated/prisma/client';
import { AssignRoleDto } from './dto/assign-role.dto';
import { RbacService } from './rbac.service';
export declare class UserRolesController {
    private readonly rbacService;
    private readonly auditService;
    constructor(rbacService: RbacService, auditService: AuditService);
    assign(userId: string, dto: AssignRoleDto, currentUser: User): Promise<{
        id: string;
        userId: string;
        roleId: string;
        assignedBy: string | null;
        assignedAt: Date;
        revokedAt: Date | null;
    }>;
    remove(userId: string, roleId: string, currentUser: User): Promise<{
        message: string;
    }>;
}
