import { NotFoundException } from '@nestjs/common';
import { firstValueFrom, take, toArray } from 'rxjs';
import { NotificationsService } from './notifications.service';

describe('NotificationsService', () => {
  const created = (userId: string, i = 0) => ({
    id: `n-${userId}-${i}`,
    userId,
    type: 'TEST',
    title: 'Hello',
    body: null,
    link: '/x',
    readAt: null,
    createdAt: new Date('2026-10-07T10:00:00Z'),
  });

  const prisma = {
    notification: {
      createManyAndReturn: jest.fn(
        ({ data }: { data: Array<{ userId: string }> }) =>
          data.map((row) => created(row.userId)),
      ),
      findMany: jest.fn(),
      findFirst: jest.fn(),
      count: jest.fn(),
      updateMany: jest.fn(),
    },
    user: { findMany: jest.fn() },
    employee: { findMany: jest.fn() },
  };
  const mail = { sendNotificationEmail: jest.fn() };

  let service: NotificationsService;
  beforeEach(() => {
    jest.clearAllMocks();
    service = new NotificationsService(prisma as any, mail as any);
    jest.spyOn(service['logger'], 'error').mockImplementation(() => undefined);
  });

  describe('notify', () => {
    it('stores one notification per unique recipient, skipping blanks', async () => {
      await service.notify(['u1', 'u2', 'u1', null, undefined], {
        type: 'TEST',
        title: 'Hello',
        link: '/x',
      });

      expect(prisma.notification.createManyAndReturn).toHaveBeenCalledTimes(1);
      const rows =
        prisma.notification.createManyAndReturn.mock.calls[0][0].data;
      expect(rows).toHaveLength(2);
      expect(rows[0]).toMatchObject({
        userId: 'u1',
        type: 'TEST',
        title: 'Hello',
        link: '/x',
      });
    });

    it('does nothing when there is nobody to notify', async () => {
      await service.notify([null], { type: 'TEST', title: 'x' });
      expect(prisma.notification.createManyAndReturn).not.toHaveBeenCalled();
    });

    it("pushes each notification live to its recipient's stream only", async () => {
      const mine = firstValueFrom(service.stream('u1').pipe(take(1)));

      await service.notify(['u2', 'u1'], { type: 'TEST', title: 'Hello' });

      const event = await mine;
      expect(event).toEqual({
        type: 'notification',
        data: expect.objectContaining({ id: 'n-u1-0', title: 'Hello' }),
      });
      expect(event.data).not.toHaveProperty('userId');
    });

    it('emails recipients only when asked, linking into the client', async () => {
      process.env.CLIENT_URL = 'https://hr.example.com/, http://localhost:5133';
      prisma.user.findMany.mockResolvedValue([{ email: 'a@company.com' }]);

      await service.notify(['u1'], { type: 'TEST', title: 'Hello' });
      expect(mail.sendNotificationEmail).not.toHaveBeenCalled();

      await service.notify(['u1'], {
        type: 'TEST',
        title: 'Leave approved',
        body: 'Casual Leave',
        link: '/leave',
        email: true,
      });
      expect(mail.sendNotificationEmail).toHaveBeenCalledWith(
        'a@company.com',
        'Leave approved',
        'Casual Leave',
        'https://hr.example.com/leave',
      );
    });

    it('never throws, so the triggering action still succeeds', async () => {
      (
        prisma.notification.createManyAndReturn as jest.Mock
      ).mockRejectedValueOnce(new Error('db down'));

      await expect(
        service.notify(['u1'], { type: 'TEST', title: 'x' }),
      ).resolves.toBeUndefined();
    });
  });

  it('finds active users whose active roles grant a permission', async () => {
    prisma.user.findMany.mockResolvedValue([{ id: 'u1' }, { id: 'u2' }]);

    await expect(
      service.usersWithPermission('leave-requests:approve'),
    ).resolves.toEqual(['u1', 'u2']);

    const { where } = prisma.user.findMany.mock.calls[0][0];
    expect(where.isActive).toBe(true);
    expect(where.userRoles.some).toMatchObject({
      revokedAt: null,
      role: {
        isActive: true,
        rolePermissions: {
          some: {
            permission: { module: 'leave-requests', action: 'approve' },
          },
        },
      },
    });
  });

  describe('inbox', () => {
    it('lists newest first and caps the page size', async () => {
      prisma.notification.findMany.mockResolvedValue([]);

      await service.list('u1', 500);

      expect(prisma.notification.findMany.mock.calls[0][0]).toMatchObject({
        where: { userId: 'u1' },
        orderBy: { createdAt: 'desc' },
        take: 50,
      });
    });

    it('pages back from a timestamp', async () => {
      prisma.notification.findMany.mockResolvedValue([]);
      const before = new Date('2026-10-01T00:00:00Z');

      await service.list('u1', 20, before);

      expect(prisma.notification.findMany.mock.calls[0][0].where).toEqual({
        userId: 'u1',
        createdAt: { lt: before },
      });
    });

    it("only marks the caller's own notification read", async () => {
      prisma.notification.updateMany.mockResolvedValue({ count: 0 });

      await expect(
        service.markRead('u1', 'someone-elses'),
      ).rejects.toBeInstanceOf(NotFoundException);
      expect(prisma.notification.updateMany.mock.calls[0][0].where).toEqual({
        id: 'someone-elses',
        userId: 'u1',
      });
    });

    it('marks everything unread as read', async () => {
      prisma.notification.updateMany.mockResolvedValue({ count: 3 });

      await expect(service.markAllRead('u1')).resolves.toEqual({ updated: 3 });
      expect(prisma.notification.updateMany.mock.calls[0][0].where).toEqual({
        userId: 'u1',
        readAt: null,
      });
    });
  });

  it('sends heartbeats so idle connections stay open', async () => {
    jest.useFakeTimers();
    const pings = firstValueFrom(service.stream('u1').pipe(take(2), toArray()));
    jest.advanceTimersByTime(50_000);
    await expect(pings).resolves.toEqual([
      expect.objectContaining({ type: 'ping' }),
      expect.objectContaining({ type: 'ping' }),
    ]);
    jest.useRealTimers();
  });
});
