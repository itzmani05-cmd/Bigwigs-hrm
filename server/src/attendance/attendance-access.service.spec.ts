import { ForbiddenException } from '@nestjs/common';
import { AttendanceAccessService } from './attendance-access.service';

describe('AttendanceAccessService', () => {
  const employeeFindUnique = jest.fn();
  const getUserPermissionKeys = jest.fn();

  const prisma = { employee: { findUnique: employeeFindUnique } } as any;
  const rbac = { getUserPermissionKeys } as any;

  let service: AttendanceAccessService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new AttendanceAccessService(prisma, rbac);
  });

  describe('requireEmployeeId', () => {
    it('returns the employee id for a linked account', async () => {
      employeeFindUnique.mockResolvedValue({ id: 'emp-1' });
      await expect(service.requireEmployeeId('user-1')).resolves.toBe('emp-1');
    });

    it('throws Forbidden when the account has no employee profile', async () => {
      employeeFindUnique.mockResolvedValue(null);
      await expect(service.requireEmployeeId('user-1')).rejects.toBeInstanceOf(
        ForbiddenException,
      );
    });
  });

  describe('assertOwnOrElevated', () => {
    it('lets an employee access their own records without the bypass permission', async () => {
      getUserPermissionKeys.mockResolvedValue(new Set());
      employeeFindUnique.mockResolvedValue({ id: 'emp-1' });

      await expect(
        service.assertOwnOrElevated('user-1', 'attendance:read-all', 'emp-1'),
      ).resolves.toEqual({ employeeId: 'emp-1', isElevated: false });
    });

    it('denies an employee trying to reach another employee’s records', async () => {
      getUserPermissionKeys.mockResolvedValue(new Set());
      employeeFindUnique.mockResolvedValue({ id: 'emp-1' });

      await expect(
        service.assertOwnOrElevated('user-1', 'attendance:read-all', 'emp-2'),
      ).rejects.toBeInstanceOf(ForbiddenException);
    });

    it('bypasses ownership entirely for a caller holding the read-all permission (HR/Admin)', async () => {
      getUserPermissionKeys.mockResolvedValue(new Set(['attendance:read-all']));

      const result = await service.assertOwnOrElevated(
        'user-hr',
        'attendance:read-all',
        'emp-2',
      );
      expect(result).toEqual({ employeeId: null, isElevated: true });
      expect(employeeFindUnique).not.toHaveBeenCalled();
    });

    it('allows an elevated caller with no specific target (broad listing)', async () => {
      getUserPermissionKeys.mockResolvedValue(new Set(['attendance:read-all']));

      await expect(
        service.assertOwnOrElevated('user-hr', 'attendance:read-all'),
      ).resolves.toEqual({ employeeId: null, isElevated: true });
    });
  });
});
