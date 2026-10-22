import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
} from '@nestjs/common';
import { firstValueFrom, take, toArray } from 'rxjs';
import { ChatEventsService } from './chat-events.service';
import { ChatService } from './chat.service';

const author = (id: string) => ({
  id,
  fullName: null,
  email: `${id}@example.com`,
  employee: {
    displayName: null,
    firstName: 'Priya',
    lastName: 'Raman',
    profilePhotoUrl: null,
  },
});

const messageRow = (overrides: Record<string, unknown> = {}) => ({
  id: 'msg-1',
  channelId: 'chan-1',
  authorId: 'user-1',
  body: 'Hello',
  createdAt: new Date('2026-10-05T10:00:00Z'),
  editedAt: null,
  deletedAt: null,
  deletedBy: null,
  author: author('user-1'),
  ...overrides,
});

describe('ChatService', () => {
  const channelFindUnique = jest.fn();
  const messageFindUnique = jest.fn();
  const messageFindMany = jest.fn();
  const messageCreate = jest.fn();
  const messageUpdate = jest.fn();
  const readUpsert = jest.fn();
  const userFindUnique = jest.fn();

  const prisma = {
    chatChannel: { findUnique: channelFindUnique },
    chatMessage: {
      findUnique: messageFindUnique,
      findMany: messageFindMany,
      create: messageCreate,
      update: messageUpdate,
    },
    chatReadState: { upsert: readUpsert },
    user: { findUnique: userFindUnique },
  } as any;

  const projectAccess = {
    assertMember: jest.fn(),
    assertManager: jest.fn(),
  } as any;

  const permissionKeys = new Set<string>();
  const rbac = {
    getUserPermissionKeys: jest.fn(() => Promise.resolve(permissionKeys)),
  } as any;

  let events: ChatEventsService;
  let publish: jest.SpyInstance;
  let service: ChatService;

  beforeEach(() => {
    jest.clearAllMocks();
    permissionKeys.clear();
    userFindUnique.mockResolvedValue({
      createdAt: new Date('2026-01-01T00:00:00Z'),
    });
    channelFindUnique.mockResolvedValue({
      id: 'chan-1',
      type: 'COMPANY',
      projectId: null,
      name: 'company',
      project: null,
    });
    projectAccess.assertMember.mockResolvedValue({
      employeeId: 'emp-1',
      isElevated: false,
    });
    projectAccess.assertManager.mockRejectedValue(new ForbiddenException());
    events = new ChatEventsService();
    publish = jest.spyOn(events, 'publish');
    service = new ChatService(prisma, projectAccess, rbac, events);
  });

  describe('send', () => {
    it('stores the message, marks it read for the sender and broadcasts it', async () => {
      const row = messageRow();
      messageCreate.mockResolvedValue(row);

      const message = await service.send('chan-1', 'user-1', 'Hello');

      expect(message).toMatchObject({
        id: 'msg-1',
        body: 'Hello',
        author: { id: 'user-1', name: 'Priya Raman' },
      });
      expect(readUpsert).toHaveBeenCalledWith(
        expect.objectContaining({
          update: { lastReadAt: row.createdAt },
        }),
      );
      expect(publish).toHaveBeenCalledWith({
        type: 'message.created',
        channelId: 'chan-1',
        message,
      });
    });

    it('refuses project channels to non-members', async () => {
      channelFindUnique.mockResolvedValue({
        id: 'chan-2',
        type: 'PROJECT',
        projectId: 'proj-1',
        name: 'Apollo',
        project: { id: 'proj-1', name: 'Apollo' },
      });
      projectAccess.assertMember.mockRejectedValue(
        new ForbiddenException('You are not a member of this project'),
      );

      await expect(
        service.send('chan-2', 'user-9', 'Hi'),
      ).rejects.toBeInstanceOf(ForbiddenException);
      expect(messageCreate).not.toHaveBeenCalled();
    });
  });

  describe('update', () => {
    it('only lets authors edit their own messages', async () => {
      messageFindUnique.mockResolvedValue(messageRow({ authorId: 'user-2' }));

      await expect(
        service.update('msg-1', 'user-1', 'Edited'),
      ).rejects.toBeInstanceOf(ForbiddenException);
      expect(messageUpdate).not.toHaveBeenCalled();
    });

    it('rejects edits to deleted messages', async () => {
      messageFindUnique.mockResolvedValue(
        messageRow({ deletedAt: new Date() }),
      );

      await expect(
        service.update('msg-1', 'user-1', 'Edited'),
      ).rejects.toBeInstanceOf(ConflictException);
    });

    it('records the edit time and broadcasts the change', async () => {
      messageFindUnique.mockResolvedValue(messageRow());
      const editedAt = new Date('2026-10-05T10:05:00Z');
      messageUpdate.mockResolvedValue(messageRow({ body: 'Edited', editedAt }));

      const message = await service.update('msg-1', 'user-1', 'Edited');

      expect(message.body).toBe('Edited');
      expect(message.editedAt).toEqual(editedAt);
      expect(publish).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'message.updated' }),
      );
    });
  });

  describe('remove', () => {
    it('soft-deletes the author’s own message and hides its body', async () => {
      messageFindUnique.mockResolvedValue(messageRow());
      messageUpdate.mockResolvedValue(
        messageRow({ deletedAt: new Date(), deletedBy: 'user-1' }),
      );

      const result = await service.remove('msg-1', 'user-1');

      expect(result.moderated).toBe(false);
      expect(result.message.body).toBeNull();
      expect(publish).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'message.deleted' }),
      );
    });

    it('forbids deleting someone else’s message without moderation rights', async () => {
      messageFindUnique.mockResolvedValue(messageRow({ authorId: 'user-2' }));

      await expect(service.remove('msg-1', 'user-1')).rejects.toBeInstanceOf(
        ForbiddenException,
      );
      expect(messageUpdate).not.toHaveBeenCalled();
    });

    it('lets chat moderators delete any message', async () => {
      permissionKeys.add('chat:moderate');
      messageFindUnique.mockResolvedValue(messageRow({ authorId: 'user-2' }));
      messageUpdate.mockResolvedValue(
        messageRow({ authorId: 'user-2', deletedAt: new Date() }),
      );

      const result = await service.remove('msg-1', 'user-1');

      expect(result.moderated).toBe(true);
    });

    it('lets project managers moderate their project channel', async () => {
      channelFindUnique.mockResolvedValue({
        id: 'chan-2',
        type: 'PROJECT',
        projectId: 'proj-1',
        name: 'Apollo',
        project: { id: 'proj-1', name: 'Apollo' },
      });
      projectAccess.assertManager.mockResolvedValue({
        employeeId: 'emp-1',
        isElevated: false,
      });
      messageFindUnique.mockResolvedValue(
        messageRow({ channelId: 'chan-2', authorId: 'user-2' }),
      );
      messageUpdate.mockResolvedValue(
        messageRow({
          channelId: 'chan-2',
          authorId: 'user-2',
          deletedAt: new Date(),
        }),
      );

      const result = await service.remove('msg-1', 'user-1');

      expect(result.moderated).toBe(true);
    });
  });

  describe('listMessages', () => {
    it('returns the newest page in chronological order with a hasMore flag', async () => {
      const rows = [3, 2, 1].map((n) =>
        messageRow({
          id: `msg-${n}`,
          createdAt: new Date(`2026-10-05T10:0${n}:00Z`),
        }),
      );
      messageFindMany.mockResolvedValue(rows);

      const result = await service.listMessages('chan-1', 'user-1', {
        limit: 2,
      });

      expect(result.hasMore).toBe(true);
      expect(result.items.map((m) => m.id)).toEqual(['msg-2', 'msg-3']);
    });

    it('hides company chat from before the user joined', async () => {
      const joinedAt = new Date('2026-10-05T09:00:00Z');
      userFindUnique.mockResolvedValue({ createdAt: joinedAt });
      messageFindMany.mockResolvedValue([]);

      await service.listMessages('chan-1', 'user-1', {});

      expect(messageFindMany.mock.calls[0][0].where).toEqual({
        channelId: 'chan-1',
        createdAt: { gte: joinedAt },
      });
    });

    it('keeps the full history of project channels', async () => {
      channelFindUnique.mockResolvedValue({
        id: 'chan-1',
        type: 'PROJECT',
        projectId: 'proj-1',
        name: 'Apollo',
        project: { id: 'proj-1', name: 'Apollo' },
      });
      messageFindMany.mockResolvedValue([]);

      await service.listMessages('chan-1', 'user-1', {});

      expect(messageFindMany.mock.calls[0][0].where).toEqual({
        channelId: 'chan-1',
      });
      expect(userFindUnique).not.toHaveBeenCalled();
    });

    it('rejects a cursor from another channel', async () => {
      messageFindUnique.mockResolvedValue({ channelId: 'other' });

      await expect(
        service.listMessages('chan-1', 'user-1', {
          before: '0d9f0a8e-1b2c-4d5e-8f90-123456789abc',
        }),
      ).rejects.toBeInstanceOf(BadRequestException);
    });

    it('rejects before and after together', async () => {
      await expect(
        service.listMessages('chan-1', 'user-1', {
          before: 'a',
          after: 'b',
        }),
      ).rejects.toBeInstanceOf(BadRequestException);
    });
  });
});

describe('ChatEventsService', () => {
  it('delivers only the subscribed channel’s events', async () => {
    const events = new ChatEventsService();
    const received = firstValueFrom(
      events.stream('chan-1').pipe(take(1), toArray()),
    );

    const message = { id: 'm', channelId: 'chan-1' } as any;
    events.publish({ type: 'message.created', channelId: 'chan-2', message });
    events.publish({ type: 'message.created', channelId: 'chan-1', message });

    await expect(received).resolves.toEqual([
      { type: 'message.created', data: message },
    ]);
    events.onModuleDestroy();
  });
});
