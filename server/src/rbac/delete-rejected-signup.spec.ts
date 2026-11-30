import { ConflictException, NotFoundException } from '@nestjs/common';
import { RbacService } from './rbac.service';

describe('RbacService.deleteRejectedSignup', () => {
  const rejected = {
    email: 'new@company.com',
    requestedRoleId: null,
    employee: null,
    _count: { userRoles: 0 },
  };

  const build = (user: object | null) => {
    const remove = jest.fn();
    const prisma = {
      user: { findUnique: jest.fn().mockResolvedValue(user), delete: remove },
      passwordResetToken: { deleteMany: jest.fn() },
      authSession: { deleteMany: jest.fn() },
      $transaction: jest.fn().mockResolvedValue([]),
    };
    return { service: new RbacService(prisma as any), remove };
  };

  it('deletes a rejected sign-up', async () => {
    const { service, remove } = build(rejected);

    await expect(service.deleteRejectedSignup('u-1')).resolves.toEqual({
      email: 'new@company.com',
    });
    expect(remove).toHaveBeenCalledWith({ where: { id: 'u-1' } });
  });

  it.each([
    ['is still waiting for a decision', { requestedRoleId: 'role-1' }],
    ['has an employee profile', { employee: { id: 'emp-1' } }],
    ['once held a role', { _count: { userRoles: 1 } }],
  ])('keeps an account that %s', async (_label, change) => {
    const { service, remove } = build({ ...rejected, ...change });

    await expect(service.deleteRejectedSignup('u-1')).rejects.toThrow(
      ConflictException,
    );
    expect(remove).not.toHaveBeenCalled();
  });

  it('reports an unknown user', async () => {
    const { service } = build(null);

    await expect(service.deleteRejectedSignup('u-1')).rejects.toThrow(
      NotFoundException,
    );
  });
});
