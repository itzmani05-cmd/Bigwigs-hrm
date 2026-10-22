import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from './notifications.service';

export const NotificationType = {
  LEAVE_REQUESTED: 'LEAVE_REQUESTED',
  LEAVE_DECIDED: 'LEAVE_DECIDED',
  PAYSLIP_PUBLISHED: 'PAYSLIP_PUBLISHED',
  PAYMENT_FAILED: 'PAYMENT_FAILED',
  TAX_DECLARATION_REVIEWED: 'TAX_DECLARATION_REVIEWED',
  TASK_ASSIGNED: 'TASK_ASSIGNED',
  TASK_COMMENTED: 'TASK_COMMENTED',
  CHAT_MENTION: 'CHAT_MENTION',
  DOCUMENT_VERIFIED: 'DOCUMENT_VERIFIED',
  DOCUMENT_EXPIRING: 'DOCUMENT_EXPIRING',
  ASSET_REQUESTED: 'ASSET_REQUESTED',
  ASSET_REQUEST_DECIDED: 'ASSET_REQUEST_DECIDED',
  EXIT_SUBMITTED: 'EXIT_SUBMITTED',
  EXIT_DECIDED: 'EXIT_DECIDED',
  EXIT_HANDOVER: 'EXIT_HANDOVER',
  EXIT_TASK_DUE: 'EXIT_TASK_DUE',
  EXIT_TASK_OVERDUE: 'EXIT_TASK_OVERDUE',
  EXIT_AUTOMATION_ALERT: 'EXIT_AUTOMATION_ALERT',
  BANK_DETAILS_REQUESTED: 'BANK_DETAILS_REQUESTED',
  BANK_DETAILS_DECIDED: 'BANK_DETAILS_DECIDED',
} as const;

interface PersonName {
  firstName: string;
  lastName: string | null;
  displayName: string | null;
}

export const personName = (person: PersonName) =>
  person.displayName ||
  [person.firstName, person.lastName].filter(Boolean).join(' ');

/** "10 Oct" — dates here are calendar days stored at UTC midnight. */
const day = (date: Date) =>
  date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });

const dayRange = (start: Date, end: Date) =>
  start.getTime() === end.getTime()
    ? day(start)
    : `${day(start)} – ${day(end)}`;

const preview = (text: string, max = 140) =>
  text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/** Lower-cased name with spaces, dots, dashes and underscores removed. */
const mentionKey = (value: string) =>
  value.toLowerCase().replace(/[\s._-]/g, '');

/**
 * Turns domain events into notifications: who should hear about it and what
 * it says. Every method is fire-and-forget (callers `void` it) and swallows
 * its own errors, so it can never break the action that triggered it.
 */
@Injectable()
export class NotificationEventsService {
  private readonly logger = new Logger(NotificationEventsService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly notifications: NotificationsService,
  ) {}

  // --- Leave -----------------------------------------------------------------

  /** To the applicant's reporting manager, or everyone who can approve leave if there is none. */
  leaveRequested(leaveRequestId: string) {
    return this.safely('leaveRequested', async () => {
      const request = await this.prisma.leaveRequest.findUnique({
        where: { id: leaveRequestId },
        include: {
          leaveType: { select: { name: true } },
          employee: {
            select: {
              userId: true,
              firstName: true,
              lastName: true,
              displayName: true,
              reportingManager: { select: { userId: true } },
            },
          },
        },
      });
      if (!request) return;
      const approvers = request.employee.reportingManager
        ? [request.employee.reportingManager.userId]
        : await this.notifications.usersWithPermission(
            'leave-requests:approve',
          );
      const days = Number(request.durationDays);
      await this.notifications.notify(
        approvers.filter((id) => id !== request.employee.userId),
        {
          type: NotificationType.LEAVE_REQUESTED,
          title: `Leave request from ${personName(request.employee)}`,
          body: `${request.leaveType.name} · ${dayRange(request.startDate, request.endDate)} (${days} day${days === 1 ? '' : 's'})`,
          link: '/leave/approvals',
          entityType: 'LeaveRequest',
          entityId: request.id,
          email: true,
        },
      );
    });
  }

