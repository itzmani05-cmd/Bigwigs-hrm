import {
  Injectable,
  Logger,
  NotFoundException,
  OnModuleDestroy,
} from '@nestjs/common';
import { filter, interval, map, merge, Observable, Subject } from 'rxjs';
import {
  MailService,
  type NotificationEmailOptions,
} from '../auth/mail.service';
import { PrismaService } from '../prisma/prisma.service';

export interface NotificationInput {
  type: string;
  title: string;
  body?: string | null;
  /** Client route to open, e.g. `/leave/approvals`. */
  link?: string | null;
  entityType?: string;
  entityId?: string;
  /** Also email the recipients (only for the most important events). */
  email?: boolean;
}

export interface NotificationView {
  id: string;
  type: string;
  title: string;
  body: string | null;
  link: string | null;
  readAt: Date | null;
  createdAt: Date;
}

export type NotificationStreamEvent =
  | { type: 'notification'; data: NotificationView }
  | { type: 'ping'; data: { at: string } };

const HEARTBEAT_MS = 25_000;
const MAX_PAGE = 50;

const VIEW_SELECT = {
  id: true,
  type: true,
  title: true,
  body: true,
  link: true,
  readAt: true,
  createdAt: true,
} as const;

/**
 * Stores in-app notifications, pushes them live to the recipient's open tabs
 * and, for important events, emails them. Sending never throws: a failed
 * notification must not undo the action that triggered it.
 */
@Injectable()
export class NotificationsService implements OnModuleDestroy {
  private readonly logger = new Logger(NotificationsService.name);
  private readonly events$ = new Subject<{
    userId: string;
    notification: NotificationView;
  }>();

  constructor(
    private readonly prisma: PrismaService,
    private readonly mail: MailService,
  ) {}

  async notify(
    userIds: Array<string | null | undefined>,
    input: NotificationInput,
  ): Promise<void> {
    const recipients = [...new Set(userIds.filter((id): id is string => !!id))];
    if (recipients.length === 0) return;
    try {
      const created = await this.prisma.notification.createManyAndReturn({
        data: recipients.map((userId) => ({
          userId,
          type: input.type,
          title: input.title.slice(0, 200),
          body: input.body ?? null,
          link: input.link ?? null,
          entityType: input.entityType,
          entityId: input.entityId,
        })),
        select: { ...VIEW_SELECT, userId: true },
      });
      for (const { userId, ...notification } of created) {
        this.events$.next({ userId, notification });
      }
      if (input.email) await this.email(recipients, input);
    } catch (error) {
      this.logger.error(
        `Could not send "${input.type}" notification: ${String(error)}`,
      );
    }
  }

  /** Users (active accounts) whose roles grant a permission like `leave-requests:approve`. */
  async usersWithPermission(key: string): Promise<string[]> {
    const [module, action] = key.split(':');
    const users = await this.prisma.user.findMany({
      where: {
        isActive: true,
        userRoles: {
          some: {
            revokedAt: null,
            role: {
              isActive: true,
              rolePermissions: { some: { permission: { module, action } } },
            },
          },
        },
      },
      select: { id: true },
    });
    return users.map((user) => user.id);
  }

  async userIdsForEmployees(employeeIds: string[]): Promise<string[]> {
    if (employeeIds.length === 0) return [];
    const employees = await this.prisma.employee.findMany({
      where: { id: { in: employeeIds } },
      select: { userId: true },
    });
    return employees.map((employee) => employee.userId);
  }

  /** Whether a user was already told about this entity (for de-duplicating scheduled checks). */
  async alreadyNotified(userId: string, type: string, entityId: string) {
    const existing = await this.prisma.notification.findFirst({
      where: { userId, type, entityId },
      select: { id: true },
    });
    return Boolean(existing);
  }

  /** `userId:entityId` keys of the pairs already notified for this type, in one query. */
  async alreadyNotifiedMany(
    pairs: Array<{ userId: string; entityId: string }>,
    type: string,
  ) {
    if (pairs.length === 0) return new Set<string>();
    const rows = await this.prisma.notification.findMany({
      where: {
        type,
        userId: { in: pairs.map((p) => p.userId) },
        entityId: { in: pairs.map((p) => p.entityId) },
      },
      select: { userId: true, entityId: true },
    });
    return new Set(rows.map((r) => `${r.userId}:${r.entityId}`));
  }

