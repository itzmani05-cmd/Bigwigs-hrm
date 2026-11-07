import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { ProjectAccessService } from '../projects/project-access.service';
import { RbacService } from '../rbac/rbac.service';
import { ChatEventsService } from './chat-events.service';
import type {
  ChatChannelSummary,
  ChatChannelUnread,
  ChatMessageResponse,
} from './chat.types';
import type { QueryMessagesDto } from './dto/chat.dto';

export const CHAT_MODERATE_PERMISSION = 'chat:moderate';
export const CHAT_POST_PERMISSION = 'chat:post';
const ASSISTANT_EMAIL = 'hr-assistant@system.invalid';

const AUTHOR_SELECT = {
  id: true,
  fullName: true,
  email: true,
  employee: {
    select: {
      id: true,
      displayName: true,
      firstName: true,
      lastName: true,
      profilePhotoUrl: true,
    },
  },
} satisfies Prisma.UserSelect;

const MESSAGE_INCLUDE = {
  author: { select: AUTHOR_SELECT },
} satisfies Prisma.ChatMessageInclude;

type MessageRow = Prisma.ChatMessageGetPayload<{
  include: typeof MESSAGE_INCLUDE;
}>;

type ChannelRow = Prisma.ChatChannelGetPayload<{
  include: { project: { select: { id: true; name: true } } };
}>;

const NEWEST_FIRST = [
  { createdAt: 'desc' },
  { id: 'desc' },
] satisfies Prisma.ChatMessageOrderByWithRelationInput[];

const OLDEST_FIRST = [
  { createdAt: 'asc' },
  { id: 'asc' },
] satisfies Prisma.ChatMessageOrderByWithRelationInput[];

const authorName = (author: MessageRow['author']) => {
  const employee = author.employee;
  if (employee) {
    return (
      employee.displayName ??
      [employee.firstName, employee.lastName].filter(Boolean).join(' ')
    );
  }
  return author.fullName ?? author.email;
};

const toMessage = (row: MessageRow): ChatMessageResponse => ({
  id: row.id,
  channelId: row.channelId,
  author: {
    id: row.author.id,
    name: authorName(row.author),
    employeeId: row.author.employee?.id ?? null,
    profilePhotoUrl: row.author.employee?.profilePhotoUrl ?? null,
  },
  body: row.deletedAt ? null : row.body,
  createdAt: row.createdAt,
  editedAt: row.editedAt,
  deletedAt: row.deletedAt,
});

