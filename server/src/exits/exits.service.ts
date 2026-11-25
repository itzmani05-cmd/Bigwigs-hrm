import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { ExitStatus, Prisma } from '../../generated/prisma/client';
import { AuditService } from '../audit/audit.service';
import { ChecklistsService } from '../checklists/checklists.service';
import { NotificationEventsService } from '../notifications/notification-events.service';
import { PrismaService } from '../prisma/prisma.service';
import { RbacService } from '../rbac/rbac.service';
import { companyTodayKey } from '../common/timezone.util';
import type {
  ApproveExitDto,
  CreateExitDto,
  QueryExitsDto,
} from './dto/exit.dto';

export const EXIT_MANAGE_PERMISSION = 'exit:manage';

const DEFAULT_NOTICE_DAYS = 30;
const DAY_MS = 24 * 60 * 60 * 1000;

/** Statuses in which the person is still leaving (the exit is not over). */
const OPEN_STATUSES: ExitStatus[] = [
  'SUBMITTED',
  'MANAGER_APPROVED',
  'NOTICE_PERIOD',
  'CLEARED',
];

const EXIT_INCLUDE = {
  employee: {
    select: {
      id: true,
      userId: true,
      employeeCode: true,
      firstName: true,
      lastName: true,
      displayName: true,
      reportingManagerId: true,
      department: { select: { name: true } },
      designation: { select: { name: true } },
      reportingManager: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          displayName: true,
        },
      },
    },
  },
} satisfies Prisma.EmployeeExitInclude;

type ExitRow = Prisma.EmployeeExitGetPayload<{ include: typeof EXIT_INCLUDE }>;

const fullName = (p: {
  firstName: string;
  lastName: string | null;
  displayName: string | null;
}) => p.displayName || [p.firstName, p.lastName].filter(Boolean).join(' ');

const utcDay = (value: Date | string) => {
  const d = new Date(value);
  return new Date(
    Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()),
  );
};
const addDays = (date: Date, days: number) =>
  new Date(date.getTime() + days * DAY_MS);

/** From this UTC hour on the last working day access is removed (default 13:00 UTC, 18:30 IST). */
const revokeAfterUtcHour = () => {
  const hour = Number.parseInt(
    process.env.EXIT_REVOKE_AFTER_UTC_HOUR ?? '',
    10,
  );
  return hour >= 0 && hour <= 23 ? hour : 13;
};

const noticeDefault = () =>
  Number.parseInt(process.env.NOTICE_PERIOD_DAYS ?? '', 10) ||
  DEFAULT_NOTICE_DAYS;

const toExit = (row: ExitRow) => {
  const { employee, ...exit } = row;
  return {
    ...exit,
    employee: {
      id: employee.id,
      employeeCode: employee.employeeCode,
      name: fullName(employee),
      department: employee.department?.name ?? null,
      designation: employee.designation?.name ?? null,
      reportingManager: employee.reportingManager
        ? {
            id: employee.reportingManager.id,
            name: fullName(employee.reportingManager),
          }
        : null,
    },
  };
};

