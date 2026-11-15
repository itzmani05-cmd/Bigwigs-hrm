import {
  isLeaveOverdue,
  LeaveEscalationService,
} from './leave-escalation.service';

describe('isLeaveOverdue', () => {
  const now = new Date('2026-11-21T10:00:00Z');
  it('is overdue once the first day has arrived', () => {
    expect(isLeaveOverdue(new Date('2026-11-21T00:00:00Z'), now)).toBe(true);
    expect(isLeaveOverdue(new Date('2026-11-20T00:00:00Z'), now)).toBe(true);
  });
  it('is not overdue before the first day', () => {
    expect(isLeaveOverdue(new Date('2026-11-22T00:00:00Z'), now)).toBe(false);
  });
});

describe('LeaveEscalationService.check', () => {
  const request = (startDate: string) => ({
    id: 'req-1',
    startDate: new Date(startDate),
    endDate: new Date(startDate),
    employee: {
      userId: 'emp-user',
      firstName: 'Asha',
      lastName: null,
      displayName: 'Asha',
    },
    leaveType: { name: 'Casual' },
  });
  const build = (startDate: string, already = false) => {
    const prisma = {
      leaveRequest: {
        findMany: jest.fn().mockResolvedValue([request(startDate)]),
      },
      user: { findMany: jest.fn().mockResolvedValue([{ id: 'admin-user' }]) },
    };
    const notifications = {
      usersWithPermission: jest.fn().mockResolvedValue(['hr-user']),
      alreadyNotified: jest.fn().mockResolvedValue(already),
      notify: jest.fn().mockResolvedValue(undefined),
    };
    const service = new LeaveEscalationService(
      prisma as never,
      notifications as never,
    );
    return { service, notifications };
  };

  it('only reminds approvers while the leave has not started', async () => {
    const { service, notifications } = build('2026-11-22T00:00:00Z');
    await service.check(new Date('2026-11-21T10:00:00Z'));
    const types = notifications.notify.mock.calls.map((c) => c[1].type);
    expect(types).toEqual(['LEAVE_REMINDER']);
  });

  it('escalates to admins and tells the employee once the leave has started', async () => {
    const { service, notifications } = build('2026-11-21T00:00:00Z');
    await service.check(new Date('2026-11-21T10:00:00Z'));
    const sent = notifications.notify.mock.calls.map((c) => [
      c[0][0],
      c[1].type,
    ]);
    expect(sent).toEqual(
      expect.arrayContaining([
        ['admin-user', 'LEAVE_ESCALATED'],
        ['hr-user', 'LEAVE_OVERDUE'],
        ['emp-user', 'LEAVE_OVERDUE'],
      ]),
    );
  });

  it('does not notify anyone twice', async () => {
    const { service, notifications } = build('2026-11-21T00:00:00Z', true);
    expect(await service.check(new Date('2026-11-21T10:00:00Z'))).toBe(0);
    expect(notifications.notify).not.toHaveBeenCalled();
  });
});
