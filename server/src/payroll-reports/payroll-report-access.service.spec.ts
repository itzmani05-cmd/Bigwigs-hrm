import { ForbiddenException } from '@nestjs/common';
import { PayrollReportAccessService } from './payroll-report-access.service';

describe('PayrollReportAccessService', () => {
  const employeeFindUnique = jest.fn();
  const getUserPermissionKeys = jest.fn();

  const prisma = { employee: { findUnique: employeeFindUnique } } as any;
  const rbac = { getUserPermissionKeys } as any;

  let service: PayrollReportAccessService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new PayrollReportAccessService(prisma, rbac);
  });

  describe('requireEmployeeId', () => {
    it('returns the employee id for a linked account', async () => {
      employeeFindUnique.mockResolvedValue({ id: 'emp-1' });
      await expect(service.requireEmployeeId('user-1')).resolves.toBe('emp-1');
    });

    it('throws Forbidden when the caller has no employee profile', async () => {
      employeeFindUnique.mockResolvedValue(null);
      await expect(service.requireEmployeeId('user-1')).rejects.toBeInstanceOf(
        ForbiddenException,
      );
    });
  });

  describe('assertOwnOrElevated', () => {
    it('restricts a caller with only payroll-reports:read to their own employeeId', async () => {
      getUserPermissionKeys.mockResolvedValue(
        new Set(['payroll-reports:read']),
      );
      employeeFindUnique.mockResolvedValue({ id: 'emp-1' });

      const result = await service.assertOwnOrElevated('user-1');
      expect(result).toEqual({ employeeId: 'emp-1', isElevated: false });
    });

    it("denies a self-service caller requesting another employee's record", async () => {
      getUserPermissionKeys.mockResolvedValue(
        new Set(['payroll-reports:read']),
      );
      employeeFindUnique.mockResolvedValue({ id: 'emp-1' });

      await expect(
        service.assertOwnOrElevated('user-1', 'emp-2'),
      ).rejects.toBeInstanceOf(ForbiddenException);
    });

    it('bypasses ownership entirely for a caller holding payroll-reports:read-all (HR/Payroll Admin)', async () => {
      getUserPermissionKeys.mockResolvedValue(
        new Set(['payroll-reports:read-all']),
      );

      const result = await service.assertOwnOrElevated('user-hr', 'emp-2');
      expect(result).toEqual({ employeeId: null, isElevated: true });
      expect(employeeFindUnique).not.toHaveBeenCalled();
    });

    it('throws Forbidden for a caller with neither permission and no employee profile', async () => {
      getUserPermissionKeys.mockResolvedValue(new Set());
      employeeFindUnique.mockResolvedValue(null);

      await expect(
        service.assertOwnOrElevated('user-orphan'),
      ).rejects.toBeInstanceOf(ForbiddenException);
    });
  });

  describe('assertElevated', () => {
    it('allows a caller holding payroll-reports:read-all', async () => {
      getUserPermissionKeys.mockResolvedValue(
        new Set(['payroll-reports:read-all']),
      );
      await expect(service.assertElevated('user-hr')).resolves.toBeUndefined();
    });

    it('denies a caller holding only payroll-reports:read', async () => {
      getUserPermissionKeys.mockResolvedValue(
        new Set(['payroll-reports:read']),
      );
      await expect(service.assertElevated('user-1')).rejects.toBeInstanceOf(
        ForbiddenException,
      );
    });
  });
});
