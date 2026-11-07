import { PERMISSIONS_KEY } from '../rbac/require-permissions.decorator';
import { ChatController } from './chat.controller';
import { ChatEventsService } from './chat-events.service';
import { ChatService } from './chat.service';

/**
 * GET /chat/unread — the sidebar's cheap poll. These tests cover which
 * channels it reports, how many queries it costs, and who may call it. The
 * counting rules themselves live in SQL, so they are checked against a real
 * database as well (see the parity check in the PR notes).
 */

describe('ChatService.unreadCounts', () => {
  const channelFindMany = jest.fn();
  const queryRaw = jest.fn();
  const prisma = {
    chatChannel: { findMany: channelFindMany },
    $queryRaw: queryRaw,
  } as any;

  let service: ChatService;

  const channel = (id: string, projectId: string | null = null) => ({
    id,
    type: projectId ? 'PROJECT' : 'COMPANY',
    projectId,
  });

  beforeEach(() => {
    jest.clearAllMocks();
    service = new ChatService(
      prisma,
      {} as any,
      {} as any,
      new ChatEventsService(),
    );
  });

  it('returns each visible channel with its unread count', async () => {
    channelFindMany.mockResolvedValue([
      channel('c-company'),
      channel('c-p1', 'p1'),
    ]);
    queryRaw.mockResolvedValue([
      { channel_id: 'c-company', unread: 3 },
      { channel_id: 'c-p1', unread: 7 },
    ]);

    await expect(service.unreadCounts('user-1')).resolves.toEqual([
      {
        channelId: 'c-company',
        type: 'COMPANY',
        projectId: null,
        unreadCount: 3,
      },
      { channelId: 'c-p1', type: 'PROJECT', projectId: 'p1', unreadCount: 7 },
    ]);
  });

  it('reports 0 for a channel the count query returned no row for', async () => {
    channelFindMany.mockResolvedValue([
      channel('c-company'),
      channel('c-p1', 'p1'),
    ]);
    queryRaw.mockResolvedValue([{ channel_id: 'c-company', unread: 2 }]);

    const result = await service.unreadCounts('user-1');

    expect(result.find((c) => c.channelId === 'c-p1')?.unreadCount).toBe(0);
  });

  it('only looks at company chat and active, unarchived project memberships of the caller', async () => {
    channelFindMany.mockResolvedValue([]);

    await service.unreadCounts('user-1');

    expect(channelFindMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: {
          OR: [
            { type: 'COMPANY' },
            {
              project: {
                isArchived: false,
                members: {
                  some: { isActive: true, employee: { userId: 'user-1' } },
                },
              },
            },
          ],
        },
      }),
    );
  });

  it('skips the count query when there are no channels', async () => {
    channelFindMany.mockResolvedValue([]);

    await expect(service.unreadCounts('user-1')).resolves.toEqual([]);
    expect(queryRaw).not.toHaveBeenCalled();
  });

  it('costs two queries however many channels the caller has', async () => {
    const channels = Array.from({ length: 25 }, (_, i) =>
      channel(`c-${i}`, `p-${i}`),
    );
    channelFindMany.mockResolvedValue(channels);
    queryRaw.mockResolvedValue([]);

    const result = await service.unreadCounts('user-1');

    expect(result).toHaveLength(25);
    expect(channelFindMany).toHaveBeenCalledTimes(1);
    expect(queryRaw).toHaveBeenCalledTimes(1);
  });

  it('counts for the caller, across exactly the visible channels', async () => {
    channelFindMany.mockResolvedValue([
      channel('c-company'),
      channel('c-p1', 'p1'),
    ]);
    queryRaw.mockResolvedValue([]);

    await service.unreadCounts('user-1');

    // A tagged template: [sqlStrings, ...values].
    const [, ...values] = queryRaw.mock.calls[0];
    expect(values).toContain('user-1');
    expect(values).toContainEqual(['c-company', 'c-p1']);
  });

  it('spells out the counting rules in the SQL', async () => {
    channelFindMany.mockResolvedValue([channel('c-company')]);
    queryRaw.mockResolvedValue([]);

    await service.unreadCounts('user-1');

    const sql = (queryRaw.mock.calls[0][0] as string[]).join('?');
    expect(sql).toMatch(/m\.deleted_at IS NULL/); // deleted messages never count
    expect(sql).toMatch(/m\.author_id <> /); // nor does the caller's own
    expect(sql).toMatch(/m\.created_at > COALESCE\(rs\.last_read_at/); // only after the last read
    expect(sql).toMatch(/c\.type = 'COMPANY'[\s\S]*FROM users/); // company chat starts at account creation
  });

  it('keeps both cutoffs as plain created_at ranges so the channel/time index is used', async () => {
    channelFindMany.mockResolvedValue([channel('c-company')]);
    queryRaw.mockResolvedValue([]);

    await service.unreadCounts('user-1');

    const sql = (queryRaw.mock.calls[0][0] as string[]).join('?');
    // Counts happen per channel in a LATERAL subquery...
    expect(sql).toMatch(/CROSS JOIN LATERAL/);
    // ...and no cutoff is an OR over created_at, which would force a scan of
    // the whole messages table (found in the first version of this query).
    expect(sql).not.toMatch(/OR\s+m\.created_at/);
    expect(sql).not.toMatch(/IS NULL\s+OR\s/);
  });
});

describe('ChatController GET /chat/unread', () => {
  it('requires the chat:read permission', () => {
    const handler = Object.getOwnPropertyDescriptor(
      ChatController.prototype,
      'unread',
    )?.value as object;
    expect(Reflect.getMetadata(PERMISSIONS_KEY, handler)).toEqual([
      'chat:read',
    ]);
  });

  it('is behind the same login and permission guards as the rest of chat', () => {
    const guards = Reflect.getMetadata('__guards__', ChatController) as Array<{
      name: string;
    }>;
    expect(guards.map((g) => g.name)).toEqual([
      'JwtAuthGuard',
      'PermissionsGuard',
    ]);
  });

  it('counts for the signed-in user, never for an id from the request', async () => {
    const unreadCounts = jest.fn().mockResolvedValue([]);
    const controller = new ChatController(
      { unreadCounts } as any,
      {} as any,
      {} as any,
    );

    await controller.unread({ id: 'user-42' } as any);

    expect(unreadCounts).toHaveBeenCalledWith('user-42');
  });
});
