import { PrismaService } from '../prisma/prisma.service';
import { RbacService } from '../rbac/rbac.service';
export declare const PAYROLL_REPORTS_READ_PERMISSION = "payroll-reports:read";
export declare const PAYROLL_REPORTS_READ_ALL_PERMISSION = "payroll-reports:read-all";
export interface PayrollReportAccess {
    employeeId: string | null;
    isElevated: boolean;
}
export declare class PayrollReportAccessService {
    private readonly prisma;
    private readonly rbacService;
    constructor(prisma: PrismaService, rbacService: RbacService);
    requireEmployeeId(userId: string): Promise<string>;
    hasPermission(userId: string, permission: string): Promise<boolean>;
    assertOwnOrElevated(userId: string, targetEmployeeId?: string): Promise<PayrollReportAccess>;
    assertElevated(userId: string): Promise<void>;
}
