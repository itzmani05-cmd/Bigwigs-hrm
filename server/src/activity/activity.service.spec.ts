import { ForbiddenException } from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client';
import { ActivityService } from './activity.service';

describe('ActivityService', () => {
  const userSessionFindUnique = jest.fn();
  const userSessionCreate = jest.fn();
  const userSessionUpdateMany = jest.fn();
  const userSessionFindFirst = jest.fn();
  const userSessionFindMany = jest.fn();
  const userSessionCount = jest.fn();
  const transaction = jest.fn((ops: Promise<unknown>[]) => Promise.all(ops));

  const prisma = {
    userSession: {
      findUnique: userSessionFindUnique,
      create: userSessionCreate,
      updateMany: userSessionUpdateMany,
      findFirst: userSessionFindFirst,
      findMany: userSessionFindMany,
      count: userSessionCount,
    },
    $transaction: transaction,
  } as any;

  const access = { hasPermission: jest.fn() } as any;

  let service: ActivityService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new ActivityService(prisma, access);
  });

  describe('heartbeat', () => {
    const sessionId = '11111111-1111-4111-8111-111111111111';

    it('creates a new user session on first contact', async () => {
      userSessionUpdateMany.mockResolvedValue({ count: 0 });
      userSessionCreate.mockResolvedValue({});

      await service.heartbeat('user-1', {
        sessionId,
        currentPath: '/dashboard',
      });

      expect(userSessionCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            id: sessionId,
            userId: 'user-1',
            currentPath: '/dashboard',
            status: 'ACTIVE',
          }),
        }),
      );
    });

    it('refreshes an existing session with one ownership-scoped update and no read', async () => {
      userSessionUpdateMany.mockResolvedValue({ count: 1 });

      const result = await service.heartbeat('user-1', {
        sessionId,
        currentPath: '/projects',
      });

      expect(userSessionUpdateMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { id: sessionId, userId: 'user-1' },
          data: expect.objectContaining({
            currentPath: '/projects',
            status: 'ACTIVE',
          }),
        }),
      );
      expect(userSessionFindUnique).not.toHaveBeenCalled();
      expect(userSessionCreate).not.toHaveBeenCalled();
      expect(result).toEqual(expect.objectContaining({ ok: true, sessionId }));
    });

    it('throttles heartbeats arriving faster than the minimum interval', async () => {
      userSessionUpdateMany.mockResolvedValue({ count: 1 });

      await service.heartbeat('user-1', { sessionId });
      const result = await service.heartbeat('user-1', { sessionId });

      expect(result).toEqual({ ok: true, throttled: true });
      expect(userSessionUpdateMany).toHaveBeenCalledTimes(1);
    });

    it('rejects a heartbeat for a session owned by a different user', async () => {
      userSessionUpdateMany.mockResolvedValue({ count: 0 });
      userSessionCreate.mockRejectedValue(
        new Prisma.PrismaClientKnownRequestError('unique', {
          code: 'P2002',
          clientVersion: 'test',
        }),
      );
      userSessionFindUnique.mockResolvedValue({ userId: 'user-2' });

      await expect(
        service.heartbeat('user-1', { sessionId }),
      ).rejects.toBeInstanceOf(ForbiddenException);
    });

    it('retries the update when a concurrent heartbeat created the session first', async () => {
      userSessionUpdateMany
        .mockResolvedValueOnce({ count: 0 })
        .mockResolvedValueOnce({ count: 1 });
      userSessionCreate.mockRejectedValue(
        new Prisma.PrismaClientKnownRequestError('unique', {
          code: 'P2002',
          clientVersion: 'test',
        }),
      );
      userSessionFindUnique.mockResolvedValue({ userId: 'user-1' });

      await expect(service.heartbeat('user-1', { sessionId })).resolves.toEqual(
        expect.objectContaining({ ok: true }),
      );
      expect(userSessionUpdateMany).toHaveBeenCalledTimes(2);
    });
  });

  describe('presence', () => {
    it('reports ONLINE when the last heartbeat is within the inactivity threshold', async () => {
      userSessionFindFirst.mockResolvedValue({
        userId: 'user-1',
        status: 'ACTIVE',
        lastActiveAt: new Date(Date.now() - 10_000),
        currentPath: '/dashboard',
      });

      const presence = await service.me('user-1');
      expect(presence.status).toBe('ONLINE');
      expect(presence.currentPath).toBe('/dashboard');
    });

    it('reports OFFLINE once the last heartbeat is older than the inactivity threshold', async () => {
      userSessionFindFirst.mockResolvedValue({
        userId: 'user-1',
        status: 'ACTIVE',
        lastActiveAt: new Date(Date.now() - 10 * 60_000),
        currentPath: '/dashboard',
      });

      const presence = await service.me('user-1');
      expect(presence.status).toBe('OFFLINE');
      expect(presence.currentPath).toBeNull();
    });

    it('reports OFFLINE with no activity history at all', async () => {
      userSessionFindFirst.mockResolvedValue(null);
      const presence = await service.me('user-1');
      expect(presence.status).toBe('OFFLINE');
      expect(presence.lastActiveAt).toBeNull();
    });
  });

  describe('cross-user access', () => {
    it('denies viewing another user’s activity without the read-all permission', async () => {
      access.hasPermission.mockResolvedValue(false);
      await expect(
        service.userActivity('user-1', 'user-2'),
      ).rejects.toBeInstanceOf(ForbiddenException);
    });

    it('allows viewing another user’s activity with the read-all permission (HR/Admin)', async () => {
      access.hasPermission.mockResolvedValue(true);
      userSessionFindFirst.mockResolvedValue(null);

      await expect(service.userActivity('user-hr', 'user-2')).resolves.toEqual(
        expect.objectContaining({ userId: 'user-2', status: 'OFFLINE' }),
      );
    });
  });
});
