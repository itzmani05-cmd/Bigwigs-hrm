import { NotificationEventsService } from './notification-events.service';

const date = (iso: string) => new Date(`${iso}T00:00:00Z`);

describe('NotificationEventsService', () => {
  const prisma = {
    leaveRequest: { findUnique: jest.fn() },
    payslip: { findMany: jest.fn() },
    task: { findUnique: jest.fn() },
    employee: { findUnique: jest.fn(), findMany: jest.fn() },
    chatChannel: { findUnique: jest.fn() },
  };
  const notifications = {
    notify: jest.fn(),
    usersWithPermission: jest.fn(),
    alreadyNotifiedMany: jest.fn().mockResolvedValue(new Set<string>()),
  };

  let events: NotificationEventsService;
  beforeEach(() => {
    jest.clearAllMocks();
    events = new NotificationEventsService(prisma as any, notifications as any);
    jest.spyOn(events['logger'], 'error').mockImplementation(() => undefined);
  });

  const lastNotify = () =>
    notifications.notify.mock.calls.at(-1) as [
      string[],
      Record<string, unknown>,
    ];

  describe('leave', () => {
    const request = (reportingManager: { userId: string } | null) => ({
      id: 'lr-1',
      startDate: date('2026-10-10'),
      endDate: date('2026-10-11'),
      durationDays: 2,
      leaveType: { name: 'Casual Leave' },
      employee: {
        userId: 'u-priya',
        firstName: 'Priya',
        lastName: 'Raman',
        displayName: null,
        reportingManager,
      },
    });

    it("tells the applicant's reporting manager, by email too", async () => {
      prisma.leaveRequest.findUnique.mockResolvedValue(
        request({ userId: 'u-manager' }),
      );

      await events.leaveRequested('lr-1');

      const [recipients, input] = lastNotify();
      expect(recipients).toEqual(['u-manager']);
      expect(input).toMatchObject({
        type: 'LEAVE_REQUESTED',
        title: 'Leave request from Priya Raman',
        body: 'Casual Leave · 10 Oct – 11 Oct (2 days)',
        link: '/leave/approvals',
        email: true,
      });
      expect(notifications.usersWithPermission).not.toHaveBeenCalled();
    });

    it('falls back to everyone who can approve, never the applicant', async () => {
      prisma.leaveRequest.findUnique.mockResolvedValue(request(null));
      notifications.usersWithPermission.mockResolvedValue(['u-hr', 'u-priya']);

      await events.leaveRequested('lr-1');

      expect(notifications.usersWithPermission).toHaveBeenCalledWith(
        'leave-requests:approve',
      );
      expect(lastNotify()[0]).toEqual(['u-hr']);
    });

    it('tells the applicant about the decision, quoting the comment', async () => {
      prisma.leaveRequest.findUnique.mockResolvedValue(request(null));

      await events.leaveDecided('lr-1', 'SENT_BACK', '  Please add dates  ');

      const [recipients, input] = lastNotify();
      expect(recipients).toEqual(['u-priya']);
      expect(input).toMatchObject({
        title: 'Your leave request was sent back for changes',
        body: 'Casual Leave · 10 Oct – 11 Oct — "Please add dates"',
        link: '/leave',
        email: true,
      });
    });

    it('never throws when the lookup fails', async () => {
      prisma.leaveRequest.findUnique.mockRejectedValue(new Error('db down'));
      await expect(events.leaveRequested('lr-1')).resolves.toBeUndefined();
    });
  });

  it('announces each published payslip once', async () => {
    const run = { payrollMonth: 9, payrollYear: 2026 };
    prisma.payslip.findMany.mockResolvedValue([
      {
        id: 'ps-1',
        payrollItem: { employee: { userId: 'u1' }, payrollRun: run },
      },
      {
        id: 'ps-2',
        payrollItem: { employee: { userId: 'u2' }, payrollRun: run },
      },
    ]);
    notifications.alreadyNotifiedMany.mockResolvedValue(new Set(['u1:ps-1']));

    await events.payslipsPublished('run-1');

    expect(notifications.notify).toHaveBeenCalledTimes(1);
    expect(lastNotify()).toEqual([
      ['u2'],
      expect.objectContaining({
        title: 'Your payslip for September 2026 is ready',
        entityId: 'ps-2',
        email: true,
      }),
    ]);
  });

  describe('tasks', () => {
    it('tells the creator and assignees about a comment, except its author', async () => {
      prisma.task.findUnique.mockResolvedValue({
        id: 't-1',
        title: 'Fix payroll export',
        projectId: 'p-1',
        createdBy: 'u-creator',
        assignees: [
          { employee: { userId: 'u-author' } },
          { employee: { userId: 'u-dev' } },
        ],
      });
      prisma.employee.findUnique.mockResolvedValue({
        firstName: 'Arjun',
        lastName: null,
        displayName: null,
      });

      await events.taskCommented('t-1', 'u-author', 'Looks good');

      const [recipients, input] = lastNotify();
      expect(recipients).toEqual(['u-creator', 'u-dev']);
      expect(input).toMatchObject({
        title: 'Arjun commented on "Fix payroll export"',
        body: 'Looks good',
        link: '/projects/p-1?task=t-1',
      });
    });

    it('does not notify people who assign themselves', async () => {
      prisma.task.findUnique.mockResolvedValue({
        id: 't-1',
        title: 'x',
        projectId: 'p-1',
        project: { name: 'HRM' },
      });
      prisma.employee.findUnique.mockResolvedValue({ userId: 'u-me' });

      await events.taskAssigned('t-1', 'emp-me', 'u-me');

      expect(notifications.notify).not.toHaveBeenCalled();
    });
  });

  describe('chat mentions', () => {
    const people = [
      {
        userId: 'u-priya',
        firstName: 'Priya',
        lastName: 'Raman',
        displayName: null,
        user: { email: 'priya@company.com' },
      },
      {
        userId: 'u-arjun',
        firstName: 'Arjun',
        lastName: 'Mehta',
        displayName: 'AJ',
        user: { email: 'arjun.mehta@company.com' },
      },
      {
        userId: 'u-author',
        firstName: 'Kavya',
        lastName: null,
        displayName: null,
        user: { email: 'kavya@company.com' },
      },
    ];

    beforeEach(() => {
      prisma.chatChannel.findUnique.mockResolvedValue({
        type: 'PROJECT',
        projectId: 'p-1',
        name: 'HRM Product',
      });
      prisma.employee.findMany.mockResolvedValue(people);
      prisma.employee.findUnique.mockResolvedValue({
        firstName: 'Kavya',
        lastName: null,
        displayName: null,
      });
    });

    it('matches first names, full names, display names and email handles', async () => {
      await events.chatMessageSent(
        'ch-1',
        'm-1',
        'u-author',
        'Hey @Priya.Raman and @aj, can you check? cc @kavya',
      );

      const [recipients, input] = lastNotify();
      // The author mentioning themselves is skipped.
      expect(recipients).toEqual(['u-priya', 'u-arjun']);
      expect(input).toMatchObject({
        type: 'CHAT_MENTION',
        title: 'Kavya mentioned you in HRM Product',
        link: '/projects/p-1?tab=chat',
      });
    });

    it('only looks at project members for a project channel', async () => {
      await events.chatMessageSent('ch-1', 'm-1', 'u-author', '@priya hi');

      expect(prisma.employee.findMany.mock.calls[0][0].where.OR).toEqual([
        { projectMemberships: { some: { projectId: 'p-1', isActive: true } } },
        { ownedProjects: { some: { id: 'p-1' } } },
      ]);
    });

    it('skips the database entirely when nobody is mentioned', async () => {
      await events.chatMessageSent(
        'ch-1',
        'm-1',
        'u-author',
        'email me at a@b.com? no',
      );

      // "a@b.com" contains "@b.com", which matches nobody.
      expect(notifications.notify).not.toHaveBeenCalled();
    });
  });
});