  leaveDecided(
    leaveRequestId: string,
    decision: 'APPROVED' | 'REJECTED' | 'SENT_BACK',
    comments?: string,
  ) {
    return this.safely('leaveDecided', async () => {
      const request = await this.prisma.leaveRequest.findUnique({
        where: { id: leaveRequestId },
        include: {
          leaveType: { select: { name: true } },
          employee: { select: { userId: true } },
        },
      });
      if (!request) return;
      const verb = {
        APPROVED: 'approved',
        REJECTED: 'rejected',
        SENT_BACK: 'sent back for changes',
      }[decision];
      const summary = `${request.leaveType.name} · ${dayRange(request.startDate, request.endDate)}`;
      await this.notifications.notify([request.employee.userId], {
        type: NotificationType.LEAVE_DECIDED,
        title: `Your leave request was ${verb}`,
        body: comments?.trim() ? `${summary} — "${comments.trim()}"` : summary,
        link: '/leave',
        entityType: 'LeaveRequest',
        entityId: request.id,
        email: true,
      });
    });
  }

  // --- Payroll ---------------------------------------------------------------

  /** Each employee whose payslip in the run is published and who hasn't been told yet. */
  payslipsPublished(payrollRunId: string) {
    return this.safely('payslipsPublished', async () => {
      const payslips = await this.prisma.payslip.findMany({
        where: {
          status: 'PUBLISHED',
          payrollItem: { payrollRunId },
        },
        select: {
          id: true,
          payrollItem: {
            select: {
              employee: { select: { userId: true } },
              payrollRun: { select: { payrollMonth: true, payrollYear: true } },
            },
          },
        },
      });
      const notified = await this.notifications.alreadyNotifiedMany(
        payslips.map((p) => ({
          userId: p.payrollItem.employee.userId,
          entityId: p.id,
        })),
        NotificationType.PAYSLIP_PUBLISHED,
      );
      for (const payslip of payslips) {
        const userId = payslip.payrollItem.employee.userId;
        if (notified.has(`${userId}:${payslip.id}`)) continue;
        const { payrollMonth, payrollYear } = payslip.payrollItem.payrollRun;
        await this.notifications.notify([userId], {
          type: NotificationType.PAYSLIP_PUBLISHED,
          title: `Your payslip for ${MONTHS[payrollMonth - 1]} ${payrollYear} is ready`,
          link: '/payroll',
          entityType: 'Payslip',
          entityId: payslip.id,
          email: true,
        });
      }
    });
  }

  paymentFailed(paymentId: string, reason: string) {
    return this.safely('paymentFailed', async () => {
      const payment = await this.prisma.payrollPayment.findUnique({
        where: { id: paymentId },
        select: {
          id: true,
          payrollItem: {
            select: {
              employee: { select: { userId: true } },
              payrollRun: { select: { payrollMonth: true, payrollYear: true } },
            },
          },
        },
      });
      if (!payment) return;
      const { payrollMonth, payrollYear } = payment.payrollItem.payrollRun;
      await this.notifications.notify([payment.payrollItem.employee.userId], {
        type: NotificationType.PAYMENT_FAILED,
        title: `Your ${MONTHS[payrollMonth - 1]} ${payrollYear} salary payment failed`,
        body: `${reason}. HR will retry it — check your bank details are correct.`,
        link: '/payroll',
        entityType: 'PayrollPayment',
        entityId: payment.id,
      });
    });
  }

  taxDeclarationReviewed(
    declarationId: string,
    decision: 'VERIFIED' | 'REJECTED',
    reason?: string,
  ) {
    return this.safely('taxDeclarationReviewed', async () => {
      const declaration = await this.prisma.taxDeclaration.findUnique({
        where: { id: declarationId },
        select: {
          id: true,
          financialYear: true,
          employee: { select: { userId: true } },
        },
      });
      if (!declaration) return;
      await this.notifications.notify([declaration.employee.userId], {
        type: NotificationType.TAX_DECLARATION_REVIEWED,
        title: `Your FY ${declaration.financialYear} tax declaration was ${decision === 'VERIFIED' ? 'verified' : 'rejected'}`,
        body: decision === 'REJECTED' && reason ? reason : null,
        link: '/payroll',
        entityType: 'TaxDeclaration',
        entityId: declaration.id,
      });
    });
  }

