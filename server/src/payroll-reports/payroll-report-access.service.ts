import { ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RbacService } from '../rbac/rbac.service';

/**
 * Mirrors `attendance:read-all` / `projects:read-all` (see
 * AttendanceAccessService / ProjectAccessService): holders can read any
 * employee's payroll reports and organization-wide aggregates. Everyone else
 * (holding only `payroll-reports:read`) is restricted to their own record on
 * the reports that support self-service access (payslip, salary summary,
 * TDS, CTC, leave/LOP). Organization-wide reports (register, department
 * payroll, bank transfer, statutory filings, summary) are gated on
 * `payroll-reports:read-all` directly at the route level and never fall back
 * to self-scope.
 */
export const PAYROLL_REPORTS_READ_PERMISSION = 'payroll-reports:read';
export const PAYROLL_REPORTS_READ_ALL_PERMISSION = 'payroll-reports:read-all';

export interface PayrollReportAccess {
  employeeId: string | null;
  isElevated: boolean;
}

@Injectable()
export class PayrollReportAccessService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly rbacService: RbacService,
  ) {}

  async requireEmployeeId(userId: string): Promise<string> {
    const employee = await this.prisma.employee.findUnique({
      where: { userId },
      select: { id: true },
    });
    if (!employee) {
      throw new ForbiddenException(
        'Your account is not linked to an employee profile',
      );
    }
    return employee.id;
  }

  async hasPermission(userId: string, permission: string): Promise<boolean> {
    const keys = await this.rbacService.getUserPermissionKeys(userId);
    return keys.has(permission);
  }

  /**
   * Resolves the caller's own employeeId and whether they hold the
   * `payroll-reports:read-all` bypass. Throws if neither applies and a
   * specific `targetEmployeeId` was requested that isn't their own — this is
   * the only tenant/ownership boundary this single-company application has,
   * so it doubles as the "organization isolation" check: an employeeId that
   * belongs to this same database can never be reached by another employee.
   */
  async assertOwnOrElevated(
    userId: string,
    targetEmployeeId?: string,
  ): Promise<PayrollReportAccess> {
    const isElevated = await this.hasPermission(
      userId,
      PAYROLL_REPORTS_READ_ALL_PERMISSION,
    );
    if (isElevated) {
      return { employeeId: null, isElevated: true };
    }

    const employeeId = await this.requireEmployeeId(userId);
    if (targetEmployeeId && targetEmployeeId !== employeeId) {
      throw new ForbiddenException(
        'You can only access your own payroll reports',
      );
    }
    return { employeeId, isElevated: false };
  }

  /** For organization-wide reports; the route guard already requires
   * `payroll-reports:read-all`, so this only exists to give callers a
   * consistent async signature and a single place to extend if a future
   * org-scoping rule is needed. */
  async assertElevated(userId: string): Promise<void> {
    const isElevated = await this.hasPermission(
      userId,
      PAYROLL_REPORTS_READ_ALL_PERMISSION,
    );
    if (!isElevated) {
      throw new ForbiddenException(
        'You do not have permission to access this report',
      );
    }
  }
}
