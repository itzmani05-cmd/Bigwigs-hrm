import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { Prisma } from '../../generated/prisma/client';
import {
  canGrantRole,
  grantDefaultLeave,
} from '../employees/employee-provisioning';
import { PrismaService } from '../prisma/prisma.service';
import type { ApproveRoleRequestDto } from './dto/approve-role-request.dto';
import type { CreateRoleDto } from './dto/create-role.dto';
import type { UpdateRoleDto } from './dto/update-role.dto';

/**
 * Every protected endpoint resolves the caller's permissions at least twice
 * (once in PermissionsGuard, again in per-module access checks), each a
 * round trip to the DB. Permissions rarely change mid-session, so a short
 * TTL cache turns most of those into in-memory hits instead of network hops.
 */
const PERMISSION_CACHE_TTL_MS = 60_000;

export const SUPER_ADMIN_ROLE = 'Super Admin';

@Injectable()
export class RbacService {
  // Caches the in-flight promise so concurrent requests for the same user
  // share one query instead of each hitting the DB on a cold cache.
  private readonly permissionCache = new Map<
    string,
    { keys: Promise<Set<string>>; expiresAt: number }
  >();

  constructor(private readonly prisma: PrismaService) {}

  getUserPermissionKeys(userId: string): Promise<Set<string>> {
    const cached = this.permissionCache.get(userId);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.keys;
    }