@Injectable()
export class ChatService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly projectAccess: ProjectAccessService,
    private readonly rbac: RbacService,
    private readonly events: ChatEventsService,
  ) {}

  async listChannels(userId: string): Promise<ChatChannelSummary[]> {
    const company = await this.ensureCompanyChannel();

    const memberships = await this.prisma.projectMember.findMany({
      where: {
        isActive: true,
        employee: { userId },
        project: { isArchived: false },
      },
      select: { project: { select: { id: true, name: true } } },
    });
    const projects = memberships.map((membership) => membership.project);

    const projectIds = projects.map((project) => project.id);
    const existing = await this.prisma.chatChannel.findMany({
      where: { projectId: { in: projectIds } },
      select: { projectId: true },
    });
    const withChannel = new Set(existing.map((channel) => channel.projectId));
    const missing = projects.filter((project) => !withChannel.has(project.id));
    if (missing.length > 0) {
      await this.prisma.chatChannel.createMany({
        data: missing.map((project) => ({
          type: 'PROJECT' as const,
          projectId: project.id,
          name: project.name,
        })),
        skipDuplicates: true,
      });
    }

    const channels = await this.prisma.chatChannel.findMany({
      where: {
        OR: [{ id: company.id }, { projectId: { in: projectIds } }],
      },
      include: { project: { select: { id: true, name: true } } },
    });

    const summaries = await Promise.all(
      channels.map((channel) => this.summarize(channel, userId)),
    );

    return summaries.sort((a, b) => {
      if (a.type !== b.type) return a.type === 'COMPANY' ? -1 : 1;
      const aAt = a.lastMessage?.createdAt.getTime() ?? 0;
      const bAt = b.lastMessage?.createdAt.getTime() ?? 0;
      return bAt - aAt || a.name.localeCompare(b.name);
    });
  }

  /**
   * Unread counts for every channel `listChannels` would show, and nothing
   * else — the sidebar polls this, so it must stay cheap. Two queries however
   * many channels there are: one for which channels the caller can see, and
   * one that counts all of their unread messages together.
   *
   * The counting rules match `summarize`: deleted messages and the caller's
   * own are ignored, only messages after the caller's last read count, and
   * company chat starts from the day the caller's account was created.
   * Unlike `listChannels` this never creates a missing project channel, which
   * is fine: a channel with no row has no messages to be unread.
   */
  async unreadCounts(userId: string): Promise<ChatChannelUnread[]> {
    const channels = await this.prisma.chatChannel.findMany({
      where: {
        OR: [
          { type: 'COMPANY' },
          {
            project: {
              isArchived: false,
              members: { some: { isActive: true, employee: { userId } } },
            },
          },
        ],
      },
      select: { id: true, type: true, projectId: true },
    });
    if (channels.length === 0) return [];

    // One LATERAL count per channel, written so both cutoffs (last read, and
    // the join date for company chat) are plain range conditions on created_at.
    // That lets Postgres use the (channel_id, created_at) index and touch only
    // the unread messages; a join with the cutoffs in an OR would scan the
    // whole messages table instead.
    const rows = await this.prisma.$queryRaw<
      Array<{ channel_id: string; unread: number }>
    >`
      SELECT c.id AS channel_id, counted.unread
      FROM chat_channels c
      LEFT JOIN chat_read_states rs
        ON rs.channel_id = c.id AND rs.user_id = ${userId}::uuid
      CROSS JOIN LATERAL (
        SELECT COUNT(*)::int AS unread
        FROM chat_messages m
        WHERE m.channel_id = c.id
          AND m.deleted_at IS NULL
          AND m.author_id <> ${userId}::uuid
          AND m.created_at > COALESCE(rs.last_read_at, '-infinity'::timestamptz)
          AND m.created_at >= CASE
            WHEN c.type = 'COMPANY' THEN COALESCE(
              (SELECT created_at FROM users WHERE id = ${userId}::uuid),
              '-infinity'::timestamptz
            )
            ELSE '-infinity'::timestamptz
          END
      ) counted
      WHERE c.id = ANY(${channels.map((channel) => channel.id)}::uuid[])
    `;
    const unread = new Map(rows.map((row) => [row.channel_id, row.unread]));

    return channels.map((channel) => ({
      channelId: channel.id,
      type: channel.type,
      projectId: channel.projectId,
      unreadCount: unread.get(channel.id) ?? 0,
    }));
  }

  async companyChannel(userId: string) {
    const company = await this.ensureCompanyChannel();
    return this.summarize(company, userId);
  }

  async projectChannel(projectId: string, userId: string) {
    await this.projectAccess.assertMember(projectId, userId);
    const project = await this.prisma.project.findUniqueOrThrow({
      where: { id: projectId },
      select: { name: true },
    });
    const channel = await this.prisma.chatChannel.upsert({
      where: { projectId },
      create: { type: 'PROJECT', projectId, name: project.name },
      update: {},
      include: { project: { select: { id: true, name: true } } },
    });
    return this.summarize(channel, userId);
  }

  async channel(channelId: string, userId: string) {
    const channel = await this.accessibleChannel(channelId, userId);
    return this.summarize(channel, userId);
  }

  async listMessages(
    channelId: string,
    userId: string,
    query: QueryMessagesDto,
  ) {
    const channel = await this.accessibleChannel(channelId, userId);
    if (query.before && query.after) {
      throw new BadRequestException('Use either before or after, not both');
    }

    const cursorId = query.before ?? query.after;
    if (cursorId) {
      const cursor = await this.prisma.chatMessage.findUnique({
        where: { id: cursorId },
        select: { channelId: true },
      });
      if (cursor?.channelId !== channelId) {
        throw new BadRequestException('Cursor message is not in this channel');
      }
    }

    const limit = query.limit ?? 50;
    const since = await this.historyStart(channel, userId);
    const rows = await this.prisma.chatMessage.findMany({
      where: { channelId, ...(since ? { createdAt: { gte: since } } : {}) },
      include: MESSAGE_INCLUDE,
      orderBy: query.after ? OLDEST_FIRST : NEWEST_FIRST,
      ...(cursorId ? { cursor: { id: cursorId }, skip: 1 } : {}),
      take: limit + 1,
    });

    const hasMore = rows.length > limit;
    const page = rows.slice(0, limit);
    const ordered = query.after ? page : page.reverse();

    return { items: ordered.map(toMessage), hasMore };
  }

  async send(channelId: string, userId: string, body: string) {
    await this.accessibleChannel(channelId, userId);

    const row = await this.prisma.chatMessage.create({
      data: { channelId, authorId: userId, body },
      include: MESSAGE_INCLUDE,
    });
    await this.recordRead(channelId, userId, row.createdAt);

    const message = toMessage(row);
    this.events.publish({ type: 'message.created', channelId, message });
    return message;
  }

  /**
   * Posts an automatic message to the company channel as the HR assistant.
   * Skips (returns false) if the same text was already posted since `since`.
   */
  async announce(body: string, since: Date): Promise<boolean> {
    const channel = await this.ensureCompanyChannel();
    const bot = await this.ensureAssistantUser();

    const duplicate = await this.prisma.chatMessage.findFirst({
      where: {
        channelId: channel.id,
        authorId: bot.id,
        body,
        createdAt: { gte: since },
      },
      select: { id: true },
    });
    if (duplicate) return false;

    const row = await this.prisma.chatMessage.create({
      data: { channelId: channel.id, authorId: bot.id, body },
      include: MESSAGE_INCLUDE,
    });
    this.events.publish({
      type: 'message.created',
      channelId: channel.id,
      message: toMessage(row),
    });
    return true;
  }

  async update(messageId: string, userId: string, body: string) {
    const existing = await this.findMessage(messageId);
    await this.accessibleChannel(existing.channelId, userId);

    if (existing.authorId !== userId) {
      throw new ForbiddenException('You can only edit your own messages');
    }
    if (existing.deletedAt) {
      throw new ConflictException('This message has been deleted');
    }

    const row = await this.prisma.chatMessage.update({
      where: { id: messageId },
      data: { body, editedAt: new Date() },
      include: MESSAGE_INCLUDE,
    });

    const message = toMessage(row);
    this.events.publish({
      type: 'message.updated',
      channelId: row.channelId,
      message,
    });
    return message;
  }

  async remove(messageId: string, userId: string) {
    const existing = await this.findMessage(messageId);
    const channel = await this.accessibleChannel(existing.channelId, userId);

    const isAuthor = existing.authorId === userId;
    if (!isAuthor && !(await this.canModerate(channel, userId))) {
      throw new ForbiddenException('You can only delete your own messages');
    }
    if (existing.deletedAt) {
      return { message: toMessage(existing), moderated: false };
    }

    const row = await this.prisma.chatMessage.update({
      where: { id: messageId },
      data: { deletedAt: new Date(), deletedBy: userId },
      include: MESSAGE_INCLUDE,
    });

    const message = toMessage(row);
    this.events.publish({
      type: 'message.deleted',
      channelId: row.channelId,
      message,
    });
    return { message, moderated: !isAuthor };
  }

  async markRead(channelId: string, userId: string) {
    await this.accessibleChannel(channelId, userId);
    const lastReadAt = new Date();
    await this.recordRead(channelId, userId, lastReadAt);
    return { channelId, lastReadAt };
  }

  async openStream(channelId: string, userId: string) {
    await this.accessibleChannel(channelId, userId);
    return this.events.stream(channelId);
  }

  private async accessibleChannel(channelId: string, userId: string) {
    const channel = await this.prisma.chatChannel.findUnique({
      where: { id: channelId },
      include: { project: { select: { id: true, name: true } } },
    });
    if (!channel) throw new NotFoundException('Channel not found');
    if (channel.projectId) {
      await this.projectAccess.assertMember(channel.projectId, userId);
    }
    return channel;
  }

  private async canModerate(channel: ChannelRow, userId: string) {
    const keys = await this.rbac.getUserPermissionKeys(userId);
    if (keys.has(CHAT_MODERATE_PERMISSION)) return true;
    if (!channel.projectId) return false;
    return this.projectAccess.assertManager(channel.projectId, userId).then(
      () => true,
      () => false,
    );
  }

  /**
   * Company chat is for the people who are here now: someone onboarded today
   * doesn't see what was said before their account existed. Project channels
   * keep their full history, since it is working context for new members.
   */
  private async historyStart(
    channel: ChannelRow,
    userId: string,
  ): Promise<Date | undefined> {
    if (channel.type !== 'COMPANY') return undefined;
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { createdAt: true },
    });
    return user?.createdAt;
  }

  private async findMessage(messageId: string) {
    const message = await this.prisma.chatMessage.findUnique({
      where: { id: messageId },
      include: MESSAGE_INCLUDE,
    });
    if (!message) throw new NotFoundException('Message not found');
    return message;
  }

  private recordRead(channelId: string, userId: string, at: Date) {
    return this.prisma.chatReadState.upsert({
      where: { channelId_userId: { channelId, userId } },
      create: { channelId, userId, lastReadAt: at },
      update: { lastReadAt: at },
    });
  }

  /** A login-less user that authors automatic messages. */
  private async ensureAssistantUser() {
    return this.prisma.user.upsert({
      where: { email: ASSISTANT_EMAIL },
      create: {
        email: ASSISTANT_EMAIL,
        fullName: 'HR Assistant',
        // Not a valid hash and the account is inactive, so nobody can sign in.
        passwordHash: '!',
        isActive: false,
        isVerified: true,
      },
      update: {},
      select: { id: true },
    });
  }

  private async ensureCompanyChannel(): Promise<ChannelRow> {
    const include = { project: { select: { id: true, name: true } } };
    const existing = await this.prisma.chatChannel.findFirst({
      where: { type: 'COMPANY' },
      include,
    });
    if (existing) return existing;
    try {
      return await this.prisma.chatChannel.create({
        data: { type: 'COMPANY', name: 'company' },
        include,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        return this.prisma.chatChannel.findFirstOrThrow({
          where: { type: 'COMPANY' },
          include,
        });
      }
      throw error;
    }
  }

  private async summarize(
    channel: ChannelRow,
    userId: string,
  ): Promise<ChatChannelSummary> {
    const since = await this.historyStart(channel, userId);
    const [readState, last, keys, canModerate] = await Promise.all([
      this.prisma.chatReadState.findUnique({
        where: { channelId_userId: { channelId: channel.id, userId } },
        select: { lastReadAt: true },
      }),
      this.prisma.chatMessage.findFirst({
        where: {
          channelId: channel.id,
          ...(since ? { createdAt: { gte: since } } : {}),
        },
        orderBy: NEWEST_FIRST,
        include: MESSAGE_INCLUDE,
      }),
      this.rbac.getUserPermissionKeys(userId),
      this.canModerate(channel, userId),
    ]);

    const unreadCount = await this.prisma.chatMessage.count({
      where: {
        channelId: channel.id,
        deletedAt: null,
        authorId: { not: userId },
        ...(since || readState
          ? {
              createdAt: {
                ...(since ? { gte: since } : {}),
                ...(readState ? { gt: readState.lastReadAt } : {}),
              },
            }
          : {}),
      },
    });

    return {
      id: channel.id,
      type: channel.type,
      name: channel.project?.name ?? channel.name,
      project: channel.project,
      lastMessage: last ? toMessage(last) : null,
      unreadCount,
      lastReadAt: readState?.lastReadAt ?? null,
      canPost: keys.has(CHAT_POST_PERMISSION),
      canModerate,
    };
  }
}
