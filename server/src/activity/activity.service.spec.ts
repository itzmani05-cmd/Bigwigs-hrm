import { BadRequestException, ForbiddenException } from '@nestjs/common';
import { ActivityService } from './activity.service';

describe('ActivityService', () => {
  const userSessionFindUnique = jest.fn();
  const userSessionCreate = jest.fn();
  const userSessionUpdate = jest.fn();
  const userSessionFindFirst = jest.fn();
  const userSessionFindMany = jest.fn();
  const userSessionCount = jest.fn();
  const pageVisitFindFirst = jest.fn();
  const pageVisitCreate = jest.fn();
  const pageVisitUpdate = jest.fn();
  const pageVisitFindMany = jest.fn();
  const transaction = jest.fn((ops: Promise<unknown>[]) => Promise.all(ops));

  const prisma = {
    userSession: {
      findUnique: userSessionFindUnique,
      create: userSessionCreate,
      update: userSessionUpdate,
      findFirst: userSessionFindFirst,
      findMany: userSessionFindMany,
      count: userSessionCount,
    },
    pageVisit: {
      findFirst: pageVisitFindFirst,
      create: pageVisitCreate,
      update: pageVisitUpdate,
      findMany: pageVisitFindMany,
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
      userSessionFindUnique.mockResolvedValue(null);
      userSessionCreate.mockResolvedValue({
        id: sessionId,
        lastActiveAt: new Date(),
      });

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

    it('updates lastActiveAt on an existing session owned by the same user', async () => {
      userSessionFindUnique.mockResolvedValue({
        id: sessionId,
        userId: 'user-1',
        currentPath: '/dashboard',
      });
      userSessionUpdate.mockResolvedValue({
        id: sessionId,
        lastActiveAt: new Date(),
      });

      await service.heartbeat('user-1', {
        sessionId,
        currentPath: '/projects',
      });

      expect(userSessionUpdate).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { id: sessionId },
          data: expect.objectContaining({
            currentPath: '/projects',
            status: 'ACTIVE',
          }),
        }),
      );
    });

    it('throttles heartbeats arriving faster than the minimum interval', async () => {
      userSessionFindUnique.mockResolvedValue(null);
      userSessionCreate.mockResolvedValue({
        id: sessionId,
        lastActiveAt: new Date(),
      });

      await service.heartbeat('user-1', { sessionId });
      const result = await service.heartbeat('user-1', { sessionId });

      expect(result).toEqual({ ok: true, throttled: true });
      expect(userSessionCreate).toHaveBeenCalledTimes(1);
      expect(userSessionUpdate).not.toHaveBeenCalled();
    });

    it('rejects a heartbeat for a session owned by a different user', async () => {
      userSessionFindUnique.mockResolvedValue({
        id: sessionId,
        userId: 'user-2',
      });

      await expect(
        service.heartbeat('user-1', { sessionId }),
      ).rejects.toBeInstanceOf(ForbiddenException);
    });
  });

  describe('pageView / pageLeave', () => {
    const sessionId = '22222222-2222-4222-8222-222222222222';

    it('closes a still-open page visit before creating the new one', async () => {
      userSessionFindUnique.mockResolvedValue({
        id: sessionId,
        userId: 'user-1',
        currentPath: '/old',
      });
      userSessionUpdate.mockResolvedValue({});
      pageVisitFindFirst.mockResolvedValue({
        id: 'pv-1',
        visitedAt: new Date(Date.now() - 30_000),
      });
      pageVisitUpdate.mockResolvedValue({});
      pageVisitCreate.mockResolvedValue({ id: 'pv-2' });

      await service.pageView('user-1', {
        sessionId,
        url: '/new',
        pageName: 'New Page',
      });

      expect(pageVisitUpdate).toHaveBeenCalledWith(
        expect.objectContaining({ where: { id: 'pv-1' } }),
      );
      const closeData = pageVisitUpdate.mock.calls[0][0].data;
      expect(closeData.durationSeconds).toBeGreaterThanOrEqual(29);
      expect(pageVisitCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ url: '/new', pageName: 'New Page' }),
        }),
      );
    });

    it('computes durationSeconds when leaving a page', async () => {
      userSessionFindUnique.mockResolvedValue({
        id: sessionId,
        userId: 'user-1',
      });
      pageVisitFindFirst.mockResolvedValue({
        id: 'pv-1',
        visitedAt: new Date(Date.now() - 45_000),
      });
      pageVisitUpdate.mockResolvedValue({ id: 'pv-1', durationSeconds: 45 });

      const result = await service.pageLeave('user-1', { sessionId });

      expect(pageVisitUpdate).toHaveBeenCalled();
      expect((result as any).durationSeconds).toBe(45);
    });

    it('no-ops when there is no open page visit to close', async () => {
      userSessionFindUnique.mockResolvedValue({
        id: sessionId,
        userId: 'user-1',
      });
      pageVisitFindFirst.mockResolvedValue(null);

      const result = await service.pageLeave('user-1', { sessionId });
      expect(result).toEqual({
        ok: true,
        message: 'No active page visit to close',
      });
    });

    it('rejects page-leave for an unknown session', async () => {
      userSessionFindUnique.mockResolvedValue(null);
      await expect(
        service.pageLeave('user-1', { sessionId }),
      ).rejects.toBeInstanceOf(BadRequestException);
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
      pageVisitFindMany.mockResolvedValue([]);

      await expect(service.userActivity('user-hr', 'user-2')).resolves.toEqual(
        expect.objectContaining({ userId: 'user-2', status: 'OFFLINE' }),
      );
    });
  });
});
