import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { companyTodayKey } from '../common/timezone.util';
import { ExitsService } from './exits.service';

const DAY_MS = 24 * 60 * 60 * 1000;
const day = (offset: number) =>
  new Date(Date.parse(`${companyTodayKey()}T00:00:00.000Z`) + offset * DAY_MS);

const exitRow = (over: Record<string, unknown> = {}) => ({
  id: 'x1',
  employeeId: 'e1',
  type: 'RESIGNATION',
  status: 'SUBMITTED',
  reason: 'Moving on',
  noticeDays: 30,
  requestedLastDay: day(30),
  approvedLastDay: null,
  employee: {
    id: 'e1',
    userId: 'u-emp',
    employeeCode: 'E001',
    firstName: 'Asha',
    lastName: 'Rao',
    displayName: null,
    reportingManagerId: 'e-mgr',
    department: null,
    designation: null,
    reportingManager: null,
  },
  ...over,
});

describe('ExitsService', () => {
  // submit() now checks and inserts under a per-employee advisory lock inside a
  // transaction; the stand-in client forwards those two calls to the same mocks.
  const tx = {
    $executeRaw: jest.fn(),
    employeeExit: {
      updateMany: jest.fn(),
      findFirst: (...args: unknown[]) =>
        (prisma.employeeExit.findFirst as any)(...args),
      create: (...args: unknown[]) =>
        (prisma.employeeExit.create as any)(...args),
    },
    employee: { update: jest.fn() },
    user: { update: jest.fn() },
    authSession: { updateMany: jest.fn() },
    projectMember: { updateMany: jest.fn() },
    teamMember: { updateMany: jest.fn() },
  };
  const prisma = {
    employee: { findUnique: jest.fn() },
    employeeExit: {
      findUnique: jest.fn(),
      findFirst: jest.fn(),
      create: jest.fn(),
      updateMany: jest.fn(),
    },
    $transaction: jest.fn((fn: (t: typeof tx) => unknown) => fn(tx)),
  };
  const rbac = { getUserPermissionKeys: jest.fn() };
  const audit = { log: jest.fn().mockResolvedValue(undefined) };
  const checklists = { ensure: jest.fn(), cancel: jest.fn(), get: jest.fn() };
  const notifications = {
    exitSubmitted: jest.fn(),
    exitManagerApproved: jest.fn(),
    exitDecided: jest.fn(),
  };
  let service: ExitsService;

  beforeEach(() => {
    jest.resetAllMocks();
    audit.log.mockResolvedValue(undefined);
    prisma.$transaction.mockImplementation((fn: any) => fn(tx));
    service = new ExitsService(
      prisma as any,
      rbac as any,
      audit as any,
      checklists as any,
      notifications as any,
    );
  });

  it('lets only HR record an exit for someone else', async () => {
    rbac.getUserPermissionKeys.mockResolvedValue(new Set(['exit:submit']));

    await expect(
      service.submit({ reason: 'x y z', employeeId: 'e2' }, 'u-emp'),
    ).rejects.toBeInstanceOf(ForbiddenException);
    expect(prisma.employeeExit.create).not.toHaveBeenCalled();
  });

  it('rejects a second resignation while one is open', async () => {
    rbac.getUserPermissionKeys.mockResolvedValue(new Set(['exit:submit']));
    prisma.employee.findUnique
      .mockResolvedValueOnce({ id: 'e1' })
      .mockResolvedValueOnce({ id: 'e1', employmentStatus: 'ACTIVE' });
    prisma.employeeExit.findFirst.mockResolvedValue({ id: 'x0' });

    await expect(
      service.submit({ reason: 'Moving on' }, 'u-emp'),
    ).rejects.toBeInstanceOf(ConflictException);
  });

  it('approving sets the exit date and starts the offboarding checklist', async () => {
    prisma.employeeExit.findUnique
      .mockResolvedValueOnce(exitRow())
      .mockResolvedValue(exitRow({ status: 'NOTICE_PERIOD' }));
    tx.employeeExit.updateMany.mockResolvedValue({ count: 1 });
    checklists.get.mockResolvedValue(null);

    await service.approve(
      'x1',
      { lastWorkingDay: day(14).toISOString() },
      'u-hr',
    );

    expect(checklists.ensure).toHaveBeenCalledWith(
      'e1',
      'OFFBOARDING',
      day(14),
    );
    expect(tx.employee.update).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ exitDate: day(14) }),
      }),
    );
    expect(notifications.exitDecided).toHaveBeenCalledWith('x1', 'approved');
  });

  it('only the reporting manager can give the manager sign-off', async () => {
    prisma.employeeExit.findUnique.mockResolvedValue(exitRow());
    prisma.employee.findUnique.mockResolvedValue({ id: 'someone-else' });

    await expect(
      service.managerApprove('x1', 'u-other'),
    ).rejects.toBeInstanceOf(ForbiddenException);
  });

  it('will not revoke access while required checklist steps are open', async () => {
    prisma.employeeExit.findUnique.mockResolvedValue(
      exitRow({ status: 'NOTICE_PERIOD', approvedLastDay: day(0) }),
    );
    checklists.get.mockResolvedValue({
      items: [
        {
          title: 'Assets returned',
          isRequired: true,
          status: 'PENDING',
          autoCheckKey: 'ASSETS_RETURNED',
        },
        {
          title: 'System access revoked',
          isRequired: true,
          status: 'PENDING',
          autoCheckKey: 'ACCESS_REVOKED',
        },
      ],
    });

    await expect(service.revokeAccess('x1', false, 'u-hr')).rejects.toThrow(
      /Assets returned/,
    );
    expect(tx.user.update).not.toHaveBeenCalled();
  });

  it('revokes login, sessions and memberships once everything else is done', async () => {
    prisma.employeeExit.findUnique
      .mockResolvedValueOnce(
        exitRow({ status: 'NOTICE_PERIOD', approvedLastDay: day(0) }),
      )
      .mockResolvedValue(exitRow({ status: 'CLEARED' }));
    checklists.get.mockResolvedValue({
      status: 'IN_PROGRESS',
      items: [
        {
          title: 'Assets returned',
          isRequired: true,
          status: 'DONE',
          autoCheckKey: 'ASSETS_RETURNED',
        },
        {
          title: 'System access revoked',
          isRequired: true,
          status: 'PENDING',
          autoCheckKey: 'ACCESS_REVOKED',
        },
      ],
    });
    tx.employeeExit.updateMany.mockResolvedValue({ count: 1 });

    await service.revokeAccess('x1', false, 'u-hr');

    expect(tx.user.update).toHaveBeenCalledWith({
      where: { id: 'u-emp' },
      data: { isActive: false },
    });
    expect(tx.authSession.updateMany).toHaveBeenCalled();
    expect(tx.projectMember.updateMany).toHaveBeenCalled();
    expect(tx.teamMember.updateMany).toHaveBeenCalled();
  });

  it('does not let the letters step block revoking, since letters follow revocation', async () => {
    prisma.employeeExit.findUnique
      .mockResolvedValueOnce(
        exitRow({ status: 'NOTICE_PERIOD', approvedLastDay: day(0) }),
      )
      .mockResolvedValue(exitRow({ status: 'CLEARED' }));
    checklists.get.mockResolvedValue({
      status: 'IN_PROGRESS',
      items: [
        {
          title: 'Letters issued',
          isRequired: true,
          status: 'PENDING',
          autoCheckKey: 'LETTERS_ISSUED',
        },
        {
          title: 'System access revoked',
          isRequired: true,
          status: 'PENDING',
          autoCheckKey: 'ACCESS_REVOKED',
        },
      ],
    });
    tx.employeeExit.updateMany.mockResolvedValue({ count: 1 });

    await service.revokeAccess('x1', false, 'u-hr');

    expect(tx.user.update).toHaveBeenCalled();
  });

  describe('changeLastDay', () => {
    const inNotice = (over: object = {}) => ({
      id: 'x1',
      employeeId: 'e1',
      status: 'NOTICE_PERIOD',
      approvedLastDay: new Date('2030-01-10T00:00:00Z'),
      employee: { userId: 'u-emp' },
      ...over,
    });

    it('only works during the notice period', async () => {
      prisma.employeeExit.findUnique.mockResolvedValue(
        inNotice({ status: 'SUBMITTED' }),
      );
      await expect(
        service.changeLastDay('x1', '2030-02-01', 'u-hr'),
      ).rejects.toBeInstanceOf(ConflictException);
      expect(tx.employeeExit.updateMany).not.toHaveBeenCalled();
    });

    it('refuses a date in the past', async () => {
      prisma.employeeExit.findUnique.mockResolvedValue(inNotice());
      await expect(
        service.changeLastDay('x1', '2020-01-01', 'u-hr'),
      ).rejects.toBeInstanceOf(BadRequestException);
    });

    it('moves the exit and the employee exit date together', async () => {
      prisma.employeeExit.findUnique.mockResolvedValue(inNotice());
      tx.employeeExit.updateMany.mockResolvedValue({ count: 1 });
      await service.changeLastDay('x1', '2030-02-01', 'u-hr');
      expect(tx.employeeExit.updateMany).toHaveBeenCalledWith({
        where: { id: 'x1', status: 'NOTICE_PERIOD' },
        data: { approvedLastDay: new Date('2030-02-01T00:00:00Z') },
      });
      expect(tx.employee.update).toHaveBeenCalledWith({
        where: { id: 'e1' },
        data: { exitDate: new Date('2030-02-01T00:00:00Z'), updatedBy: 'u-hr' },
      });
    });
  });

  describe('autoRevokeAccess', () => {
    // Late on the last working day, whatever time the suite runs.
    const afterWork = new Date(day(0).getTime() + 15 * 60 * 60 * 1000);

    const openHandover = {
      status: 'IN_PROGRESS',
      items: [
        {
          title: 'Handover',
          isRequired: true,
          status: 'PENDING',
          autoCheckKey: null,
        },
      ],
    };

    afterEach(() => {
      delete process.env.EXIT_AUTO_REVOKE_POLICY;
    });

    it('revokes on the last working day even with handover open, as the system', async () => {
      prisma.employeeExit.findUnique.mockResolvedValue(
        exitRow({ status: 'NOTICE_PERIOD', approvedLastDay: day(0) }),
      );
      checklists.get.mockResolvedValue(openHandover);
      tx.employeeExit.updateMany.mockResolvedValue({ count: 1 });

      const result = await service.autoRevokeAccess('x1', afterWork);

      expect(result.blockedBy).toEqual([]);
      expect(tx.user.update).toHaveBeenCalled();
      expect(audit.log).toHaveBeenCalledWith(
        expect.objectContaining({
          actorId: null,
          action: 'EXIT_ACCESS_REVOKED',
          metadata: expect.objectContaining({
            automatic: true,
            openStepsAtRevoke: ['Handover'],
          }),
        }),
      );
    });

    it('waits and reports the open steps under the strict policy', async () => {
      process.env.EXIT_AUTO_REVOKE_POLICY = 'strict';
      prisma.employeeExit.findUnique.mockResolvedValue(
        exitRow({ status: 'NOTICE_PERIOD', approvedLastDay: day(0) }),
      );
      checklists.get.mockResolvedValue(openHandover);

      const result = await service.autoRevokeAccess('x1', afterWork);

      expect(result.blockedBy).toEqual(['Handover']);
      expect(tx.user.update).not.toHaveBeenCalled();
    });

    it('does nothing before the last working day', async () => {
      prisma.employeeExit.findUnique.mockResolvedValue(
        exitRow({ status: 'NOTICE_PERIOD', approvedLastDay: day(3) }),
      );

      await service.autoRevokeAccess('x1', afterWork);

      expect(tx.user.update).not.toHaveBeenCalled();
    });
  });

  it('never lets someone revoke their own access', async () => {
    prisma.employeeExit.findUnique.mockResolvedValue(
      exitRow({ status: 'NOTICE_PERIOD' }),
    );

    await expect(
      service.revokeAccess('x1', true, 'u-emp'),
    ).rejects.toBeInstanceOf(ForbiddenException);
  });

  it('withdrawing during notice clears the exit date and cancels the checklist', async () => {
    prisma.employeeExit.findUnique
      .mockResolvedValueOnce(exitRow({ status: 'NOTICE_PERIOD' }))
      .mockResolvedValue(exitRow({ status: 'WITHDRAWN' }));
    tx.employeeExit.updateMany.mockResolvedValue({ count: 1 });

    await service.withdraw('x1', 'u-emp');

    expect(tx.employee.update).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ exitDate: null }),
      }),
    );
    expect(checklists.cancel).toHaveBeenCalledWith('e1', 'OFFBOARDING');
  });

  it('404s for an unknown exit', async () => {
    prisma.employeeExit.findUnique.mockResolvedValue(null);

    await expect(service.get('nope', 'u1')).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });
});
