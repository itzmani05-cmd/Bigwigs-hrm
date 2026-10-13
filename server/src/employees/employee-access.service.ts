import { ForbiddenException, Injectable } from '@nestjs/common';
import type { User } from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { RbacService } from '../rbac/rbac.service';

/**
 * Permissions such as `employee-documents:read` say what a user may do, not
 * whose record it applies to. Employees hold them for themselves, so routes
 * under `/employees/:employeeId/...` also check that the record is the
 * caller's own unless the caller holds one of the `elevatedKeys` (HR/admin).
 */
@Injectable()
export class EmployeeAccessService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly rbac: RbacService,
  ) {}

  async hasPermission(user: User, key: string): Promise<boolean> {
    const keys = await this.rbac.getUserPermissionKeys(user.id);
    return keys.has(key);
  }

  async assertSelfOrElevated(
    user: User,
    employeeId: string,
    elevatedKeys: string[],
  ): Promise<void> {
    const keys = await this.rbac.getUserPermissionKeys(user.id);
    if (elevatedKeys.some((key) => keys.has(key))) return;

    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
      select: { userId: true },
    });
    if (!employee || employee.userId !== user.id) {
      throw new ForbiddenException('You can only access your own record');
    }
  }
}

/** Holders of these can work on any employee's record, not just their own. */
export const ELEVATED_EMPLOYEE_KEYS = ['employees:update'];
export const ELEVATED_DOCUMENT_KEYS = [
  'employees:update',
  'employee-documents:verify',
];
