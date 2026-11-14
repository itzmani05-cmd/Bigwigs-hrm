import { BadRequestException, ForbiddenException } from '@nestjs/common';
import { EmployeesService } from './employees.service';

describe('EmployeesService.create role assignment', () => {
  const roles: Record<string, { id: string; name: string; isActive: boolean }> =
    {
      'r-emp': { id: 'r-emp', name: 'Employee', isActive: true },
      'r-pm': { id: 'r-pm', name: 'Project Manager', isActive: true },
      'r-hr': { id: 'r-hr', name: 'HR', isActive: true },
      'r-sa': { id: 'r-sa', name: 'Super Admin', isActive: true },
      'r-old': { id: 'r-old', name: 'Legacy', isActive: false },
    };

  const userRoleCreate = jest.fn();
  const employeeCreate = jest.fn().mockResolvedValue({ id: 'emp-new' });
  const leaveTypeFindMany = jest.fn().mockResolvedValue([]);
  const leaveBalanceCreateMany = jest.fn();
  const tx = {
    leaveType: { findMany: leaveTypeFindMany },
    leaveBalance: { createMany: leaveBalanceCreateMany },
    user: { create: jest.fn().mockResolvedValue({ id: 'user-new' }) },
    userRole: { create: userRoleCreate },
    employee: { create: employeeCreate },
  };
  const prisma = {
    user: { findUnique: jest.fn().mockResolvedValue(null) },
    employee: { findUnique: jest.fn().mockResolvedValue(null) },
    role: {
      findUnique: jest.fn(
        ({ where }: { where: { id?: string; name?: string } }) =>
          Promise.resolve(
            where.id
              ? (roles[where.id] ?? null)
              : (Object.values(roles).find((r) => r.name === where.name) ??
                  null),
          ),
      ),
    },
    $transaction: jest.fn((fn: (t: typeof tx) => unknown) => fn(tx)),
  };
  const rbac = { getUserPermissionKeys: jest.fn() };

  const dto = {
    email: 'new@company.com',
    password: 'Password@123',
    employeeCode: 'BW-2001',
    firstName: 'New',
    joiningDate: '2026-09-27',
  };

  let service: EmployeesService;
  beforeEach(() => {
    jest.clearAllMocks();
    service = new EmployeesService(prisma as any, rbac as any, {} as any);
  });

  const asHr = () =>
    rbac.getUserPermissionKeys.mockResolvedValue(new Set(['employees:create']));
  const asAdmin = () =>
    rbac.getUserPermissionKeys.mockResolvedValue(
      new Set(['employees:create', 'user-roles:assign']),
    );

  it('defaults to the Employee role when none is picked', async () => {
    asHr();
    await service.create(dto, 'hr-user');
    expect(userRoleCreate.mock.calls[0][0].data).toMatchObject({
      userId: 'user-new',
      roleId: 'r-emp',
      assignedBy: 'hr-user',
    });
  });

  it('allocates default leave for every active leave type to the new employee', async () => {
    asHr();
    leaveTypeFindMany.mockResolvedValueOnce([
      { id: 'lt-casual', defaultDaysPerYear: 12 },
      { id: 'lt-sick', defaultDaysPerYear: 8 },
    ]);
    await service.create(dto, 'hr-user');
    const { data } = leaveBalanceCreateMany.mock.calls[0][0];
    expect(data).toHaveLength(2);
    expect(data[0]).toMatchObject({
      employeeId: 'emp-new',
      leaveTypeId: 'lt-casual',
      allocatedDays: 12,
      remainingDays: 12,
    });
  });

  it('lets HR onboard a Project Manager', async () => {
    asHr();
    await service.create({ ...dto, roleId: 'r-pm' }, 'hr-user');
    expect(userRoleCreate.mock.calls[0][0].data.roleId).toBe('r-pm');
  });

  it('blocks HR from granting the HR role, but allows Admin', async () => {
    asHr();
    await expect(
      service.create({ ...dto, roleId: 'r-hr' }, 'hr-user'),
    ).rejects.toBeInstanceOf(ForbiddenException);
    expect(tx.user.create).not.toHaveBeenCalled();

    asAdmin();
    await service.create({ ...dto, roleId: 'r-hr' }, 'admin-user');
    expect(userRoleCreate.mock.calls[0][0].data.roleId).toBe('r-hr');
  });

  it('blocks Admin from granting Super Admin', async () => {
    asAdmin();
    await expect(
      service.create({ ...dto, roleId: 'r-sa' }, 'admin-user'),
    ).rejects.toBeInstanceOf(ForbiddenException);
  });

  it('rejects an inactive role', async () => {
    asAdmin();
    await expect(
      service.create({ ...dto, roleId: 'r-old' }, 'admin-user'),
    ).rejects.toBeInstanceOf(BadRequestException);
  });
});

describe('EmployeesService.update', () => {
  const prisma = {
    employee: {
      findUnique: jest.fn().mockResolvedValue({ id: 'emp-1' }),
      update: jest.fn().mockResolvedValue({ id: 'emp-1' }),
    },
  };

  let service: EmployeesService;
  beforeEach(() => {
    jest.clearAllMocks();
    service = new EmployeesService(prisma as any, {} as any, {} as any);
  });

  it('refuses to make an employee their own reporting manager', async () => {
    await expect(
      service.update('emp-1', { reportingManagerId: 'emp-1' }, 'hr-user'),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(prisma.employee.update).not.toHaveBeenCalled();
  });

  it('clears optional fields sent as null, including the exit date', async () => {
    await service.update(
      'emp-1',
      { departmentId: null, reportingManagerId: null, exitDate: null },
      'hr-user',
    );

    expect(prisma.employee.update.mock.calls[0][0].data).toMatchObject({
      departmentId: null,
      reportingManagerId: null,
      exitDate: null,
      updatedBy: 'hr-user',
    });
  });

  it('leaves the exit date alone when it is not sent', async () => {
    await service.update('emp-1', { firstName: 'Priya' }, 'hr-user');

    const { data } = prisma.employee.update.mock.calls[0][0];
    expect(data.exitDate).toBeUndefined();
    expect(data.firstName).toBe('Priya');
  });

  it('parses a sent exit date', async () => {
    await service.update('emp-1', { exitDate: '2026-12-31' }, 'hr-user');

    expect(prisma.employee.update.mock.calls[0][0].data.exitDate).toEqual(
      new Date('2026-12-31'),
    );
  });
});
