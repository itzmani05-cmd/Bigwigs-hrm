import { ExitAutomationService } from './exit-automation.service';
import type { ExitTask } from './exit-tasks.service';

const DAY_MS = 24 * 60 * 60 * 1000;
const NOW = new Date('2026-10-23T08:00:00Z');
const day = (offset: number) =>
  new Date(Date.UTC(2026, 9, 23) + offset * DAY_MS);

const task = (over: Partial<ExitTask> = {}): ExitTask => ({
  itemId: 'i1',
  title: 'Knowledge transfer',
  description: null,
  role: 'MANAGER',
  dueDate: day(1),
  overdue: false,
  isRequired: true,
  status: 'PENDING',
  kind: 'MANUAL',
  autoCheckKey: null,
  exit: {
    id: 'x1',
    status: 'NOTICE_PERIOD',
    lastWorkingDay: day(5),
    employeeId: 'e1',
    employeeName: 'Arun',
    managerUserId: 'u-mgr',
  },
  ...over,
});

describe('ExitAutomationService', () => {
  const prisma = { employeeExit: { findMany: jest.fn() } };
  const exits = { autoRevokeAccess: jest.fn() };
  const tasks = { openTasks: jest.fn(), recipients: jest.fn() };
  const notifications = {
    notify: jest.fn(),
    alreadyNotifiedMany: jest.fn(),
    usersWithPermission: jest.fn(),
  };
  const audit = { log: jest.fn() };
  let service: ExitAutomationService;

  beforeEach(() => {
    jest.resetAllMocks();
    notifications.alreadyNotifiedMany.mockResolvedValue(new Set());
    notifications.usersWithPermission.mockResolvedValue(['u-hr']);
    service = new ExitAutomationService(
      prisma as any,
      exits as any,
      tasks as any,
      notifications as any,
      audit as any,
    );
  });

  describe('reminders', () => {
    it('chases the owner of a step that is due soon', async () => {
      tasks.openTasks.mockResolvedValue([task()]);
      tasks.recipients.mockResolvedValue(['u-mgr']);

      const sent = await service.sendReminders(NOW);

      expect(sent).toBe(1);
      expect(notifications.notify).toHaveBeenCalledWith(
        ['u-mgr'],
        expect.objectContaining({
          type: 'EXIT_TASK_DUE',
          entityId: 'i1',
          email: false,
        }),
      );
    });

    it('escalates an overdue step with an email', async () => {
      tasks.openTasks.mockResolvedValue([task({ dueDate: day(-2) })]);
      tasks.recipients.mockResolvedValue(['u-mgr']);

      await service.sendReminders(NOW);

      expect(notifications.notify).toHaveBeenCalledWith(
        ['u-mgr'],
        expect.objectContaining({ type: 'EXIT_TASK_OVERDUE', email: true }),
      );
    });

    it('leaves out far-off steps, system-run access removal and repeat reminders', async () => {
      tasks.openTasks.mockResolvedValue([
        task({ itemId: 'far', dueDate: day(20) }),
        task({ itemId: 'acc', autoCheckKey: 'ACCESS_REVOKED' }),
        task({ itemId: 'done-before' }),
      ]);
      tasks.recipients.mockResolvedValue(['u-mgr']);
      notifications.alreadyNotifiedMany.mockImplementation(
        (pairs: Array<{ userId: string; entityId: string }>) =>
          Promise.resolve(
            new Set(
              pairs
                .filter((pair) => pair.entityId === 'done-before')
                .map((pair) => `${pair.userId}:${pair.entityId}`),
            ),
          ),
      );

      const sent = await service.sendReminders(NOW);

      expect(sent).toBe(0);
      expect(notifications.notify).not.toHaveBeenCalled();
    });
  });

  describe('last working day', () => {
    const due = [
      {
        id: 'x1',
        approvedLastDay: day(0),
        employee: { firstName: 'Arun', lastName: null, displayName: null },
      },
    ];

    it('counts people whose access was removed', async () => {
      prisma.employeeExit.findMany.mockResolvedValue(due);
      exits.autoRevokeAccess.mockResolvedValue({ blockedBy: [] });

      await expect(service.revokeDueAccess(NOW)).resolves.toBe(1);
      expect(notifications.notify).not.toHaveBeenCalled();
    });

    it('alerts HR when the policy holds access back', async () => {
      prisma.employeeExit.findMany.mockResolvedValue(due);
      exits.autoRevokeAccess.mockResolvedValue({ blockedBy: ['Handover'] });

      await expect(service.revokeDueAccess(NOW)).resolves.toBe(0);
      expect(notifications.notify).toHaveBeenCalledWith(
        ['u-hr'],
        expect.objectContaining({
          type: 'EXIT_AUTOMATION_ALERT',
          body: expect.stringContaining('Handover'),
        }),
      );
    });

    it('audits and alerts HR when revoking throws, and carries on', async () => {
      prisma.employeeExit.findMany.mockResolvedValue([
        ...due,
        { ...due[0], id: 'x2' },
      ]);
      exits.autoRevokeAccess
        .mockRejectedValueOnce(new Error('db down'))
        .mockResolvedValueOnce({ blockedBy: [] });

      await expect(service.revokeDueAccess(NOW)).resolves.toBe(1);
      expect(audit.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'EXIT_AUTO_REVOKE_FAILED',
          entityId: 'x1',
        }),
      );
      expect(notifications.notify).toHaveBeenCalledTimes(1);
    });
  });
});
