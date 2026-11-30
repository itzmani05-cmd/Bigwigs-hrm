import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
} from '@nestjs/common';
import { RbacService } from './rbac.service';

describe('RbacService.approveRoleRequest', () => {
  const signup = {
    email: 'new@company.com',
    fullName: 'Asha Devi Kumar',
    requestedRoleId: 'role-1',
    employee: null,
  };
  const profile = { employeeCode: 'EMP-200', joiningDate: '2026-12-01' };

  const build = ({
    user = signup,
    roleName = 'Employee',
    approverKeys = ['employees:create'],
    codeTaken = false,
  } = {}) => {
    const tx = {
      employee: { create: jest.fn().mockResolvedValue({ id: 'emp-1' }) },
      leaveType: { findMany: jest.fn().mockResolvedValue([]) },
      user: { update: jest.fn() },
      userRole: { create: jest.fn() },
    };
    const prisma = {
      user: { findUnique: jest.fn().mockResolvedValue(user) },
      role: {
        findUnique: jest
          .fn()
          .mockResolvedValue({ id: 'role-1', name: roleName }),
      },
      userRole: { findUnique: jest.fn().mockResolvedValue(null) },
      employee: {
        findUnique: jest
          .fn()
          .mockResolvedValue(codeTaken ? { id: 'emp-0' } : null),
      },
      permission: {
        // The approver's permissions, then the granted role's (none).
        findMany: jest.fn(({ where }) =>
          Promise.resolve(
            where.rolePermissions.some.roleId
              ? []
              : approverKeys.map((key) => {
                  const [module, action] = key.split(':');
                  return { module, action };
                }),
          ),
        ),
      },
      $transaction: jest.fn((run) => run(tx)),
    };
    return { service: new RbacService(prisma as any), tx };
  };

  it('creates the employee profile together with the role', async () => {
    const { service, tx } = build();

    await service.approveRoleRequest('u-1', 'hr', profile);

    expect(tx.employee.create).toHaveBeenCalledWith({
      data: expect.objectContaining({
        userId: 'u-1',
        employeeCode: 'EMP-200',
        firstName: 'Asha',
        lastName: 'Devi Kumar',
        joiningDate: new Date('2026-12-01'),
      }),
    });
    expect(tx.userRole.create).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['employee code', { joiningDate: profile.joiningDate }],
    ['joining date', { employeeCode: profile.employeeCode }],
  ])('needs the %s for a new employee', async (_field, dto) => {
    const { service, tx } = build();

    await expect(service.approveRoleRequest('u-1', 'hr', dto)).rejects.toThrow(
      BadRequestException,
    );
    expect(tx.userRole.create).not.toHaveBeenCalled();
  });

  it('refuses an employee code that is already used', async () => {
    const { service, tx } = build({ codeTaken: true });

    await expect(
      service.approveRoleRequest('u-1', 'hr', profile),
    ).rejects.toThrow(ConflictException);
    expect(tx.userRole.create).not.toHaveBeenCalled();
  });

  it.each(['HR', 'Admin', 'Super Admin'])(
    'does not let HR approve someone as %s',
    async (roleName) => {
      const { service, tx } = build({ roleName });

      await expect(
        service.approveRoleRequest('u-1', 'hr', profile),
      ).rejects.toThrow(ForbiddenException);
      expect(tx.userRole.create).not.toHaveBeenCalled();
    },
  );
});
