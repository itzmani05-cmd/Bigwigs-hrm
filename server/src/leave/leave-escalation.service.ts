import {
  Injectable,
  Logger,
  OnApplicationBootstrap,
  OnModuleDestroy,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import {
  NotificationType,
  personName,
} from '../notifications/notification-events.service';
import { NotificationsService } from '../notifications/notifications.service';

const DAY_MS = 24 * 60 * 60 * 1000;
const INITIAL_DELAY_MS = 90_000;
/** A pending request this old gets a reminder even if its dates are far off. */
const STALE_AFTER_DAYS = 2;
const ESCALATION_ROLES = ['Admin', 'Super Admin'];

const dayKey = (date: Date) => date.toISOString().slice(0, 10);

/** True once a pending request's first day has arrived without a decision. */
export const isLeaveOverdue = (startDate: Date, now = new Date()) =>
  dayKey(startDate) <= dayKey(now);

/**
 * Once a day, chases leave requests nobody has decided:
 *  - reminder: starts within a day, or has waited more than two days — to everyone who can approve;
 *  - escalation: the first day has arrived — to Admins / Super Admins, and the employee is told.
 * Nothing is rejected or approved automatically; silence is not a decision.
 * Each person hears about each request once per kind of notice.
 */
@Injectable()
export class LeaveEscalationService
  implements OnApplicationBootstrap, OnModuleDestroy
{
  private readonly logger = new Logger(LeaveEscalationService.name);
  private kickoff?: NodeJS.Timeout;
  private interval?: NodeJS.Timeout;

  constructor(
    private readonly prisma: PrismaService,
    private readonly notifications: NotificationsService,
  ) {}

  onApplicationBootstrap() {
    if (process.env.NODE_ENV === 'test') return;
    const run = () => {
      void this.check().catch((error: unknown) =>
        this.logger.error(`Leave escalation check failed: ${String(error)}`),
      );
    };
    this.kickoff = setTimeout(run, INITIAL_DELAY_MS);
    this.interval = setInterval(run, DAY_MS);
    this.kickoff.unref();
    this.interval.unref();
  }

  onModuleDestroy() {
    if (this.kickoff) clearTimeout(this.kickoff);
    if (this.interval) clearInterval(this.interval);
  }

  /** Returns how many requests produced at least one new notification. */
  async check(now = new Date()): Promise<number> {
    const today = new Date(`${dayKey(now)}T00:00:00.000Z`);
    const tomorrow = new Date(today.getTime() + DAY_MS);
    const staleBefore = new Date(now.getTime() - STALE_AFTER_DAYS * DAY_MS);

    const pending = await this.prisma.leaveRequest.findMany({
      where: {
        status: 'PENDING',
        employee: { employmentStatus: { in: ['ACTIVE', 'ON_LEAVE'] } },
        OR: [
          { startDate: { lte: tomorrow } },
          { appliedAt: { lte: staleBefore } },
        ],
      },
      select: {
        id: true,
        startDate: true,
        endDate: true,
        employee: {
          select: {
            userId: true,
            firstName: true,
            lastName: true,
            displayName: true,
          },
        },
        leaveType: { select: { name: true } },
      },
    });
    if (pending.length === 0) return 0;

    const approvers = await this.notifications.usersWithPermission(
      'leave-requests:approve',
    );
    const admins = await this.escalationUsers();

    let notified = 0;
    for (const request of pending) {
      const who = personName(request.employee);
      const dates =
        dayKey(request.startDate) === dayKey(request.endDate)
          ? dayKey(request.startDate)
          : `${dayKey(request.startDate)} to ${dayKey(request.endDate)}`;
      const summary = `${request.leaveType.name} · ${dates}`;
      const overdue = isLeaveOverdue(request.startDate, now);

      const sent = overdue
        ? await Promise.all([
            ...admins.map((userId) =>
              this.once(userId, NotificationType.LEAVE_ESCALATED, request.id, {
                title: `Overdue: ${who}'s leave request was never decided`,
                body: `${summary}. The leave has started and still needs a decision.`,
                link: '/leave/approvals',
              }),
            ),
            ...approvers.map((userId) =>
              this.once(userId, NotificationType.LEAVE_OVERDUE, request.id, {
                title: `Overdue: ${who}'s leave request`,
                body: `${summary}. Approve or reject it so attendance and payroll are correct.`,
                link: '/leave/approvals',
              }),
            ),
            this.once(
              request.employee.userId,
              NotificationType.LEAVE_OVERDUE,
              request.id,
              {
                title: 'Your leave request has not been decided yet',
                body: `${summary}. We have escalated it to an administrator.`,
                link: '/leave',
              },
            ),
          ])
        : await Promise.all(
            approvers.map((userId) =>
              this.once(userId, NotificationType.LEAVE_REMINDER, request.id, {
                title: `Reminder: ${who}'s leave request is waiting`,
                body: `${summary}. Please approve or reject it.`,
                link: '/leave/approvals',
              }),
            ),
          );
      if (sent.some(Boolean)) notified += 1;
    }
    return notified;
  }

  private async escalationUsers(): Promise<string[]> {
    const users = await this.prisma.user.findMany({
      where: {
        isActive: true,
        userRoles: {
          some: {
            revokedAt: null,
            role: { isActive: true, name: { in: ESCALATION_ROLES } },
          },
        },
      },
      select: { id: true },
    });
    return users.map((user) => user.id);
  }

  private async once(
    userId: string,
    type: string,
    requestId: string,
    input: { title: string; body: string; link: string },
  ) {
    if (await this.notifications.alreadyNotified(userId, type, requestId)) {
      return false;
    }
    await this.notifications.notify([userId], {
      type,
      entityType: 'LeaveRequest',
      entityId: requestId,
      ...input,
    });
    return true;
  }
}