  // --- Tasks -----------------------------------------------------------------

  taskAssigned(taskId: string, employeeId: string, actorUserId: string) {
    return this.safely('taskAssigned', async () => {
      const [task, employee] = await Promise.all([
        this.prisma.task.findUnique({
          where: { id: taskId },
          select: {
            id: true,
            title: true,
            projectId: true,
            project: { select: { name: true } },
          },
        }),
        this.prisma.employee.findUnique({
          where: { id: employeeId },
          select: { userId: true },
        }),
      ]);
      if (!task || !employee || employee.userId === actorUserId) return;
      await this.notifications.notify([employee.userId], {
        type: NotificationType.TASK_ASSIGNED,
        title: `You were assigned "${preview(task.title, 120)}"`,
        body: task.project.name,
        link: `/projects/${task.projectId}?task=${task.id}`,
        entityType: 'Task',
        entityId: task.id,
      });
    });
  }

  /** To the task's assignees and its creator, except whoever wrote the comment. */
  taskCommented(taskId: string, authorUserId: string, body: string) {
    return this.safely('taskCommented', async () => {
      const task = await this.prisma.task.findUnique({
        where: { id: taskId },
        select: {
          id: true,
          title: true,
          projectId: true,
          createdBy: true,
          assignees: { select: { employee: { select: { userId: true } } } },
        },
      });
      if (!task) return;
      const author = await this.prisma.employee.findUnique({
        where: { userId: authorUserId },
        select: { firstName: true, lastName: true, displayName: true },
      });
      const recipients = [
        task.createdBy,
        ...task.assignees.map((assignee) => assignee.employee.userId),
      ].filter((id) => id !== authorUserId);
      await this.notifications.notify(recipients, {
        type: NotificationType.TASK_COMMENTED,
        title: `${author ? personName(author) : 'Someone'} commented on "${preview(task.title, 100)}"`,
        body: preview(body),
        link: `/projects/${task.projectId}?task=${task.id}`,
        entityType: 'Task',
        entityId: task.id,
      });
    });
  }

  // --- Chat ------------------------------------------------------------------

  /**
   * `@priya`, `@priyaraman` or `@priya.raman` mentions someone who can see the
   * channel (everyone for company chat, project members for project chat).
   */
  chatMessageSent(
    channelId: string,
    messageId: string,
    authorUserId: string,
    body: string,
  ) {
    return this.safely('chatMessageSent', async () => {
      const tokens = new Set(
        [...body.matchAll(/@([A-Za-z][\w.-]{1,60})/g)].map((match) =>
          mentionKey(match[1]),
        ),
      );
      if (tokens.size === 0) return;

      const channel = await this.prisma.chatChannel.findUnique({
        where: { id: channelId },
        select: { type: true, projectId: true, name: true },
      });
      if (!channel) return;

      const candidates = await this.prisma.employee.findMany({
        where: {
          user: { isActive: true },
          ...(channel.type === 'PROJECT' && channel.projectId
            ? {
                OR: [
                  {
                    projectMemberships: {
                      some: { projectId: channel.projectId, isActive: true },
                    },
                  },
                  { ownedProjects: { some: { id: channel.projectId } } },
                ],
              }
            : {}),
        },
        select: {
          userId: true,
          firstName: true,
          lastName: true,
          displayName: true,
          user: { select: { email: true } },
        },
      });

      const mentioned = candidates.filter((person) => {
        const keys = [
          person.firstName,
          `${person.firstName}${person.lastName ?? ''}`,
          person.displayName ?? '',
          person.user.email.split('@')[0],
        ]
          .filter(Boolean)
          .map(mentionKey);
        return keys.some((key) => tokens.has(key));
      });
      if (mentioned.length === 0) return;

      const author = await this.prisma.employee.findUnique({
        where: { userId: authorUserId },
        select: { firstName: true, lastName: true, displayName: true },
      });
      await this.notifications.notify(
        mentioned
          .map((person) => person.userId)
          .filter((id) => id !== authorUserId),
        {
          type: NotificationType.CHAT_MENTION,
          title: `${author ? personName(author) : 'Someone'} mentioned you in ${channel.type === 'COMPANY' ? 'company chat' : channel.name}`,
          body: preview(body),
          link:
            channel.type === 'PROJECT' && channel.projectId
              ? `/projects/${channel.projectId}?tab=chat`
              : '/chat',
          entityType: 'ChatMessage',
          entityId: messageId,
        },
      );
    });
  }

