import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { ExitsService } from './exits.service';

const DAY_MS = 24 * 60 * 60 * 1000;
const day = (offset: number) => {
  const d = new Date();
  return new Date(
    Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) +
      offset * DAY_MS,
  );
};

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

describe('ExitsService lifecycle', () => {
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
      findMany: jest.fn(),
      create: jest.fn(),
      updateMany: jest.fn(),
    },
    $transaction: jest.fn(),
  };
  const rbac = { getUserPermissionKeys: jest.fn() };
  const audit = { log: jest.fn() };
  const checklists = { ensure: jest.fn(), cancel: jest.fn(), get: jest.fn() };
  const notifications = {
    exitSubmitted: jest.fn(),
    exitManagerApproved: jest.fn(),
    exitDecided: jest.fn(),
  };
  let service: ExitsService;

  const asEmployee = () =>
    rbac.getUserPermissionKeys.mockResolvedValue(new Set(['exit:submit']));
  const asHr = () =>
    rbac.getUserPermissionKeys.mockResolvedValue(
      new Set(['exit:submit', 'exit:manage']),
    );

  beforeEach(() => {
    jest.resetAllMocks();
    audit.log.mockResolvedValue(undefined);
    prisma.$transaction.mockImplementation((fn: any) => fn(tx));
    checklists.get.mockResolvedValue(null);
    delete process.env.NOTICE_PERIOD_DAYS;
    service = new ExitsService(
      prisma as any,
      rbac as any,
      audit as any,
      checklists as any,
      notifications as any,
    );
  });

  describe('submitting a resignation', () => {
    const stubSelf = (status = 'ACTIVE') => {
      prisma.employee.findUnique
        .mockResolvedValueOnce({ id: 'e1' })
        .mockResolvedValueOnce({ id: 'e1', employmentStatus: status });
      prisma.employeeExit.findFirst.mockResolvedValue(null);
      prisma.employeeExit.create.mockImplementation(({ data }: any) =>
        Promise.resolve(exitRow(data)),
      );
    };

    it('OFF-SUB-01 defaults the last day to today plus the 30-day notice', async () => {
      asEmployee();
      stubSelf();

      await service.submit({ reason: 'Moving on' }, 'u-emp');

      const data = prisma.employeeExit.create.mock.calls[0][0].data;
      expect(data.noticeDays).toBe(30);
      expect(data.requestedLastDay).toEqual(day(30));
      expect(data.type).toBe('RESIGNATION');
      expect(data.submittedBy).toBe('u-emp');
    });

    it('OFF-SUB-02 honours the company notice period from the environment', async () => {
      process.env.NOTICE_PERIOD_DAYS = '60';
      asEmployee();
      stubSelf();

      await service.submit({ reason: 'Moving on' }, 'u-emp');

      const data = prisma.employeeExit.create.mock.calls[0][0].data;
      expect(data.noticeDays).toBe(60);
      expect(data.requestedLastDay).toEqual(day(60));
    });

    it('OFF-SUB-03 takes a requested last day when it is in the future', async () => {
      asEmployee();
      stubSelf();

      await service.submit(
        { reason: 'Moving on', requestedLastDay: day(10).toISOString() },
        'u-emp',
      );

      expect(
        prisma.employeeExit.create.mock.calls[0][0].data.requestedLastDay,
      ).toEqual(day(10));
    });

    it('OFF-SUB-04 accepts today as the last day', async () => {
      asEmployee();
      stubSelf();
      await expect(
        service.submit(
          { reason: 'Moving on', requestedLastDay: day(0).toISOString() },
          'u-emp',
        ),
      ).resolves.toBeDefined();
    });

    it('OFF-SUB-05 rejects a last day in the past', async () => {
      asEmployee();
      stubSelf();
      await expect(
        service.submit(
          { reason: 'Moving on', requestedLastDay: day(-1).toISOString() },
          'u-emp',
        ),
      ).rejects.toBeInstanceOf(BadRequestException);
      expect(prisma.employeeExit.create).not.toHaveBeenCalled();
    });

    it.each(['TERMINATED', 'RESIGNED', 'INACTIVE'])(
      'OFF-SUB-06 rejects someone whose status is %s',
      async (status) => {
        asEmployee();
        stubSelf(status);
        await expect(
          service.submit({ reason: 'Moving on' }, 'u-emp'),
        ).rejects.toBeInstanceOf(BadRequestException);
      },
    );

    it('OFF-SUB-07 an employee on leave can still resign', async () => {
      asEmployee();
      stubSelf('ON_LEAVE');
      await expect(
        service.submit({ reason: 'Moving on' }, 'u-emp'),
      ).resolves.toBeDefined();
    });

    it('OFF-SUB-08 a login with no employee profile cannot resign', async () => {
      asEmployee();
      prisma.employee.findUnique.mockResolvedValue(null);
      await expect(
        service.submit({ reason: 'Moving on' }, 'u-admin'),
      ).rejects.toBeInstanceOf(BadRequestException);
    });

    it('OFF-SUB-09 an employee cannot choose a termination type for themselves', async () => {
      asEmployee();
      await expect(
        service.submit({ reason: 'Moving on', type: 'TERMINATION' }, 'u-emp'),
      ).rejects.toBeInstanceOf(ForbiddenException);
    });

    it('OFF-SUB-10 HR can record a termination for someone else', async () => {
      asHr();
      prisma.employee.findUnique.mockResolvedValue({
        id: 'e2',
        employmentStatus: 'ACTIVE',
      });
      prisma.employeeExit.findFirst.mockResolvedValue(null);
      prisma.employeeExit.create.mockImplementation(({ data }: any) =>
        Promise.resolve(exitRow(data)),
      );

      await service.submit(
        { reason: 'Policy breach', employeeId: 'e2', type: 'TERMINATION' },
        'u-hr',
      );

      const data = prisma.employeeExit.create.mock.calls[0][0].data;
      expect(data).toMatchObject({
        employeeId: 'e2',
        type: 'TERMINATION',
        submittedBy: 'u-hr',
      });
    });

    it('OFF-SUB-11 HR recording for an unknown employee gets a 404', async () => {
      asHr();
      prisma.employee.findUnique.mockResolvedValue(null);
      await expect(
        service.submit({ reason: 'x y z', employeeId: 'ghost' }, 'u-hr'),
      ).rejects.toBeInstanceOf(NotFoundException);
    });

    it('OFF-SUB-12 audits the submission and notifies the approvers', async () => {
      asEmployee();
      stubSelf();

      await service.submit({ reason: 'Moving on' }, 'u-emp');

      expect(audit.log).toHaveBeenCalledWith(
        expect.objectContaining({ action: 'EXIT_SUBMITTED', actorId: 'u-emp' }),
      );
      expect(notifications.exitSubmitted).toHaveBeenCalledWith('x1');
    });
  });

  describe('manager sign-off and HR approval', () => {
    it('OFF-APP-01 the reporting manager signs off a submitted resignation', async () => {
      prisma.employeeExit.findUnique.mockResolvedValue(exitRow());
      prisma.employee.findUnique.mockResolvedValue({ id: 'e-mgr' });
      prisma.employeeExit.updateMany.mockResolvedValue({ count: 1 });

      await service.managerApprove('x1', 'u-mgr');

      expect(prisma.employeeExit.updateMany).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            status: 'MANAGER_APPROVED',
            managerApprovedBy: 'u-mgr',
          }),
        }),
      );
      expect(notifications.exitManagerApproved).toHaveBeenCalledWith('x1');
    });

    it('OFF-APP-02 manager sign-off twice is a conflict', async () => {
      prisma.employeeExit.findUnique.mockResolvedValue(
        exitRow({ status: 'MANAGER_APPROVED' }),
      );
      prisma.employee.findUnique.mockResolvedValue({ id: 'e-mgr' });
      prisma.employeeExit.updateMany.mockResolvedValue({ count: 0 });
      await expect(
        service.managerApprove('x1', 'u-mgr'),
      ).rejects.toBeInstanceOf(ConflictException);
    });

    it('OFF-APP-03 a manager without an employee profile cannot sign off', async () => {
      prisma.employeeExit.findUnique.mockResolvedValue(exitRow());
      prisma.employee.findUnique.mockResolvedValue(null);
      await expect(service.managerApprove('x1', 'u-x')).rejects.toBeInstanceOf(
        BadRequestException,
      );
    });

    it('OFF-APP-04 HR can approve straight from SUBMITTED when the manager is away', async () => {
      prisma.employeeExit.findUnique
        .mockResolvedValueOnce(exitRow())
        .mockResolvedValue(exitRow({ status: 'NOTICE_PERIOD' }));
      tx.employeeExit.updateMany.mockResolvedValue({ count: 1 });

      await service.approve('x1', {}, 'u-hr');

      // No date given, so the requested day becomes the approved one.
      expect(tx.employee.update).toHaveBeenCalledWith({
        where: { id: 'e1' },
        data: { exitDate: day(30), updatedBy: 'u-hr' },
      });
      expect(audit.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'EXIT_APPROVED',
          metadata: expect.objectContaining({ managerApproved: false }),
        }),
      );
    });

    it('OFF-APP-05 HR can shorten the notice and move the last day', async () => {
      prisma.employeeExit.findUnique
        .mockResolvedValueOnce(exitRow({ status: 'MANAGER_APPROVED' }))
        .mockResolvedValue(exitRow({ status: 'NOTICE_PERIOD' }));
      tx.employeeExit.updateMany.mockResolvedValue({ count: 1 });

      await service.approve(
        'x1',
        { lastWorkingDay: day(7).toISOString(), noticeDays: 7 },
        'u-hr',
      );

      expect(tx.employeeExit.updateMany).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            approvedLastDay: day(7),
            noticeDays: 7,
            status: 'NOTICE_PERIOD',
          }),
        }),
      );
      expect(checklists.ensure).toHaveBeenCalledWith(
        'e1',
        'OFFBOARDING',
        day(7),
      );
    });

    it.each(['NOTICE_PERIOD', 'CLEARED', 'CLOSED', 'REJECTED', 'WITHDRAWN'])(
      'OFF-APP-06 cannot approve an exit that is %s',
      async (status) => {
        prisma.employeeExit.findUnique.mockResolvedValue(exitRow({ status }));
        await expect(service.approve('x1', {}, 'u-hr')).rejects.toBeInstanceOf(
          ConflictException,
        );
        expect(checklists.ensure).not.toHaveBeenCalled();
      },
    );

    it('OFF-APP-07 cannot approve a last day in the past', async () => {
      prisma.employeeExit.findUnique.mockResolvedValue(exitRow());
      await expect(
        service.approve(
          'x1',
          { lastWorkingDay: day(-2).toISOString() },
          'u-hr',
        ),
      ).rejects.toBeInstanceOf(BadRequestException);
      expect(checklists.ensure).not.toHaveBeenCalled();
    });

    it('OFF-APP-08 two HR users approving at once: the second gets a conflict', async () => {
      prisma.employeeExit.findUnique.mockResolvedValue(exitRow());
      tx.employeeExit.updateMany.mockResolvedValue({ count: 0 });
      await expect(service.approve('x1', {}, 'u-hr')).rejects.toBeInstanceOf(
        ConflictException,
      );
      expect(tx.employee.update).not.toHaveBeenCalled();
    });

    it('OFF-APP-09 approval before the checklist exists still creates it first', async () => {
      prisma.employeeExit.findUnique
        .mockResolvedValueOnce(exitRow())
        .mockResolvedValue(exitRow({ status: 'NOTICE_PERIOD' }));
      tx.employeeExit.updateMany.mockResolvedValue({ count: 1 });
      const order: string[] = [];
      checklists.ensure.mockImplementation(() => {
        order.push('checklist');
        return Promise.resolve();
      });
      prisma.$transaction.mockImplementation((fn: any) => {
        order.push('transaction');
        return Promise.resolve(fn(tx));
      });

      await service.approve('x1', {}, 'u-hr');

      expect(order).toEqual(['checklist', 'transaction']);
    });

    it('OFF-APP-10 approving tells the employee', async () => {
      prisma.employeeExit.findUnique
        .mockResolvedValueOnce(exitRow())
        .mockResolvedValue(exitRow({ status: 'NOTICE_PERIOD' }));
      tx.employeeExit.updateMany.mockResolvedValue({ count: 1 });
      await service.approve('x1', {}, 'u-hr');
      expect(notifications.exitDecided).toHaveBeenCalledWith('x1', 'approved');
    });
  });

  describe('rejecting', () => {
    it('OFF-REJ-01 the reporting manager can reject with a note', async () => {
      asEmployee();
      prisma.employeeExit.findUnique.mockResolvedValue(exitRow());
      prisma.employee.findUnique.mockResolvedValue({ id: 'e-mgr' });
      prisma.employeeExit.updateMany.mockResolvedValue({ count: 1 });

      await service.reject('x1', 'Needed on the launch', 'u-mgr');

      expect(prisma.employeeExit.updateMany).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            status: 'REJECTED',
            decisionNote: 'Needed on the launch',
          }),
        }),
      );
      expect(notifications.exitDecided).toHaveBeenCalledWith('x1', 'rejected');
    });

    it('OFF-REJ-02 HR can reject', async () => {
      asHr();
      prisma.employeeExit.findUnique.mockResolvedValue(exitRow());
      prisma.employee.findUnique.mockResolvedValue({ id: 'e-hr' });
      prisma.employeeExit.updateMany.mockResolvedValue({ count: 1 });
      await expect(
        service.reject('x1', 'Not now', 'u-hr'),
      ).resolves.toBeDefined();
    });

    it('OFF-REJ-03 a colleague who is neither manager nor HR cannot reject', async () => {
      asEmployee();
      prisma.employeeExit.findUnique.mockResolvedValue(exitRow());
      prisma.employee.findUnique.mockResolvedValue({ id: 'e-other' });
      await expect(
        service.reject('x1', 'Nope', 'u-other'),
      ).rejects.toBeInstanceOf(ForbiddenException);
      expect(prisma.employeeExit.updateMany).not.toHaveBeenCalled();
    });

    it('OFF-REJ-04 an exit already in its notice period cannot be rejected', async () => {
      asHr();
      prisma.employeeExit.findUnique.mockResolvedValue(
        exitRow({ status: 'NOTICE_PERIOD' }),
      );
      prisma.employee.findUnique.mockResolvedValue({ id: 'e-hr' });
      prisma.employeeExit.updateMany.mockResolvedValue({ count: 0 });
      await expect(
        service.reject('x1', 'Too late', 'u-hr'),
      ).rejects.toBeInstanceOf(ConflictException);
    });
  });

  describe('withdrawing', () => {
    it('OFF-WD-01 someone else cannot withdraw your resignation', async () => {
      asEmployee();
      prisma.employeeExit.findUnique.mockResolvedValue(exitRow());
      await expect(service.withdraw('x1', 'u-other')).rejects.toBeInstanceOf(
        ForbiddenException,
      );
    });

    it('OFF-WD-02 withdrawing before approval leaves the exit date alone', async () => {
      asEmployee();
      prisma.employeeExit.findUnique.mockResolvedValue(exitRow());
      tx.employeeExit.updateMany.mockResolvedValue({ count: 1 });

      await service.withdraw('x1', 'u-emp');

      expect(tx.employee.update).not.toHaveBeenCalled();
      expect(checklists.cancel).toHaveBeenCalledWith('e1', 'OFFBOARDING');
      expect(notifications.exitDecided).toHaveBeenCalledWith('x1', 'withdrawn');
    });

    it("OFF-WD-03 HR can withdraw on the employee's behalf", async () => {
      asHr();
      prisma.employeeExit.findUnique.mockResolvedValue(
        exitRow({ status: 'NOTICE_PERIOD' }),
      );
      tx.employeeExit.updateMany.mockResolvedValue({ count: 1 });
      await expect(service.withdraw('x1', 'u-hr')).resolves.toBeDefined();
      expect(tx.employee.update).toHaveBeenCalledWith({
        where: { id: 'e1' },
        data: { exitDate: null, updatedBy: 'u-hr' },
      });
    });

    it('OFF-WD-04 once access is revoked the exit can no longer be withdrawn', async () => {
      asEmployee();
      prisma.employeeExit.findUnique.mockResolvedValue(
        exitRow({ status: 'CLEARED' }),
      );
      tx.employeeExit.updateMany.mockResolvedValue({ count: 0 });
      await expect(service.withdraw('x1', 'u-emp')).rejects.toBeInstanceOf(
        ConflictException,
      );
      expect(checklists.cancel).not.toHaveBeenCalled();
    });
  });

  describe('revoking access', () => {
    const readyChecklist = { status: 'IN_PROGRESS', items: [] };

    it('OFF-REV-01 only an approved exit in notice can be revoked', async () => {
      prisma.employeeExit.findUnique.mockResolvedValue(exitRow());
      await expect(
        service.revokeAccess('x1', true, 'u-hr'),
      ).rejects.toBeInstanceOf(ConflictException);
    });

    it('OFF-REV-02 before the last day it needs an explicit early confirmation', async () => {
      prisma.employeeExit.findUnique.mockResolvedValue(
        exitRow({ status: 'NOTICE_PERIOD', approvedLastDay: day(5) }),
      );
      await expect(
        service.revokeAccess('x1', false, 'u-hr'),
      ).rejects.toBeInstanceOf(BadRequestException);
      expect(prisma.$transaction).not.toHaveBeenCalled();
    });

    it('OFF-REV-03 with early confirmed it goes ahead and is audited as early', async () => {
      prisma.employeeExit.findUnique
        .mockResolvedValueOnce(
          exitRow({ status: 'NOTICE_PERIOD', approvedLastDay: day(5) }),
        )
        .mockResolvedValue(exitRow({ status: 'CLEARED' }));
      checklists.get.mockResolvedValue(readyChecklist);
      tx.employeeExit.updateMany.mockResolvedValue({ count: 1 });

      await service.revokeAccess('x1', true, 'u-hr');

      expect(audit.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'EXIT_ACCESS_REVOKED',
          metadata: expect.objectContaining({ early: true }),
        }),
      );
    });

    it('OFF-REV-04 disables the login, ends sessions and removes team and project memberships', async () => {
      prisma.employeeExit.findUnique
        .mockResolvedValueOnce(
          exitRow({ status: 'NOTICE_PERIOD', approvedLastDay: day(0) }),
        )
        .mockResolvedValue(exitRow({ status: 'CLEARED' }));
      checklists.get.mockResolvedValue(readyChecklist);
      tx.employeeExit.updateMany.mockResolvedValue({ count: 1 });

      await service.revokeAccess('x1', false, 'u-hr');

      expect(tx.user.update).toHaveBeenCalledWith({
        where: { id: 'u-emp' },
        data: { isActive: false },
      });
      expect(tx.employee.update).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ employmentStatus: 'TERMINATED' }),
        }),
      );
      expect(tx.authSession.updateMany).toHaveBeenCalledWith({
        where: { userId: 'u-emp', revokedAt: null },
        data: { revokedAt: expect.any(Date) },
      });
      expect(tx.projectMember.updateMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { employeeId: 'e1', isActive: true },
        }),
      );
      expect(tx.teamMember.updateMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { employeeId: 'e1', isActive: true },
        }),
      );
    });

    it('OFF-REV-05 revoking twice at once: the second is a conflict and changes nothing', async () => {
      prisma.employeeExit.findUnique.mockResolvedValue(
        exitRow({ status: 'NOTICE_PERIOD', approvedLastDay: day(0) }),
      );
      checklists.get.mockResolvedValue(readyChecklist);
      tx.employeeExit.updateMany.mockResolvedValue({ count: 0 });

      await expect(
        service.revokeAccess('x1', false, 'u-hr'),
      ).rejects.toBeInstanceOf(ConflictException);
      expect(tx.user.update).not.toHaveBeenCalled();
    });

    it('OFF-REV-06 an optional open step does not block revoking', async () => {
      prisma.employeeExit.findUnique
        .mockResolvedValueOnce(
          exitRow({ status: 'NOTICE_PERIOD', approvedLastDay: day(0) }),
        )
        .mockResolvedValue(exitRow({ status: 'CLEARED' }));
      checklists.get.mockResolvedValue({
        status: 'IN_PROGRESS',
        items: [
          {
            title: 'Exit interview held',
            isRequired: false,
            status: 'PENDING',
            autoCheckKey: null,
          },
        ],
      });
      tx.employeeExit.updateMany.mockResolvedValue({ count: 1 });
      await expect(
        service.revokeAccess('x1', false, 'u-hr'),
      ).resolves.toBeDefined();
    });

    it('OFF-REV-07 a skipped required step counts as handled', async () => {
      prisma.employeeExit.findUnique
        .mockResolvedValueOnce(
          exitRow({ status: 'NOTICE_PERIOD', approvedLastDay: day(0) }),
        )
        .mockResolvedValue(exitRow({ status: 'CLEARED' }));
      checklists.get.mockResolvedValue({
        status: 'IN_PROGRESS',
        items: [
          {
            title: 'Loans cleared',
            isRequired: true,
            status: 'SKIPPED',
            autoCheckKey: null,
          },
        ],
      });
      tx.employeeExit.updateMany.mockResolvedValue({ count: 1 });
      await expect(
        service.revokeAccess('x1', false, 'u-hr'),
      ).resolves.toBeDefined();
    });

    it('OFF-REV-08 the blocking message names every open required step', async () => {
      prisma.employeeExit.findUnique.mockResolvedValue(
        exitRow({ status: 'NOTICE_PERIOD', approvedLastDay: day(0) }),
      );
      checklists.get.mockResolvedValue({
        status: 'IN_PROGRESS',
        items: [
          {
            title: 'Handover',
            isRequired: true,
            status: 'PENDING',
            autoCheckKey: null,
          },
          {
            title: 'Assets returned',
            isRequired: true,
            status: 'PENDING',
            autoCheckKey: 'ASSETS_RETURNED',
          },
        ],
      });
      await expect(service.revokeAccess('x1', false, 'u-hr')).rejects.toThrow(
        'Handover; Assets returned',
      );
    });
  });

  describe('closing', () => {
    it('OFF-CLO-01 cannot close before access is revoked', async () => {
      prisma.employeeExit.findUnique.mockResolvedValue(
        exitRow({ status: 'NOTICE_PERIOD' }),
      );
      await expect(service.close('x1', 'u-hr')).rejects.toBeInstanceOf(
        ConflictException,
      );
    });

    it('OFF-CLO-02 cannot close while the checklist is incomplete', async () => {
      prisma.employeeExit.findUnique.mockResolvedValue(
        exitRow({ status: 'CLEARED' }),
      );
      checklists.get.mockResolvedValue({ status: 'IN_PROGRESS', items: [] });
      await expect(service.close('x1', 'u-hr')).rejects.toBeInstanceOf(
        ConflictException,
      );
      expect(prisma.employeeExit.updateMany).not.toHaveBeenCalled();
    });

    it('OFF-CLO-03 closes a cleared exit whose checklist is complete', async () => {
      prisma.employeeExit.findUnique
        .mockResolvedValueOnce(exitRow({ status: 'CLEARED' }))
        .mockResolvedValue(exitRow({ status: 'CLOSED' }));
      checklists.get.mockResolvedValue({ status: 'COMPLETED', items: [] });
      prisma.employeeExit.updateMany.mockResolvedValue({ count: 1 });

      await service.close('x1', 'u-hr');

      expect(prisma.employeeExit.updateMany).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ status: 'CLOSED', closedBy: 'u-hr' }),
        }),
      );
      expect(audit.log).toHaveBeenCalledWith(
        expect.objectContaining({ action: 'EXIT_CLOSED' }),
      );
    });

    it('OFF-CLO-04 closing twice is a conflict', async () => {
      prisma.employeeExit.findUnique.mockResolvedValue(
        exitRow({ status: 'CLOSED' }),
      );
      await expect(service.close('x1', 'u-hr')).rejects.toBeInstanceOf(
        ConflictException,
      );
    });
  });

  describe('who can see an exit', () => {
    it('OFF-VIEW-01 the employee sees their own exit', async () => {
      prisma.employeeExit.findUnique.mockResolvedValue(exitRow());
      await expect(service.get('x1', 'u-emp')).resolves.toBeDefined();
    });

    it('OFF-VIEW-02 HR sees any exit', async () => {
      asHr();
      prisma.employeeExit.findUnique.mockResolvedValue(exitRow());
      await expect(service.get('x1', 'u-hr')).resolves.toBeDefined();
    });

    it("OFF-VIEW-03 the reporting manager sees their report's exit", async () => {
      asEmployee();
      prisma.employeeExit.findUnique.mockResolvedValue(exitRow());
      prisma.employee.findUnique.mockResolvedValue({ id: 'e-mgr' });
      await expect(service.get('x1', 'u-mgr')).resolves.toBeDefined();
    });

    it("OFF-VIEW-04 a colleague cannot see someone else's exit", async () => {
      asEmployee();
      prisma.employeeExit.findUnique.mockResolvedValue(exitRow());
      prisma.employee.findUnique.mockResolvedValue({ id: 'e-other' });
      await expect(service.get('x1', 'u-other')).rejects.toBeInstanceOf(
        ForbiddenException,
      );
    });

    it('OFF-VIEW-05 the checklist is hidden until the exit is approved', async () => {
      prisma.employeeExit.findUnique.mockResolvedValue(exitRow());
      const result = await service.get('x1', 'u-emp');
      expect(result.checklist).toBeNull();
      expect(checklists.get).not.toHaveBeenCalled();
    });

    it('OFF-VIEW-06 a cancelled checklist is not shown', async () => {
      prisma.employeeExit.findUnique.mockResolvedValue(
        exitRow({ status: 'NOTICE_PERIOD' }),
      );
      checklists.get.mockResolvedValue({ status: 'CANCELLED', items: [] });
      const result = await service.get('x1', 'u-emp');
      expect(result.checklist).toBeNull();
    });

    it('OFF-VIEW-07 mine() is null when you have never resigned', async () => {
      prisma.employee.findUnique.mockResolvedValue({ id: 'e1' });
      prisma.employeeExit.findFirst.mockResolvedValue(null);
      await expect(service.mine('u-emp')).resolves.toBeNull();
    });

    it('OFF-VIEW-08 team() is empty for someone with no employee profile', async () => {
      prisma.employee.findUnique.mockResolvedValue(null);
      await expect(service.team('u-admin')).resolves.toEqual([]);
    });

    it('OFF-VIEW-09 team() lists exits of direct reports only', async () => {
      prisma.employee.findUnique.mockResolvedValue({ id: 'e-mgr' });
      prisma.employeeExit.findMany.mockResolvedValue([exitRow()]);
      await service.team('u-mgr');
      expect(prisma.employeeExit.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { employee: { reportingManagerId: 'e-mgr' } },
        }),
      );
    });
  });
});

