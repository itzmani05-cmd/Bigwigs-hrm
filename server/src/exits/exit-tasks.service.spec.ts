import { ForbiddenException } from '@nestjs/common';
import { ExitTasksService } from './exit-tasks.service';

const item = (over: Record<string, unknown> = {}) => ({
  id: 'i1',
  title: 'Step',
  description: null,
  assigneeRole: 'MANAGER',
  dueDate: null,
  overdue: false,
  isRequired: true,
  status: 'PENDING',
  kind: 'MANUAL',
  autoCheckKey: null,
  ...over,
});

const exitRow = (over: Record<string, unknown> = {}) => ({
  id: 'x1',
  status: 'NOTICE_PERIOD',
  approvedLastDay: new Date('2026-11-30T00:00:00Z'),
  employeeId: 'e1',
  employee: {
    firstName: 'Arun',
    lastName: null,
    displayName: null,
    reportingManager: { userId: 'u-mgr' },
  },
  ...over,
});

describe('ExitTasksService', () => {
  const prisma = { employeeExit: { findMany: jest.fn() } };
  const checklists = { get: jest.fn(), updateItem: jest.fn() };
  const notifications = { usersWithPermission: jest.fn() };
  const rbac = { getUserPermissionKeys: jest.fn() };
  const audit = { log: jest.fn() };
  let service: ExitTasksService;

  const keys = (...k: string[]) =>
    rbac.getUserPermissionKeys.mockResolvedValue(new Set(k));
  const stub = (items: unknown[], exits = [exitRow()]) => {
    prisma.employeeExit.findMany.mockResolvedValue(exits);
    checklists.get.mockResolvedValue({ status: 'IN_PROGRESS', items });
  };

  beforeEach(() => {
    jest.resetAllMocks();
    service = new ExitTasksService(
      prisma as any,
      checklists as any,
      notifications as any,
      rbac as any,
      audit as any,
    );
  });

  describe('openTasks', () => {
    it('OFF-TSK-01 lists unfinished steps with the exit and person they belong to', async () => {
      stub([item({ title: 'Handover', dueDate: new Date('2026-11-23') })]);

      const [task] = await service.openTasks();

      expect(task).toMatchObject({
        itemId: 'i1',
        title: 'Handover',
        role: 'MANAGER',
        exit: {
          id: 'x1',
          employeeName: 'Arun',
          managerUserId: 'u-mgr',
        },
      });
    });

    it('OFF-TSK-02 leaves out finished and skipped steps', async () => {
      stub([
        item({ id: 'a', status: 'DONE' }),
        item({ id: 'b', status: 'SKIPPED' }),
        item({ id: 'c', status: 'PENDING' }),
        item({ id: 'd', status: 'BLOCKED' }),
      ]);
      const tasks = await service.openTasks();
      expect(tasks.map((t) => t.itemId)).toEqual(['c', 'd']);
    });

    it('OFF-TSK-03 leaves out steps owned by the employee or by no known role', async () => {
      stub([
        item({ id: 'a', assigneeRole: 'EMPLOYEE' }),
        item({ id: 'b', assigneeRole: null }),
        item({ id: 'c', assigneeRole: 'LEGAL' }),
        item({ id: 'd', assigneeRole: 'FINANCE' }),
      ]);
      const tasks = await service.openTasks();
      expect(tasks.map((t) => t.itemId)).toEqual(['d']);
    });

    it('OFF-TSK-04 skips an exit with no checklist or a cancelled one', async () => {
      prisma.employeeExit.findMany.mockResolvedValue([
        exitRow({ id: 'x1' }),
        exitRow({ id: 'x2' }),
      ]);
      checklists.get
        .mockResolvedValueOnce(null)
        .mockResolvedValueOnce({ status: 'CANCELLED', items: [item()] });
      await expect(service.openTasks()).resolves.toEqual([]);
    });

    it('OFF-TSK-05 only looks at exits in the notice period or just cleared', async () => {
      stub([]);
      await service.openTasks();
      expect(prisma.employeeExit.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { status: { in: ['NOTICE_PERIOD', 'CLEARED'] } },
        }),
      );
    });

    it('OFF-TSK-06 uses the display name when there is one', async () => {
      stub(
        [item()],
        [
          exitRow({
            employee: {
              firstName: 'Arun',
              lastName: 'Kumar',
              displayName: 'Arun K',
              reportingManager: null,
            },
          }),
        ],
      );
      const [task] = await service.openTasks();
      expect(task.exit.employeeName).toBe('Arun K');
      expect(task.exit.managerUserId).toBeNull();
    });
  });

  describe('recipients', () => {
    const task = (role: any, managerUserId: string | null = 'u-mgr') =>
      ({ role, exit: { managerUserId } }) as any;

    it('OFF-TSK-07 a manager step goes to the reporting manager', async () => {
      await expect(service.recipients(task('MANAGER'))).resolves.toEqual([
        'u-mgr',
      ]);
      expect(notifications.usersWithPermission).not.toHaveBeenCalled();
    });

    it('OFF-TSK-08 a manager step with no manager falls back to HR', async () => {
      notifications.usersWithPermission.mockResolvedValue(['u-hr']);
      await expect(service.recipients(task('MANAGER', null))).resolves.toEqual([
        'u-hr',
      ]);
      expect(notifications.usersWithPermission).toHaveBeenCalledWith(
        'exit:manage',
      );
    });

    it.each([
      ['IT', 'assets:assign'],
      ['FINANCE', 'payroll:process'],
      ['HR', 'exit:manage'],
    ])(
      'OFF-TSK-09 %s steps go to people holding %s',
      async (role, permission) => {
        notifications.usersWithPermission.mockResolvedValue(['u-1']);
        await expect(service.recipients(task(role))).resolves.toEqual(['u-1']);
        expect(notifications.usersWithPermission).toHaveBeenCalledWith(
          permission,
        );
      },
    );
  });

  describe('forUser (the dashboard)', () => {
    const all = [
      item({ id: 'm', assigneeRole: 'MANAGER', overdue: true }),
      item({ id: 'it', assigneeRole: 'IT' }),
      item({ id: 'fin', assigneeRole: 'FINANCE' }),
      item({ id: 'hr', assigneeRole: 'HR' }),
    ];

    it('OFF-DASH-01 the reporting manager sees only the manager steps of their report', async () => {
      stub(all);
      keys('exit:submit');

      const result = await service.forUser('u-mgr');

      expect(result.roles).toEqual(['MANAGER']);
      expect(result.tasks.MANAGER.map((t) => t.itemId)).toEqual(['m']);
      expect(result.total).toBe(1);
      expect(result.overdue).toBe(1);
    });

    it('OFF-DASH-02 a different manager sees nothing', async () => {
      stub(all);
      keys('exit:submit');
      const result = await service.forUser('u-other-mgr');
      expect(result).toMatchObject({ roles: [], total: 0, overdue: 0 });
    });

    it('OFF-DASH-03 IT sees device and access steps only', async () => {
      stub(all);
      keys('exit:submit', 'assets:assign');
      const result = await service.forUser('u-it');
      expect(result.roles).toEqual(['IT']);
      expect(result.tasks.IT.map((t) => t.itemId)).toEqual(['it']);
    });

    it('OFF-DASH-04 Finance sees settlement and dues only', async () => {
      stub(all);
      keys('exit:submit', 'payroll:process');
      const result = await service.forUser('u-fin');
      expect(result.roles).toEqual(['FINANCE']);
    });

    it('OFF-DASH-05 HR sees documents and closure steps', async () => {
      stub(all);
      keys('exit:submit', 'exit:manage');
      const result = await service.forUser('u-hr');
      expect(result.roles).toEqual(['HR']);
      expect(result.tasks.HR.map((t) => t.itemId)).toEqual(['hr']);
    });

    it('OFF-DASH-06 HR also picks up manager steps when the employee has no manager', async () => {
      stub(all, [
        exitRow({
          employee: {
            firstName: 'Arun',
            lastName: null,
            displayName: null,
            reportingManager: null,
          },
        }),
      ]);
      keys('exit:submit', 'exit:manage');
      const result = await service.forUser('u-hr');
      expect(result.roles).toEqual(['MANAGER', 'HR']);
    });

    it('OFF-DASH-07 someone holding several hats sees each group', async () => {
      stub(all);
      keys('exit:submit', 'assets:assign', 'payroll:process', 'exit:manage');
      const result = await service.forUser('u-all');
      expect(result.roles).toEqual(['IT', 'FINANCE', 'HR']);
      expect(result.total).toBe(3);
    });

    it('OFF-DASH-08 an ordinary employee with no role sees nothing', async () => {
      stub(all);
      keys('exit:submit');
      const result = await service.forUser('u-emp');
      expect(result.total).toBe(0);
    });

    it('OFF-DASH-09 a manager with two leavers sees steps from both', async () => {
      prisma.employeeExit.findMany.mockResolvedValue([
        exitRow({ id: 'x1', employeeId: 'e1' }),
        exitRow({ id: 'x2', employeeId: 'e2' }),
      ]);
      checklists.get.mockResolvedValue({
        status: 'IN_PROGRESS',
        items: [item({ id: 'm', assigneeRole: 'MANAGER' })],
      });
      keys('exit:submit');
      const result = await service.forUser('u-mgr');
      expect(result.tasks.MANAGER).toHaveLength(2);
    });
  });

  describe('setStatus', () => {
    it('OFF-TSK-10 the owner can mark their manual step done, and it is audited', async () => {
      stub([item({ id: 'm' })]);
      keys('exit:submit');

      await service.setStatus('m', 'DONE', 'u-mgr');

      expect(checklists.updateItem).toHaveBeenCalledWith('m', 'u-mgr', 'DONE');
      expect(audit.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'EXIT_TASK_UPDATED',
          actorId: 'u-mgr',
          metadata: expect.objectContaining({ role: 'MANAGER', exitId: 'x1' }),
        }),
      );
    });

    it('OFF-TSK-11 the owner can reopen a step', async () => {
      stub([item({ id: 'm' })]);
      keys('exit:submit');
      await service.setStatus('m', 'PENDING', 'u-mgr');
      expect(checklists.updateItem).toHaveBeenCalledWith(
        'm',
        'u-mgr',
        'PENDING',
      );
    });

    it("OFF-TSK-12 someone else's step is refused", async () => {
      stub([item({ id: 'm' })]);
      keys('exit:submit');
      await expect(
        service.setStatus('m', 'DONE', 'u-other'),
      ).rejects.toBeInstanceOf(ForbiddenException);
      expect(checklists.updateItem).not.toHaveBeenCalled();
    });

    it('OFF-TSK-13 a system-verified step cannot be ticked by hand', async () => {
      stub([
        item({
          id: 'a',
          kind: 'AUTO',
          autoCheckKey: 'ASSETS_RETURNED',
          assigneeRole: 'IT',
        }),
      ]);
      keys('exit:submit', 'assets:assign');
      await expect(
        service.setStatus('a', 'DONE', 'u-it'),
      ).rejects.toBeInstanceOf(ForbiddenException);
      expect(checklists.updateItem).not.toHaveBeenCalled();
    });

    it('OFF-TSK-14 an unknown step id is refused', async () => {
      stub([]);
      keys('exit:submit');
      await expect(
        service.setStatus('ghost', 'DONE', 'u-mgr'),
      ).rejects.toBeInstanceOf(ForbiddenException);
    });
  });
});