@Injectable()
export class ExitsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly rbac: RbacService,
    private readonly audit: AuditService,
    private readonly checklists: ChecklistsService,
    private readonly notifications: NotificationEventsService,
  ) {}

  // --- Reading ---------------------------------------------------------------

  async list(query: QueryExitsDto) {
    const rows = await this.prisma.employeeExit.findMany({
      where: { status: query.status },
      include: EXIT_INCLUDE,
      orderBy: { submittedAt: 'desc' },
      take: 200,
    });
    return rows.map(toExit);
  }

  /** The signed-in person's most recent exit, if any. */
  async mine(userId: string) {
    const me = await this.requireEmployee(userId);
    const row = await this.prisma.employeeExit.findFirst({
      where: { employeeId: me.id },
      include: EXIT_INCLUDE,
      orderBy: { submittedAt: 'desc' },
    });
    return row ? this.detail(row) : null;
  }

  /** Exits of the people reporting to the signed-in manager. */
  async team(userId: string) {
    const me = await this.prisma.employee.findUnique({
      where: { userId },
      select: { id: true },
    });
    if (!me) return [];
    const rows = await this.prisma.employeeExit.findMany({
      where: { employee: { reportingManagerId: me.id } },
      include: EXIT_INCLUDE,
      orderBy: { submittedAt: 'desc' },
      take: 100,
    });
    return rows.map(toExit);
  }

  async get(id: string, userId: string) {
    const row = await this.findOrThrow(id);
    await this.assertCanView(row, userId);
    return this.detail(row);
  }

  // --- Submitting ------------------------------------------------------------

  async submit(dto: CreateExitDto, userId: string) {
    const recordingForOther = Boolean(dto.employeeId);
    const canManage = await this.canManage(userId);
    if (
      (recordingForOther || (dto.type && dto.type !== 'RESIGNATION')) &&
      !canManage
    ) {
      throw new ForbiddenException(
        'Only HR can record an exit for someone else',
      );
    }

    const me = await this.prisma.employee.findUnique({
      where: { userId },
      select: { id: true },
    });
    const employeeId = dto.employeeId ?? me?.id;
    if (!employeeId) {
      throw new BadRequestException('Your account has no employee profile');
    }

    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
      select: { id: true, employmentStatus: true },
    });
    if (!employee) throw new NotFoundException('Employee not found');
    if (
      employee.employmentStatus !== 'ACTIVE' &&
      employee.employmentStatus !== 'ON_LEAVE'
    ) {
      throw new BadRequestException('This employee is no longer active');
    }

    const today = utcDay(companyTodayKey());
    const noticeDays = noticeDefault();
    const requestedLastDay = dto.requestedLastDay
      ? utcDay(dto.requestedLastDay)
      : addDays(today, noticeDays);
    if (requestedLastDay < today) {
      throw new BadRequestException(
        'The last working day cannot be in the past',
      );
    }

    // "One open exit per employee" is check-then-insert; do both under a
    // per-employee lock so simultaneous submissions cannot all pass the check.
    const row = await this.prisma.$transaction(async (tx) => {
      await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${`exit:${employeeId}`}))`;
      const open = await tx.employeeExit.findFirst({
        where: { employeeId, status: { in: OPEN_STATUSES } },
        select: { id: true },
      });
      if (open) {
        throw new ConflictException('An exit is already in progress');
      }
      return tx.employeeExit.create({
        data: {
          employeeId,
          type: dto.type ?? 'RESIGNATION',
          reason: dto.reason,
          submittedBy: userId,
          noticeDays,
          requestedLastDay,
        },
        include: EXIT_INCLUDE,
      });
    });

    await this.audit.log({
      actorId: userId,
      action: 'EXIT_SUBMITTED',
      entityType: 'EmployeeExit',
      entityId: row.id,
      metadata: { employeeId, type: row.type },
    });
    void this.notifications.exitSubmitted(row.id);
    return toExit(row);
  }

  // --- Deciding --------------------------------------------------------------

  /** First step of the chain: the employee's reporting manager signs off. */
  async managerApprove(id: string, userId: string) {
    const row = await this.findOrThrow(id);
    const me = await this.requireEmployee(userId);
    if (row.employee.reportingManagerId !== me.id) {
      throw new ForbiddenException('Only the reporting manager can do this');
    }
    await this.transition(id, ['SUBMITTED'], {
      status: 'MANAGER_APPROVED',
      managerApprovedBy: userId,
      managerApprovedAt: new Date(),
    });
    await this.audit.log({
      actorId: userId,
      action: 'EXIT_MANAGER_APPROVED',
      entityType: 'EmployeeExit',
      entityId: id,
    });
    void this.notifications.exitManagerApproved(id);
    return this.reload(id);
  }

  /**
   * Final approval by HR. Normally follows the manager's sign-off, but HR can
   * approve straight from SUBMITTED so an absent manager never blocks an exit.
   */
  async approve(id: string, dto: ApproveExitDto, userId: string) {
    const row = await this.findOrThrow(id);
    if (row.status !== 'SUBMITTED' && row.status !== 'MANAGER_APPROVED') {
      throw new ConflictException('This exit is not waiting for approval');
    }

    const today = utcDay(companyTodayKey());
    const noticeDays = dto.noticeDays ?? row.noticeDays;
    const lastDay = dto.lastWorkingDay
      ? utcDay(dto.lastWorkingDay)
      : row.requestedLastDay;
    if (lastDay < today) {
      throw new BadRequestException(
        'The last working day cannot be in the past',
      );
    }

    // The checklist goes first and is idempotent, so a retry after a failure
    // further down never leaves an approved exit without one.
    await this.checklists.ensure(row.employeeId, 'OFFBOARDING', lastDay);

    await this.prisma.$transaction(async (tx) => {
      const moved = await tx.employeeExit.updateMany({
        where: { id, status: { in: ['SUBMITTED', 'MANAGER_APPROVED'] } },
        data: {
          status: 'NOTICE_PERIOD',
          approvedBy: userId,
          approvedAt: new Date(),
          approvedLastDay: lastDay,
          noticeDays,
        },
      });
      if (moved.count === 0) {
        throw new ConflictException('This exit is not waiting for approval');
      }
      await tx.employee.update({
        where: { id: row.employeeId },
        data: { exitDate: lastDay, updatedBy: userId },
      });
    });

    await this.audit.log({
      actorId: userId,
      action: 'EXIT_APPROVED',
      entityType: 'EmployeeExit',
      entityId: id,
      metadata: {
        employeeId: row.employeeId,
        lastWorkingDay: lastDay.toISOString().slice(0, 10),
        managerApproved: row.status === 'MANAGER_APPROVED',
      },
    });
    void this.notifications.exitDecided(id, 'approved');
    return this.detail(await this.findOrThrow(id));
  }

  /** Moves the last working day of an exit that is already in its notice period. */
  async changeLastDay(id: string, lastWorkingDay: string, userId: string) {
    const row = await this.findOrThrow(id);
    if (row.status !== 'NOTICE_PERIOD') {
      throw new ConflictException(
        'The last working day can only be changed during the notice period',
      );
    }
    const lastDay = utcDay(lastWorkingDay);
    if (lastDay < utcDay(companyTodayKey())) {
      throw new BadRequestException(
        'The last working day cannot be in the past',
      );
    }

    await this.prisma.$transaction(async (tx) => {
      const moved = await tx.employeeExit.updateMany({
        where: { id, status: 'NOTICE_PERIOD' },
        data: { approvedLastDay: lastDay },
      });
      if (moved.count === 0) {
        throw new ConflictException(
          'This exit is no longer in its notice period',
        );
      }
      await tx.employee.update({
        where: { id: row.employeeId },
        data: { exitDate: lastDay, updatedBy: userId },
      });
    });

    await this.audit.log({
      actorId: userId,
      action: 'EXIT_LAST_DAY_CHANGED',
      entityType: 'EmployeeExit',
      entityId: id,
      metadata: {
        employeeId: row.employeeId,
        from: row.approvedLastDay?.toISOString().slice(0, 10) ?? null,
        to: lastDay.toISOString().slice(0, 10),
      },
    });
    return this.detail(await this.findOrThrow(id));
  }

  async reject(id: string, note: string, userId: string) {
    const row = await this.findOrThrow(id);
    const me = await this.prisma.employee.findUnique({
      where: { userId },
      select: { id: true },
    });
    const isManager = me?.id === row.employee.reportingManagerId;
    if (!isManager && !(await this.canManage(userId))) {
      throw new ForbiddenException('You cannot reject this exit');
    }
    await this.transition(id, ['SUBMITTED', 'MANAGER_APPROVED'], {
      status: 'REJECTED',
      rejectedBy: userId,
      rejectedAt: new Date(),
      decisionNote: note,
    });
    await this.audit.log({
      actorId: userId,
      action: 'EXIT_REJECTED',
      entityType: 'EmployeeExit',
      entityId: id,
      metadata: { employeeId: row.employeeId },
    });
    void this.notifications.exitDecided(id, 'rejected');
    return this.reload(id);
  }

  async withdraw(id: string, userId: string) {
    const row = await this.findOrThrow(id);
    if (row.employee.userId !== userId && !(await this.canManage(userId))) {
      throw new ForbiddenException('You cannot withdraw this exit');
    }

    await this.prisma.$transaction(async (tx) => {
      const moved = await tx.employeeExit.updateMany({
        where: {
          id,
          status: { in: ['SUBMITTED', 'MANAGER_APPROVED', 'NOTICE_PERIOD'] },
        },
        data: { status: 'WITHDRAWN', withdrawnAt: new Date() },
      });
      if (moved.count === 0) {
        throw new ConflictException(
          'This exit can no longer be withdrawn, access may already be revoked',
        );
      }
      if (row.status === 'NOTICE_PERIOD') {
        await tx.employee.update({
          where: { id: row.employeeId },
          data: { exitDate: null, updatedBy: userId },
        });
      }
    });
    await this.checklists.cancel(row.employeeId, 'OFFBOARDING');

    await this.audit.log({
      actorId: userId,
      action: 'EXIT_WITHDRAWN',
      entityType: 'EmployeeExit',
      entityId: id,
      metadata: { employeeId: row.employeeId },
    });
    void this.notifications.exitDecided(id, 'withdrawn');
    return this.reload(id);
  }

  // --- Finishing -------------------------------------------------------------

  /**
   * One-click removal of system access. Blocked until every other required
   * checklist step is done, so nobody is locked out before handover finishes.
   */
  async revokeAccess(id: string, early: boolean, userId: string) {
    const row = await this.findOrThrow(id);
    if (row.status !== 'NOTICE_PERIOD') {
      throw new ConflictException(
        'Access can only be revoked once the exit is approved',
      );
    }
    if (row.employee.userId === userId) {
      throw new ForbiddenException('You cannot revoke your own access');
    }

    const today = utcDay(companyTodayKey());
    if (row.approvedLastDay && today < row.approvedLastDay && !early) {
      throw new BadRequestException(
        'The last working day has not arrived. Confirm to revoke access early.',
      );
    }

    // ACCESS_REVOKED and LETTERS_ISSUED can only happen after access is gone,
    // so they never gate it.
    const blockers = await this.openRequiredSteps(row.employeeId);
    if (blockers.length > 0) {
      throw new ConflictException(`Finish these first: ${blockers.join('; ')}`);
    }

    await this.applyRevoke(row, userId, { early });
    return this.detail(await this.findOrThrow(id));
  }

  /**
   * Run by the scheduler once the approved last working day is over (from
   * EXIT_REVOKE_AFTER_UTC_HOUR on that day). Security comes first, so by default access goes even if handover steps are open; set
   * EXIT_AUTO_REVOKE_POLICY=strict to wait for the checklist instead.
   * Returns the open required steps that blocked it (strict policy only).
   */
  async autoRevokeAccess(
    id: string,
    now = new Date(),
  ): Promise<{ blockedBy: string[] }> {
    const row = await this.findOrThrow(id);
    if (row.status !== 'NOTICE_PERIOD' || !row.approvedLastDay) {
      return { blockedBy: [] };
    }
    const today = utcDay(now);
    // The last working day is a working day: access stays until it is over.
    const dayIsOver =
      today > row.approvedLastDay ||
      (today.getTime() === row.approvedLastDay.getTime() &&
        now.getUTCHours() >= revokeAfterUtcHour());
    if (!dayIsOver) return { blockedBy: [] };

    const open = await this.openRequiredSteps(row.employeeId);
    if (open.length > 0 && process.env.EXIT_AUTO_REVOKE_POLICY === 'strict') {
      return { blockedBy: open };
    }

    await this.applyRevoke(row, null, { early: false, automatic: true, open });
    return { blockedBy: [] };
  }

  /** Required steps (other than those only possible afterwards) still open. */
  private async openRequiredSteps(employeeId: string) {
    const checklist = await this.checklists.get(employeeId, 'OFFBOARDING');
    return (
      checklist?.items
        .filter(
          (item) =>
            item.isRequired &&
            item.autoCheckKey !== 'ACCESS_REVOKED' &&
            item.autoCheckKey !== 'LETTERS_ISSUED' &&
            item.status !== 'DONE' &&
            item.status !== 'SKIPPED',
        )
        .map((item) => item.title) ?? []
    );
  }

  private async applyRevoke(
    row: ExitRow,
    userId: string | null,
    meta: { early: boolean; automatic?: boolean; open?: string[] },
  ) {
    const id = row.id;
    const today = utcDay(companyTodayKey());
    const now = new Date();
    await this.prisma.$transaction(async (tx) => {
      const moved = await tx.employeeExit.updateMany({
        where: { id, status: 'NOTICE_PERIOD' },
        data: {
          status: 'CLEARED',
          accessRevokedBy: userId,
          accessRevokedAt: now,
        },
      });
      if (moved.count === 0) {
        throw new ConflictException('Access was already revoked');
      }
      await tx.user.update({
        where: { id: row.employee.userId },
        data: { isActive: false },
      });
      await tx.employee.update({
        where: { id: row.employeeId },
        data: { employmentStatus: 'TERMINATED', updatedBy: userId },
      });
      await tx.authSession.updateMany({
        where: { userId: row.employee.userId, revokedAt: null },
        data: { revokedAt: now },
      });
      await tx.projectMember.updateMany({
        where: { employeeId: row.employeeId, isActive: true },
        data: { isActive: false, leftAt: today },
      });
      await tx.teamMember.updateMany({
        where: { employeeId: row.employeeId, isActive: true },
        data: { isActive: false, leftAt: today },
      });
    });

    await this.audit.log({
      actorId: userId,
      action: 'EXIT_ACCESS_REVOKED',
      entityType: 'EmployeeExit',
      entityId: id,
      metadata: {
        employeeId: row.employeeId,
        early: meta.early,
        ...(meta.automatic && {
          automatic: true,
          openStepsAtRevoke: meta.open ?? [],
        }),
      },
    });
  }

  async close(id: string, userId: string) {
    const row = await this.findOrThrow(id);
    if (row.status !== 'CLEARED') {
      throw new ConflictException('Revoke access before closing the exit');
    }
    const checklist = await this.checklists.get(row.employeeId, 'OFFBOARDING');
    if (checklist && checklist.status !== 'COMPLETED') {
      throw new ConflictException('The offboarding checklist is not complete');
    }
    await this.transition(id, ['CLEARED'], {
      status: 'CLOSED',
      closedBy: userId,
      closedAt: new Date(),
    });
    await this.audit.log({
      actorId: userId,
      action: 'EXIT_CLOSED',
      entityType: 'EmployeeExit',
      entityId: id,
      metadata: { employeeId: row.employeeId },
    });
    return this.detail(await this.findOrThrow(id));
  }

  // --- Helpers ---------------------------------------------------------------

  private async detail(row: ExitRow) {
    const checklist =
      row.status === 'REJECTED' || row.status === 'SUBMITTED'
        ? null
        : await this.checklists.get(row.employeeId, 'OFFBOARDING');
    return {
      ...toExit(row),
      checklist:
        checklist && checklist.status !== 'CANCELLED' ? checklist : null,
    };
  }

  private async reload(id: string) {
    return toExit(await this.findOrThrow(id));
  }

  private async transition(
    id: string,
    from: ExitStatus[],
    data: Prisma.EmployeeExitUpdateManyMutationInput,
  ) {
    const moved = await this.prisma.employeeExit.updateMany({
      where: { id, status: { in: from } },
      data,
    });
    if (moved.count === 0) {
      throw new ConflictException('This exit has already moved on');
    }
  }

  private async findOrThrow(id: string) {
    const row = await this.prisma.employeeExit.findUnique({
      where: { id },
      include: EXIT_INCLUDE,
    });
    if (!row) throw new NotFoundException('Exit not found');
    return row;
  }

  private async requireEmployee(userId: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { userId },
      select: { id: true },
    });
    if (!employee) {
      throw new BadRequestException('Your account has no employee profile');
    }
    return employee;
  }

  private async canManage(userId: string) {
    const keys = await this.rbac.getUserPermissionKeys(userId);
    return keys.has(EXIT_MANAGE_PERMISSION);
  }

  private async assertCanView(row: ExitRow, userId: string) {
    if (row.employee.userId === userId) return;
    if (await this.canManage(userId)) return;
    const me = await this.prisma.employee.findUnique({
      where: { userId },
      select: { id: true },
    });
    if (me && me.id === row.employee.reportingManagerId) return;
    throw new ForbiddenException('You cannot view this exit');
  }
}
