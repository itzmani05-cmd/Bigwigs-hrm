import { ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RbacService } from '../rbac/rbac.service';

/**
 * Bypass permission mirroring `projects:read-all` (see ProjectAccessService):
 * holders can read/act on any employee's attendance, work sessions or
 * activity records. Everyone else is restricted to their own.
 */
export const ATTENDANCE_READ_ALL_PERMISSION = 'attendance:read-all';
export const WORK_SESSIONS_READ_ALL_PERMISSION = 'work-sessions:read-all';
export const ACTIVITY_READ_ALL_PERMISSION = 'activity:read-all';
export const ATTENDANCE_CORRECT_PERMISSION = 'attendance:correct';

@Injectable()
export class AttendanceAccessService {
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
   * Resolves the caller's own employeeId and whether they hold the given
   * read-all bypass permission. Throws if neither applies and a specific
   * `targetEmployeeId` was requested that isn't their own.
   */
  async assertOwnOrElevated(
    userId: string,
    readAllPermission: string,
    targetEmployeeId?: string,
  ): Promise<{ employeeId: string | null; isElevated: boolean }> {
    const isElevated = await this.hasPermission(userId, readAllPermission);
    if (isElevated) {
      return { employeeId: null, isElevated: true };
    }

    const employeeId = await this.requireEmployeeId(userId);
    if (targetEmployeeId && targetEmployeeId !== employeeId) {
      throw new ForbiddenException(
        'You can only access your own attendance records',
      );
    }
    return { employeeId, isElevated: false };
  }
}
