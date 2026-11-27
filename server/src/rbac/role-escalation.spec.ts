import { type ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PermissionsGuard } from './permissions.guard';
import { RbacService, SUPER_ADMIN_ROLE } from './rbac.service';

/**
 * Who may hand out which role, and that a route's permissions are enforced.
 * Super Admin holds everything; Admin holds everything except managing roles.
 */
describe('Role access', () => {
  const ASSIGN = 'user-roles:assign';
  const ROLE_ADMIN = 'roles:create';

  const ROLES: Record<string, { name: string; keys: string[] }> = {
    'role-super': { name: SUPER_ADMIN_ROLE, keys: [ASSIGN, ROLE_ADMIN] },
    'role-admin': { name: 'Admin', keys: [ASSIGN] },
    'role-employee': { name: 'Employee', keys: [] },
  };
  const HOLDS: Record<string, string> = {
    superadmin: 'role-super',
    admin: 'role-admin',
  };

  const build = () => {
    const create = jest.fn().mockResolvedValue({});
    const asRows = (keys: string[]) =>
      keys.map((key) => {
        const [module, action] = key.split(':');
        return { module, action };
      });
    const prisma = {
      user: {
        findUnique: jest.fn(({ where }) => Promise.resolve({ id: where.id })),
        update: jest.fn(),
      },
      role: {
        findUnique: jest.fn(({ where }) =>
          Promise.resolve({ id: where.id, name: ROLES[where.id].name }),
        ),
      },
      userRole: { findUnique: jest.fn().mockResolvedValue(null), create },
      permission: {
        findMany: jest.fn(({ where }) => {
          const some = where.rolePermissions.some;
          const roleId =
            some.roleId ?? HOLDS[some.role.userRoles.some.userId as string];
          return Promise.resolve(asRows(ROLES[roleId]?.keys ?? []));
        }),
      },
    };
    return { service: new RbacService(prisma as any), create };
  };

  describe('assigning roles', () => {
    it.each([
      ['themselves', 'admin'],
      ['a colleague', 'someone'],
    ])('an Admin cannot make %s a Super Admin', async (_who, target) => {
      const { service, create } = build();

      await expect(
        service.assignRole(target, 'role-super', 'admin'),
      ).rejects.toBeInstanceOf(ForbiddenException);
      expect(create).not.toHaveBeenCalled();
    });

    it('a Super Admin can make someone a Super Admin', async () => {
      const { service, create } = build();

      await service.assignRole('someone', 'role-super', 'superadmin');

      expect(create).toHaveBeenCalledTimes(1);
    });

    it('nobody can give themselves a role holding more than they have', async () => {
      const { service, create } = build();

      await expect(
        service.assignRole('someone', 'role-admin', 'someone'),
      ).rejects.toBeInstanceOf(ForbiddenException);
      expect(create).not.toHaveBeenCalled();
    });

    it('an Admin can give a colleague the Employee role', async () => {
      const { service, create } = build();

      await service.assignRole('someone', 'role-employee', 'admin');

      expect(create).toHaveBeenCalledTimes(1);
    });
  });

  describe('PermissionsGuard', () => {
    const check = (userId: string, required: string[]) => {
      const reflector = {
        getAllAndOverride: () => required,
      } as unknown as Reflector;
      const context = {
        getHandler: () => undefined,
        getClass: () => undefined,
        switchToHttp: () => ({ getRequest: () => ({ user: { id: userId } }) }),
      } as unknown as ExecutionContext;
      return new PermissionsGuard(reflector, build().service).canActivate(
        context,
      );
    };

    it('refuses an Admin on a route only a Super Admin holds', async () => {
      await expect(check('admin', [ROLE_ADMIN])).rejects.toThrow(
        `Missing permission(s): ${ROLE_ADMIN}`,
      );
      await expect(check('superadmin', [ROLE_ADMIN])).resolves.toBe(true);
    });

    it('needs every listed permission, not just one', async () => {
      await expect(check('admin', [ASSIGN, ROLE_ADMIN])).rejects.toBeInstanceOf(
        ForbiddenException,
      );
    });

    it('lets any signed-in user through a route with no permission', async () => {
      await expect(check('nobody', [])).resolves.toBe(true);
    });
  });
});
