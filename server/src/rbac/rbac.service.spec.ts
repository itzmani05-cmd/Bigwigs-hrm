import { ForbiddenException } from '@nestjs/common';
import { RbacService, SUPER_ADMIN_ROLE } from './rbac.service';

describe('RbacService.removeRole', () => {
  const superKeys = [
    { module: 'roles', action: 'update' },
    { module: 'user-roles', action: 'remove' },
  ];

  const build = (roleName: string, actorKeys: typeof superKeys) => {
    const update = jest.fn().mockResolvedValue({});
    const prisma = {
      userRole: {
        findUnique: jest
          .fn()
          .mockResolvedValue({ id: 'ur-1', revokedAt: null }),
        update,
      },
      role: {
        findUnique: jest
          .fn()
          .mockResolvedValue({ id: 'role-1', name: roleName }),
      },
      permission: {
        // First call loads the actor's permissions, the second the role's.
        findMany: jest.fn(({ where }) =>
          Promise.resolve(
            where.rolePermissions.some.roleId ? superKeys : actorKeys,
          ),
        ),
      },
    };
    return { service: new RbacService(prisma as any), update };
  };

  it('refuses to take Super Admin away when the caller holds less', async () => {
    const { service, update } = build(SUPER_ADMIN_ROLE, [superKeys[1]]);

    await expect(
      service.removeRole('target', 'role-1', 'admin'),
    ).rejects.toThrow(ForbiddenException);
    expect(update).not.toHaveBeenCalled();
  });

  it('lets a holder of every Super Admin permission remove it', async () => {
    const { service, update } = build(SUPER_ADMIN_ROLE, superKeys);

    await service.removeRole('target', 'role-1', 'root');
    expect(update).toHaveBeenCalledTimes(1);
  });

  it('does not restrict removing other roles', async () => {
    const { service, update } = build('HR', [superKeys[1]]);

    await service.removeRole('target', 'role-1', 'admin');
    expect(update).toHaveBeenCalledTimes(1);
  });
});