  // --- Documents -------------------------------------------------------------

  documentVerified(documentId: string) {
    return this.safely('documentVerified', async () => {
      const document = await this.prisma.employeeDocument.findUnique({
        where: { id: documentId },
        select: {
          id: true,
          documentName: true,
          employee: { select: { userId: true } },
        },
      });
      if (!document) return;
      await this.notifications.notify([document.employee.userId], {
        type: NotificationType.DOCUMENT_VERIFIED,
        title: `Your document "${preview(document.documentName, 120)}" was verified`,
        link: '/settings',
        entityType: 'EmployeeDocument',
        entityId: document.id,
      });
    });
  }

  // --- Bank details ----------------------------------------------------------

  bankDetailsRequested(requestId: string) {
    return this.safely('bankDetailsRequested', async () => {
      const request = await this.prisma.bankDetailChangeRequest.findUnique({
        where: { id: requestId },
        select: {
          id: true,
          requestedById: true,
          employeeId: true,
          employee: {
            select: {
              firstName: true,
              lastName: true,
              displayName: true,
            },
          },
        },
      });
      if (!request) return;
      const approvers = await this.notifications.usersWithPermission(
        'employee-bank-details:approve',
      );
      // Never ask someone to approve their own change.
      await this.notifications.notify(
        approvers.filter((id) => id !== request.requestedById),
        {
          type: NotificationType.BANK_DETAILS_REQUESTED,
          title: `Bank details change from ${personName(request.employee)}`,
          body: 'Review and approve before the next payroll run.',
          link: `/employees/${request.employeeId}`,
          entityType: 'BankDetailChangeRequest',
          entityId: request.id,
        },
      );
    });
  }

  bankDetailsDecided(requestId: string) {
    return this.safely('bankDetailsDecided', async () => {
      const request = await this.prisma.bankDetailChangeRequest.findUnique({
        where: { id: requestId },
        select: {
          id: true,
          status: true,
          decisionNote: true,
          employee: { select: { userId: true } },
        },
      });
      if (!request || request.status === 'PENDING') return;
      const approved = request.status === 'APPROVED';
      await this.notifications.notify([request.employee.userId], {
        type: NotificationType.BANK_DETAILS_DECIDED,
        title: approved
          ? 'Your bank details change was approved'
          : 'Your bank details change was not approved',
        body: request.decisionNote ? preview(request.decisionNote) : undefined,
        link: '/settings',
        entityType: 'BankDetailChangeRequest',
        entityId: request.id,
        email: true,
      });
    });
  }

  // --- Asset requests --------------------------------------------------------

  assetRequested(assetRequestId: string) {
    return this.safely('assetRequested', async () => {
      const request = await this.prisma.assetRequest.findUnique({
        where: { id: assetRequestId },
        select: {
          id: true,
          requestType: true,
          employee: {
            select: {
              userId: true,
              firstName: true,
              lastName: true,
              displayName: true,
            },
          },
        },
      });
      if (!request) return;
      const reviewers = await this.notifications.usersWithPermission(
        'asset-requests:review',
      );
      await this.notifications.notify(
        reviewers.filter((id) => id !== request.employee.userId),
        {
          type: NotificationType.ASSET_REQUESTED,
          title: `New asset request from ${personName(request.employee)}`,
          body: request.requestType
            .replace(/_/g, ' ')
            .toLowerCase()
            .replace(/^\w/, (c) => c.toUpperCase()),
          link: '/assets',
          entityType: 'AssetRequest',
          entityId: request.id,
        },
      );
    });
  }