  list(userId: string, limit = 20, before?: Date) {
    return this.prisma.notification.findMany({
      where: { userId, createdAt: before ? { lt: before } : undefined },
      orderBy: { createdAt: 'desc' },
      take: Math.min(Math.max(limit, 1), MAX_PAGE),
      select: VIEW_SELECT,
    });
  }

  async unreadCount(userId: string) {
    const count = await this.prisma.notification.count({
      where: { userId, readAt: null },
    });
    return { count };
  }

  async markRead(userId: string, id: string) {
    const { count } = await this.prisma.notification.updateMany({
      where: { id, userId },
      data: { readAt: new Date() },
    });
    if (count === 0) throw new NotFoundException('Notification not found');
    return { ok: true };
  }

  async markAllRead(userId: string) {
    const { count } = await this.prisma.notification.updateMany({
      where: { userId, readAt: null },
      data: { readAt: new Date() },
    });
    return { updated: count };
  }

  /** Live feed for one user's open tabs, with a heartbeat to keep proxies from closing it. */
  stream(userId: string): Observable<NotificationStreamEvent> {
    const mine$ = this.events$.pipe(
      filter((event) => event.userId === userId),
      map((event): NotificationStreamEvent => ({
        type: 'notification',
        data: event.notification,
      })),
    );
    const heartbeat$ = interval(HEARTBEAT_MS).pipe(
      map((): NotificationStreamEvent => ({
        type: 'ping',
        data: { at: new Date().toISOString() },
      })),
    );
    return merge(mine$, heartbeat$);
  }

  onModuleDestroy() {
    this.events$.complete();
  }

  private async email(userIds: string[], input: NotificationInput) {
    const users = await this.prisma.user.findMany({
      where: { id: { in: userIds }, isActive: true },
      select: { email: true },
    });
    const clientUrl = (
      process.env.CLIENT_URL?.split(',')[0] ?? 'http://localhost:5173'
    )
      .trim()
      .replace(/\/$/, '');
    const url = input.link ? `${clientUrl}${input.link}` : clientUrl;
    const options = EMAIL_OPTIONS[input.type];
    await Promise.all(
      users.map((user) =>
        this.mail.sendNotificationEmail(
          user.email,
          input.title,
          input.body ?? '',
          url,
          ...(options ? [options] : []),
        ),
      ),
    );
  }
}

/** Subject prefix, lead-in sentence and button label for each emailed event. */
export const EMAIL_OPTIONS: Record<string, NotificationEmailOptions> = {
  ROLE_REQUESTED: {
    category: 'Action required',
    intro: 'A new user signed up and is waiting for a role.',
    cta: 'Review role requests',
  },
  ROLE_REQUEST_APPROVED: {
    category: 'Account update',
    intro: 'Your account has been approved.',
    cta: 'Open my dashboard',
  },
  LEAVE_REQUESTED: {
    category: 'Action required',
    intro: 'A leave request is waiting for your review.',
    cta: 'Review leave request',
  },
  LEAVE_DECIDED: {
    category: 'Leave update',
    intro: 'There is an update on your leave request.',
    cta: 'View my leave',
  },
  PAYSLIP_PUBLISHED: {
    category: 'Payroll',
    intro:
      'Your payslip has been published. You can view and download it securely from your account.',
    cta: 'View payslip',
  },
  DOCUMENT_EXPIRING: {
    category: 'Reminder',
    intro: 'One of the documents on your record needs your attention.',
    cta: 'Update document',
  },
  BANK_DETAILS_DECIDED: {
    category: 'Bank details update',
    intro: 'Your request to change your bank details has been reviewed.',
    cta: 'View bank details',
    note: 'If you did not request this change, please contact HR immediately.',
  },
  EXIT_DECIDED: {
    category: 'Resignation update',
    intro: 'There is an update on your resignation.',
    cta: 'View resignation',
  },
};
