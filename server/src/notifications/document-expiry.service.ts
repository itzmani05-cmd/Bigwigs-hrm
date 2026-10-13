import {
  Injectable,
  Logger,
  OnApplicationBootstrap,
  OnModuleDestroy,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationType, personName } from './notification-events.service';
import { NotificationsService } from './notifications.service';

const DAY_MS = 24 * 60 * 60 * 1000;
export const EXPIRY_WARNING_DAYS = 30;
const INITIAL_DELAY_MS = 60_000;

/**
 * Once a day, warns the employee and HR about documents expiring within 30
 * days (or already expired). Each person hears about each document once.
 */
@Injectable()
export class DocumentExpiryService
  implements OnApplicationBootstrap, OnModuleDestroy
{
  private readonly logger = new Logger(DocumentExpiryService.name);
  private kickoff?: NodeJS.Timeout;
  private interval?: NodeJS.Timeout;

  constructor(
    private readonly prisma: PrismaService,
    private readonly notifications: NotificationsService,
  ) {}

  onApplicationBootstrap() {
    if (process.env.NODE_ENV === 'test') return;
    const run = () => {
      void this.checkExpiring().catch((error: unknown) =>
        this.logger.error(`Document expiry check failed: ${String(error)}`),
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

  /** Returns how many documents produced at least one new notification. */
  async checkExpiring(now = new Date()): Promise<number> {
    const documents = await this.prisma.employeeDocument.findMany({
      where: {
        expiresAt: {
          not: null,
          lte: new Date(now.getTime() + EXPIRY_WARNING_DAYS * DAY_MS),
        },
        employee: { employmentStatus: { in: ['ACTIVE', 'ON_LEAVE'] } },
      },
      select: {
        id: true,
        documentName: true,
        expiresAt: true,
        employee: {
          select: {
            id: true,
            userId: true,
            firstName: true,
            lastName: true,
            displayName: true,
          },
        },
      },
    });
    if (documents.length === 0) return 0;

    const hr = await this.notifications.usersWithPermission(
      'employee-documents:verify',
    );
    let notified = 0;
    for (const document of documents) {
      const expiresAt = document.expiresAt!;
      const expired = expiresAt.getTime() < now.getTime();
      const when = expiresAt.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
      });
      const status = expired ? `expired on ${when}` : `expires on ${when}`;
      const { employee } = document;

      const sent = await Promise.all([
        this.notifyOnce(employee.userId, document.id, {
          title: `Your document "${document.documentName}" ${status}`,
          body: 'Upload a renewed copy so your records stay up to date.',
          link: '/settings',
          email: true,
        }),
        ...hr
          .filter((userId) => userId !== employee.userId)
          .map((userId) =>
            this.notifyOnce(userId, document.id, {
              title: `${personName(employee)}'s "${document.documentName}" ${status}`,
              link: `/employees/${employee.id}`,
            }),
          ),
      ]);
      if (sent.some(Boolean)) notified += 1;
    }
    return notified;
  }

  private async notifyOnce(
    userId: string,
    documentId: string,
    input: { title: string; body?: string; link: string; email?: boolean },
  ) {
    if (
      await this.notifications.alreadyNotified(
        userId,
        NotificationType.DOCUMENT_EXPIRING,
        documentId,
      )
    ) {
      return false;
    }
    await this.notifications.notify([userId], {
      type: NotificationType.DOCUMENT_EXPIRING,
      entityType: 'EmployeeDocument',
      entityId: documentId,
      ...input,
    });
    return true;
  }
}