  assetRequestDecided(
    assetRequestId: string,
    decision: 'APPROVED' | 'REJECTED',
    comments?: string,
  ) {
    return this.safely('assetRequestDecided', async () => {
      const request = await this.prisma.assetRequest.findUnique({
        where: { id: assetRequestId },
        select: { id: true, employee: { select: { userId: true } } },
      });
      if (!request) return;
      await this.notifications.notify([request.employee.userId], {
        type: NotificationType.ASSET_REQUEST_DECIDED,
        title: `Your asset request was ${decision === 'APPROVED' ? 'approved' : 'rejected'}`,
        body: comments?.trim() || null,
        link: '/my-assets',
        entityType: 'AssetRequest',
        entityId: request.id,
      });
    });
  }

  // --- Exits -----------------------------------------------------------------

  private exitWithPeople(exitId: string) {
    return this.prisma.employeeExit.findUnique({
      where: { id: exitId },
      include: {
        employee: {
          select: {
            userId: true,
            firstName: true,
            lastName: true,
            displayName: true,
            reportingManager: { select: { userId: true } },
          },
        },
      },
    });
  }

  /** To the reporting manager, and to HR when there is no manager to sign off. */
  exitSubmitted(exitId: string) {
    return this.safely('exitSubmitted', async () => {
      const exit = await this.exitWithPeople(exitId);
      if (!exit) return;
      const manager = exit.employee.reportingManager?.userId;
      const recipients = manager
        ? [manager]
        : await this.notifications.usersWithPermission('exit:manage');
      await this.notifications.notify(
        recipients.filter((id) => id !== exit.employee.userId),
        {
          type: NotificationType.EXIT_SUBMITTED,
          title: `${personName(exit.employee)} has submitted a resignation`,
          body: `Last working day requested: ${day(exit.requestedLastDay)}`,
          link: manager ? '/exit' : '/offboarding',
          entityType: 'EmployeeExit',
          entityId: exit.id,
        },
      );
    });
  }

  /** The manager has signed off; HR gives the final approval. */
  exitManagerApproved(exitId: string) {
    return this.safely('exitManagerApproved', async () => {
      const exit = await this.exitWithPeople(exitId);
      if (!exit) return;
      await this.notifications.notify(
        await this.notifications.usersWithPermission('exit:manage'),
        {
          type: NotificationType.EXIT_SUBMITTED,
          title: `${personName(exit.employee)}'s resignation needs approval`,
          body: 'Their manager has approved it.',
          link: '/offboarding',
          entityType: 'EmployeeExit',
          entityId: exit.id,
        },
      );
    });
  }

  exitDecided(exitId: string, decision: 'approved' | 'rejected' | 'withdrawn') {
    return this.safely('exitDecided', async () => {
      const exit = await this.exitWithPeople(exitId);
      if (!exit) return;
      if (decision === 'withdrawn') {
        await this.notifications.notify(
          [
            exit.employee.reportingManager?.userId,
            ...(await this.notifications.usersWithPermission('exit:manage')),
          ].filter((id) => id !== exit.employee.userId),
          {
            type: NotificationType.EXIT_DECIDED,
            title: `${personName(exit.employee)} withdrew their resignation`,
            link: '/offboarding',
            entityType: 'EmployeeExit',
            entityId: exit.id,
          },
        );
        return;
      }
      const approved = decision === 'approved';
      await this.notifications.notify([exit.employee.userId], {
        type: NotificationType.EXIT_DECIDED,
        title: approved
          ? 'Your resignation was approved'
          : 'Your resignation was not approved',
        body: approved
          ? exit.approvedLastDay
            ? `Your last working day is ${day(exit.approvedLastDay)}.`
            : undefined
          : (exit.decisionNote ?? undefined),
        link: '/exit',
        entityType: 'EmployeeExit',
        entityId: exit.id,
        email: true,
      });
    });
  }

  private async safely(event: string, run: () => Promise<void>) {
    try {
      await run();
    } catch (error) {
      this.logger.error(`Notification for ${event} failed: ${String(error)}`);
    }
  }
}