describe('ExitsService.autoRevokeAccess timing', () => {
  const tx = {
    employeeExit: { updateMany: jest.fn() },
    employee: { update: jest.fn() },
    user: { update: jest.fn() },
    authSession: { updateMany: jest.fn() },
    projectMember: { updateMany: jest.fn() },
    teamMember: { updateMany: jest.fn() },
  };
  const prisma = {
    employeeExit: { findUnique: jest.fn() },
    $transaction: jest.fn(),
  };
  const checklists = { get: jest.fn() };
  let service: ExitsService;

  const lastDay = new Date('2026-11-30T00:00:00Z');
  const at = (iso: string) => new Date(iso);

  beforeEach(() => {
    jest.resetAllMocks();
    delete process.env.EXIT_REVOKE_AFTER_UTC_HOUR;
    prisma.$transaction.mockImplementation((fn: any) => fn(tx));
    prisma.employeeExit.findUnique.mockResolvedValue(
      exitRow({ status: 'NOTICE_PERIOD', approvedLastDay: lastDay }),
    );
    checklists.get.mockResolvedValue(null);
    tx.employeeExit.updateMany.mockResolvedValue({ count: 1 });
    service = new ExitsService(
      prisma as any,
      { getUserPermissionKeys: jest.fn() } as any,
      { log: jest.fn() } as any,
      checklists as any,
      { exitDecided: jest.fn() } as any,
    );
  });

  it('OFF-AUTO-01 does not cut access in the early hours of the last working day', async () => {
    // 05:30 IST on the last day: the employee has not even started work.
    await service.autoRevokeAccess('x1', at('2026-11-30T00:00:00Z'));
    await service.autoRevokeAccess('x1', at('2026-11-30T06:00:00Z'));
    expect(tx.user.update).not.toHaveBeenCalled();
  });

  it('OFF-AUTO-02 revokes on the last day once the working day is over (13:00 UTC = 18:30 IST)', async () => {
    await service.autoRevokeAccess('x1', at('2026-11-30T13:00:00Z'));
    expect(tx.user.update).toHaveBeenCalledTimes(1);
  });

  it('OFF-AUTO-03 revokes at any time on a day after the last working day', async () => {
    await service.autoRevokeAccess('x1', at('2026-12-01T00:05:00Z'));
    expect(tx.user.update).toHaveBeenCalledTimes(1);
  });

  it('OFF-AUTO-04 the cut-off hour can be changed by the company', async () => {
    process.env.EXIT_REVOKE_AFTER_UTC_HOUR = '17';
    await service.autoRevokeAccess('x1', at('2026-11-30T13:00:00Z'));
    expect(tx.user.update).not.toHaveBeenCalled();
    await service.autoRevokeAccess('x1', at('2026-11-30T17:00:00Z'));
    expect(tx.user.update).toHaveBeenCalledTimes(1);
  });
});
