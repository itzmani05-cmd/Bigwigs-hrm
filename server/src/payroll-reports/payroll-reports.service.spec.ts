import { ForbiddenException } from '@nestjs/common';
import { PayrollReportsService } from './payroll-reports.service';

describe('PayrollReportsService', () => {
  const assertOwnOrElevated = jest.fn();
  const assertElevated = jest.fn();
  const getUserPermissionKeys = jest.fn();
  const auditLogCount = jest.fn();
  const queryRaw = jest.fn();

  const access = { assertOwnOrElevated, assertElevated } as any;
  const rbac = { getUserPermissionKeys } as any;
  const prisma = {
    auditLog: { count: auditLogCount },
    $queryRaw: queryRaw,
    payrollItem: {
      findMany: jest.fn().mockResolvedValue([]),
      count: jest.fn().mockResolvedValue(0),
    },
    $transaction: jest.fn((ops: Promise<unknown>[]) => Promise.all(ops)),
  } as any;

  let service: PayrollReportsService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new PayrollReportsService(prisma, access, rbac);
  });

  describe('self-service reports (e.g. TDS)', () => {
    it("resolves the caller's scope via PayrollReportAccessService before querying", async () => {
      assertOwnOrElevated.mockResolvedValue({
        employeeId: 'emp-1',
        isElevated: false,
      });
      prisma.taxComputation = {
        findMany: jest.fn().mockResolvedValue([]),
        count: jest.fn().mockResolvedValue(0),
      };

      await service.generateTdsReport({ employeeId: 'someone-else' }, 'user-1');

      expect(assertOwnOrElevated).toHaveBeenCalledWith(
        'user-1',
        'someone-else',
      );
    });
  });

  describe('organization-wide reports (e.g. payroll register)', () => {
    it('enforces payroll-reports:read-all in the service layer even though the route already requires it', async () => {
      assertElevated.mockRejectedValue(new ForbiddenException());

      await expect(
        service.generatePayrollRegister({} as any, 'user-1'),
      ).rejects.toBeInstanceOf(ForbiddenException);
      expect(prisma.payrollItem.findMany).not.toHaveBeenCalled();
    });

    it('proceeds when the caller is elevated', async () => {
      assertElevated.mockResolvedValue(undefined);
      prisma.payrollItem.aggregate = jest.fn().mockResolvedValue({ _sum: {} });

      await service.generatePayrollRegister({}, 'user-hr');

      expect(assertElevated).toHaveBeenCalledWith('user-hr');
      expect(prisma.payrollItem.findMany).toHaveBeenCalled();
    });
  });

  describe('getSummary', () => {
    it('requires payroll-reports:read-all and derives numbers from AuditLog, never fabricating scheduledReports', async () => {
      assertElevated.mockResolvedValue(undefined);
      auditLogCount.mockResolvedValue(7);
      queryRaw.mockResolvedValue([
        { report_type: 'payslips', count: BigInt(5) },
      ]);

      const summary = await service.getSummary('user-hr');

      expect(summary.generatedThisMonth).toBe(7);
      expect(summary.mostUsedReport).toBe('payslips');
      expect(summary.scheduledReports).toBeNull();
      expect(summary.totalReports).toBe(12);
    });
  });

  describe('getReportTypes', () => {
    it('marks organization-wide reports as not permitted for a self-service-only caller', async () => {
      getUserPermissionKeys.mockResolvedValue(
        new Set(['payroll-reports:read']),
      );

      const types = await service.getReportTypes('user-employee');

      const register = types.find((t) => t.id === 'payroll-register');
      const payslips = types.find((t) => t.id === 'payslips');
      expect(register?.permitted).toBe(false);
      expect(payslips?.permitted).toBe(true);
    });

    it('marks every report as permitted for a caller holding payroll-reports:read-all', async () => {
      getUserPermissionKeys.mockResolvedValue(
        new Set(['payroll-reports:read-all']),
      );

      const types = await service.getReportTypes('user-hr');

      expect(types.every((t) => t.permitted)).toBe(true);
      expect(types).toHaveLength(12);
    });
  });
});
