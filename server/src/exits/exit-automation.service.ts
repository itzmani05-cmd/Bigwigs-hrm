import {
  Injectable,
  Logger,
  OnApplicationBootstrap,
  OnModuleDestroy,
} from '@nestjs/common';
import { AuditService } from '../audit/audit.service';
import { NotificationType } from '../notifications/notification-events.service';
import { NotificationsService } from '../notifications/notifications.service';
import { PrismaService } from '../prisma/prisma.service';
import { ExitTasksService, type ExitTask } from './exit-tasks.service';
import { ExitsService, EXIT_MANAGE_PERMISSION } from './exits.service';

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;
const INITIAL_DELAY_MS = 90_000;

/** Steps due within this many days (or overdue) are chased. */
const reminderDays = () =>
  Number.parseInt(process.env.EXIT_REMINDER_DAYS ?? '', 10) || 3;

const utcDay = (value: Date) =>
  new Date(
    Date.UTC(value.getUTCFullYear(), value.getUTCMonth(), value.getUTCDate()),
  );

const formatDay = (date: Date) =>
  date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });

/**
 * Hourly: chases the owners of pending offboarding steps as the last working
 * day nears, and on the day itself revokes access per the security policy.
 * Anything that goes wrong is raised to HR instead of failing silently.
 */
@Injectable()
export class ExitAutomationService
  implements OnApplicationBootstrap, OnModuleDestroy
{
  private readonly logger = new Logger(ExitAutomationService.name);
  private kickoff?: NodeJS.Timeout;
  private interval?: NodeJS.Timeout;

  constructor(
    private readonly prisma: PrismaService,
    private readonly exits: ExitsService,
    private readonly tasks: ExitTasksService,
    private readonly notifications: NotificationsService,
    private readonly audit: AuditService,
  ) {}

  onApplicationBootstrap() {
    if (process.env.NODE_ENV === 'test') return;
    const run = () => {
      void this.run().catch((error: unknown) =>
        this.logger.error(`Exit automation failed: ${String(error)}`),
      );
    };
    this.kickoff = setTimeout(run, INITIAL_DELAY_MS);
    this.interval = setInterval(run, HOUR_MS);
    this.kickoff.unref();
    this.interval.unref();
  }

  onModuleDestroy() {
    if (this.kickoff) clearTimeout(this.kickoff);
    if (this.interval) clearInterval(this.interval);
  }

  async run(now = new Date()) {
    // Revoke first so the reminders below reflect the fresh state.
    const revoked = await this.revokeDueAccess(now);
    const reminded = await this.sendReminders(now);
    return { revoked, reminded };
  }

  // --- Step 3: last working day -----------------------------------------------

  /** Returns how many people lost access in this run. */
  async revokeDueAccess(now = new Date()): Promise<number> {
    const due = await this.prisma.employeeExit.findMany({
      where: { status: 'NOTICE_PERIOD', approvedLastDay: { lte: utcDay(now) } },
      select: {
        id: true,
        approvedLastDay: true,
        employee: {
          select: {
            firstName: true,
            lastName: true,
            displayName: true,
          },
        },
      },
    });

    let revoked = 0;
    for (const exit of due) {
      const name =
        exit.employee.displayName ||
        [exit.employee.firstName, exit.employee.lastName]
          .filter(Boolean)
          .join(' ');
      try {
        const { blockedBy } = await this.exits.autoRevokeAccess(exit.id, now);
        if (blockedBy.length > 0) {
          await this.alertHr(
            exit.id,
            `Access for ${name} was not revoked`,
            `Last working day was ${formatDay(exit.approvedLastDay!)}. Waiting on: ${blockedBy.join('; ')}.`,
          );
        } else {
          revoked += 1;
        }
      } catch (error) {
        this.logger.error(`Auto-revoke failed for exit ${exit.id}: ${error}`);
        await this.audit.log({
          action: 'EXIT_AUTO_REVOKE_FAILED',
          entityType: 'EmployeeExit',
          entityId: exit.id,
          metadata: { error: String(error) },
        });
        await this.alertHr(
          exit.id,
          `Automatic access removal failed for ${name}`,
          'Revoke access manually from the exit page.',
        );
      }
    }
    return revoked;
  }

  // --- Step 2: reminders ------------------------------------------------------

  /** Returns how many notifications were sent. */
  async sendReminders(now = new Date()): Promise<number> {
    const today = utcDay(now);
    const horizon = new Date(today.getTime() + reminderDays() * DAY_MS);
    const open = await this.tasks.openTasks();
    const chase = open.filter(
      (task) =>
        task.dueDate &&
        task.dueDate <= horizon &&
        // The system does this one itself on the last working day.
        task.autoCheckKey !== 'ACCESS_REVOKED',
    );

    let sent = 0;
    for (const task of chase) {
      const overdue = task.dueDate! < today;
      const type = overdue
        ? NotificationType.EXIT_TASK_OVERDUE
        : NotificationType.EXIT_TASK_DUE;
      const recipients = await this.tasks.recipients(task);
      const already = await this.notifications.alreadyNotifiedMany(
        recipients.map((userId) => ({ userId, entityId: task.itemId })),
        type,
      );
      const fresh = recipients.filter(
        (userId) => !already.has(`${userId}:${task.itemId}`),
      );
      if (fresh.length === 0) continue;

      await this.notifications.notify(fresh, {
        type,
        title: this.reminderTitle(task, overdue),
        body: `Last working day: ${task.exit.lastWorkingDay ? formatDay(task.exit.lastWorkingDay) : 'to be confirmed'}.`,
        link: '/exit-tasks',
        entityType: 'EmployeeChecklistItem',
        entityId: task.itemId,
        email: overdue,
      });
      sent += fresh.length;
    }
    return sent;
  }

  private reminderTitle(task: ExitTask, overdue: boolean) {
    const when = overdue
      ? `overdue since ${formatDay(task.dueDate!)}`
      : `due ${formatDay(task.dueDate!)}`;
    return `${task.exit.employeeName}'s exit: "${task.title}" is ${when}`;
  }

  // --- Alerts -----------------------------------------------------------------

  private async alertHr(exitId: string, title: string, body: string) {
    const hr = await this.notifications.usersWithPermission(
      EXIT_MANAGE_PERMISSION,
    );
    const already = await this.notifications.alreadyNotifiedMany(
      hr.map((userId) => ({ userId, entityId: exitId })),
      NotificationType.EXIT_AUTOMATION_ALERT,
    );
    const fresh = hr.filter((userId) => !already.has(`${userId}:${exitId}`));
    await this.notifications.notify(fresh, {
      type: NotificationType.EXIT_AUTOMATION_ALERT,
      title,
      body,
      link: '/offboarding',
      entityType: 'EmployeeExit',
      entityId: exitId,
      email: true,
    });
  }
}