    const entry = {
      keys: this.loadPermissionKeys(userId),
      expiresAt: Date.now() + PERMISSION_CACHE_TTL_MS,
    };
    this.permissionCache.set(userId, entry);
    // Don't keep a failed lookup cached.
    entry.keys.catch(() => {
      if (this.permissionCache.get(userId) === entry) {
        this.permissionCache.delete(userId);
      }
    });
    return entry.keys;
  }

  private async loadPermissionKeys(userId: string): Promise<Set<string>> {
    // Select only the two columns we need, straight from permissions, rather
    // than loading every user-role, role and role-permission row with it.
    const permissions = await this.prisma.permission.findMany({
      where: {
        rolePermissions: {
          some: {
            // A deactivated role grants nothing.
            role: {
              isActive: true,
              userRoles: { some: { userId, revokedAt: null } },
            },
          },
        },
      },
      select: { module: true, action: true },
    });
    return new Set(permissions.map((p) => `${p.module}:${p.action}`));
  }

  getUserRoles(userId: string) {
    return this.prisma.userRole.findMany({
      where: { userId, revokedAt: null },
      include: { role: true },
      orderBy: { assignedAt: 'desc' },
    });
  }

  private invalidatePermissionCache(userId?: string) {
    if (userId) {
      this.permissionCache.delete(userId);
    } else {
      this.permissionCache.clear();
    }
  }

  listRoles() {
    return this.prisma.role.findMany({
      include: {
        rolePermissions: { include: { permission: true } },
        // People currently holding the role (dashboards show users by role).
        _count: { select: { userRoles: { where: { revokedAt: null } } } },
      },
      orderBy: { name: 'asc' },
    });
  }

  async getRole(id: string) {
    const role = await this.prisma.role.findUnique({
      where: { id },
      include: { rolePermissions: { include: { permission: true } } },
    });
    if (!role) {
      throw new NotFoundException('Role not found');
    }
    return role;
  }

  async createRole(dto: CreateRoleDto) {
    const existing = await this.prisma.role.findUnique({
      where: { name: dto.name },
    });
    if (existing) {
      throw new ConflictException('A role with this name already exists');
    }

    return this.prisma.role.create({
      data: {
        name: dto.name,
        description: dto.description,
        rolePermissions: dto.permissionIds
          ? {
              create: dto.permissionIds.map((permissionId) => ({
                permissionId,
              })),
            }
          : undefined,
      },
      include: { rolePermissions: { include: { permission: true } } },
    });
  }

  async updateRole(id: string, dto: UpdateRoleDto) {
    await this.getRole(id);

    try {
      // Swapping the permission list and updating the role is one all-or-nothing
      // step: a bad permission id or a duplicate name must never leave the role
      // with an empty permission list.
      return await this.prisma.$transaction(async (tx) => {
        if (dto.permissionIds) {
          await tx.rolePermission.deleteMany({ where: { roleId: id } });
        }
        return tx.role.update({
          where: { id },
          data: {
            name: dto.name,
            description: dto.description,
            isActive: dto.isActive,
            rolePermissions: dto.permissionIds
              ? {
                  create: dto.permissionIds.map((permissionId) => ({
                    permissionId,
                  })),
                }
              : undefined,
          },
          include: { rolePermissions: { include: { permission: true } } },
        });
      });
    } finally {
      // Invalidate after the writes: clearing first lets a concurrent request
      // re-cache the old permissions before the update lands.
      this.invalidatePermissionCache();
    }
  }

  async deleteRole(id: string) {
    await this.getRole(id);
    try {
      await this.prisma.role.delete({ where: { id } });
    } finally {
      this.invalidatePermissionCache();
    }
  }

  listPermissions() {
    return this.prisma.permission.findMany({
      orderBy: [{ module: 'asc' }, { action: 'asc' }],
    });
  }

  /** `alongside` runs in the same transaction as the grant, so both happen or neither does. */
  async assignRole(
    userId: string,
    roleId: string,
    assignedBy: string,
    alongside?: (tx: Prisma.TransactionClient) => Promise<unknown>,
  ) {
    const [user, role] = await Promise.all([
      this.prisma.user.findUnique({ where: { id: userId } }),
      this.prisma.role.findUnique({ where: { id: roleId } }),
    ]);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    if (!role) {
      throw new NotFoundException('Role not found');
    }

    const existing = await this.prisma.userRole.findUnique({
      where: { userId_roleId: { userId, roleId } },
    });

    if (existing && !existing.revokedAt) {
      throw new ConflictException('User already has this role');
    }

    await this.assertNoEscalation(userId, role, assignedBy);

    const grant = async (db: Prisma.TransactionClient) => {
      // A pending signup request is settled once that role is granted.
      if (user.requestedRoleId === roleId) {
        await db.user.update({
          where: { id: userId },
          data: { requestedRoleId: null },
        });
      }
      if (existing) {
        return db.userRole.update({
          where: { id: existing.id },
          data: { revokedAt: null, assignedBy, assignedAt: new Date() },
        });
      }

      return db.userRole.create({
        data: { userId, roleId, assignedBy, assignedAt: new Date() },
      });
    };

    try {
      if (!alongside) return await grant(this.prisma);
      return await this.prisma.$transaction(async (tx) => {
        await alongside(tx);
        return grant(tx);
      });
    } finally {
      this.invalidatePermissionCache(userId);
    }
  }

  /**
   * Accounts waiting for approval: active users that hold no role yet. They
   * cannot sign in until one is granted. `requestedRole` is what they asked
   * for at sign up, if anything.
   */
  async listRoleRequests() {
    const users = await this.prisma.user.findMany({
      where: {
        isActive: true,
        userRoles: { none: { revokedAt: null, role: { isActive: true } } },
      },
      select: {
        id: true,
        email: true,
        fullName: true,
        createdAt: true,
        requestedRole: { select: { id: true, name: true } },
        employee: { select: { id: true } },
      },
      orderBy: { createdAt: 'asc' },
    });
    return users.map(({ employee, ...user }) => ({
      ...user,
      hasProfile: Boolean(employee),
    }));
  }

  /**
   * Grants the requested role (or `dto.roleId` when the user asked for none)
   * and creates the employee profile, so the first sign in opens account setup.
   */
  async approveRoleRequest(
    userId: string,
    approverId: string,
    dto: ApproveRoleRequestDto,
  ) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        email: true,
        fullName: true,
        requestedRoleId: true,
        employee: { select: { id: true } },
      },
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    const roleId = dto.roleId ?? user.requestedRoleId;
    if (!roleId) {
      throw new BadRequestException('Choose a role to approve this user with');
    }
    const role = await this.prisma.role.findUnique({
      where: { id: roleId },
      select: { name: true },
    });
    if (!role) {
      throw new NotFoundException('Role not found');
    }
    const approverKeys = await this.getUserPermissionKeys(approverId);
    if (!canGrantRole(role.name, approverKeys)) {
      throw new ForbiddenException(
        `You are not allowed to grant the "${role.name}" role`,
      );
    }

    let createProfile:
      ((tx: Prisma.TransactionClient) => Promise<void>) | undefined;
    if (!user.employee) {
      const { employeeCode, joiningDate } = dto;
      if (!employeeCode || !joiningDate) {
        throw new BadRequestException(
          'Enter the employee code and joining date',
        );
      }
      const codeTaken = await this.prisma.employee.findUnique({
        where: { employeeCode },
        select: { id: true },
      });
      if (codeTaken) {
        throw new ConflictException(
          'An employee with this code already exists',
        );
      }
      const fullName = user.fullName?.trim();
      const [firstName, ...rest] = (fullName || user.email.split('@')[0]).split(
        /\s+/,
      );
      createProfile = async (tx) => {
        const employee = await tx.employee.create({
          data: {
            userId,
            employeeCode,
            firstName: firstName.slice(0, 100),
            lastName: rest.join(' ').slice(0, 100) || undefined,
            displayName: fullName || undefined,
            employmentType: 'FULL_TIME',
            joiningDate: new Date(joiningDate),
            createdBy: approverId,
            updatedBy: approverId,
          },
        });
        await grantDefaultLeave(tx, employee.id);
      };
    }

    try {
      await this.assignRole(userId, roleId, approverId, createProfile);
    } catch (error) {
      // Already holds the role: the request is moot, so just close it.
      if (!(error instanceof ConflictException)) throw error;
      await this.prisma.user.update({
        where: { id: userId },
        data: { requestedRoleId: null },
      });
    }
    return { roleId, roleName: role.name };
  }

  async rejectRoleRequest(userId: string) {
    const result = await this.prisma.user.updateMany({
      where: { id: userId, requestedRoleId: { not: null } },
      data: { requestedRoleId: null },
    });
    if (result.count === 0) {
      throw new NotFoundException('No pending role request for this user');
    }
  }

  /**
   * Permanently removes a rejected sign-up, which frees the email to sign up
   * again. Accounts that were ever given a role or an employee profile are kept.
   */
  async deleteRejectedSignup(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        email: true,
        requestedRoleId: true,
        employee: { select: { id: true } },
        _count: { select: { userRoles: true } },
      },
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    if (user.requestedRoleId) {
      throw new ConflictException('Reject this request before deleting it');
    }
    if (user.employee || user._count.userRoles > 0) {
      throw new ConflictException(
        'This account has been used before, so it cannot be deleted',
      );
    }
    await this.prisma.$transaction([
      this.prisma.passwordResetToken.deleteMany({ where: { userId } }),
      this.prisma.authSession.deleteMany({ where: { userId } }),
      this.prisma.user.delete({ where: { id: userId } }),
    ]);
    return { email: user.email };
  }

  async removeRole(userId: string, roleId: string, actorId: string) {
    const existing = await this.prisma.userRole.findUnique({
      where: { userId_roleId: { userId, roleId } },
    });
    if (!existing || existing.revokedAt) {
      throw new NotFoundException('User does not have this role');
    }

    await this.assertMayRevoke(roleId, actorId);

    try {
      return await this.prisma.userRole.update({
        where: { id: existing.id },
        data: { revokedAt: new Date() },
      });
    } finally {
      this.invalidatePermissionCache(userId);
    }
  }

  /**
   * Mirrors the assignment rule: only someone holding every permission of the
   * Super Admin role may take that role away from anyone.
   */
  private async assertMayRevoke(roleId: string, actorId: string) {
    const role = await this.prisma.role.findUnique({
      where: { id: roleId },
      select: { id: true, name: true },
    });
    if (role?.name !== SUPER_ADMIN_ROLE) return;
    if (await this.holdsEveryPermissionOf(role.id, actorId)) return;
    throw new ForbiddenException(
      'You cannot remove a role that carries permissions you do not hold yourself',
    );
  }

  private async holdsEveryPermissionOf(roleId: string, userId: string) {
    const [userKeys, roleKeys] = await Promise.all([
      this.getUserPermissionKeys(userId),
      this.prisma.permission.findMany({
        where: { rolePermissions: { some: { roleId } } },
        select: { module: true, action: true },
      }),
    ]);
    return roleKeys.every((p) => userKeys.has(`${p.module}:${p.action}`));
  }

  /**
   * Nobody may use role assignment to give themselves power they do not have,
   * and the Super Admin role can only be handed out by someone who already
   * holds every permission it carries.
   */
  private async assertNoEscalation(
    targetUserId: string,
    role: { id: string; name: string },
    actorId: string,
  ) {
    if (await this.holdsEveryPermissionOf(role.id, actorId)) return;
    if (targetUserId === actorId || role.name === SUPER_ADMIN_ROLE) {
      throw new ForbiddenException(
        'You cannot grant a role that carries permissions you do not hold yourself',
      );
    }
  }
}
