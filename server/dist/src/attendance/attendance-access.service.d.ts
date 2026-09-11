import { PrismaService } from '../prisma/prisma.service';
import { RbacService } from '../rbac/rbac.service';
export declare const ATTENDANCE_READ_ALL_PERMISSION = "attendance:read-all";
export declare const WORK_SESSIONS_READ_ALL_PERMISSION = "work-sessions:read-all";
export declare const ACTIVITY_READ_ALL_PERMISSION = "activity:read-all";
export declare const ATTENDANCE_CORRECT_PERMISSION = "attendance:correct";
export declare class AttendanceAccessService {
    private readonly prisma;
    private readonly rbacService;
    constructor(prisma: PrismaService, rbacService: RbacService);
    requireEmployeeId(userId: string): Promise<string>;
    hasPermission(userId: string, permission: string): Promise<boolean>;
    assertOwnOrElevated(userId: string, readAllPermission: string, targetEmployeeId?: string): Promise<{
        employeeId: string | null;
        isElevated: boolean;
    }>;
}
