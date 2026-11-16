import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  Prisma,
  ShiftChangeStatus,
  ShiftChangeType,
} from '../../generated/prisma/client';
import { getCompanyTimeZone, toDateKey } from '../common/timezone.util';
import { NotificationsService } from '../notifications/notifications.service';
import { PrismaService } from '../prisma/prisma.service';
import { RbacService } from '../rbac/rbac.service';
import type { CreateShiftRequestDto } from './dto/shift-planner.dto';
import { ShiftAssignmentsService } from './shift-assignments.service';

/**
 * Who can approve shift requests besides the reporting manager. HR holds
 * `attendance:correct` but not `shifts:update` in the default roles, so
 * either one counts.
 */
const APPROVER_PERMISSIONS = ['shifts:update', 'attendance:correct'];
const canApproveAny = (keys: Set<string>) =>
  APPROVER_PERMISSIONS.some((key) => keys.has(key));
const MAX_SWAP_DAYS = 31;
const DAY_MS = 86_400_000;

const dbDate = (key: string) => new Date(`${key}T00:00:00.000Z`);
const dateKey = (date: Date) => date.toISOString().slice(0, 10);

const PERSON = {
  id: true,
  userId: true,
  employeeCode: true,
  firstName: true,
  lastName: true,
  displayName: true,
  reportingManager: { select: { id: true, userId: true } },
} satisfies Prisma.EmployeeSelect;

const INCLUDE = {
  requester: { select: PERSON },
  partner: { select: PERSON },
  shift: { select: { id: true, name: true, code: true } },
} satisfies Prisma.ShiftChangeRequestInclude;

type RequestRow = Prisma.ShiftChangeRequestGetPayload<{
  include: typeof INCLUDE;
}>;

const nameOf = (p: {
  displayName: string | null;
  firstName: string;
  lastName: string | null;
}) => p.displayName || [p.firstName, p.lastName].filter(Boolean).join(' ');

const period = (from: string, to: string | null) =>
  to ? `${from} to ${to}` : `from ${from}`;

/**
 * Shift change requests: an employee asks to move to another shift, or to
 * swap with a colleague (who must agree first). A manager (or anyone who can
 * manage shifts) approves; only approval changes the schedule.
 */
@Injectable()
export class ShiftRequestsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly rbac: RbacService,
    private readonly assignments: ShiftAssignmentsService,
    private readonly notifications: NotificationsService,
  ) {}

  async create(userId: string, dto: CreateShiftRequestDto) {
    const me = await this.requireEmployee(userId);
    const from = dto.effectiveFrom.slice(0, 10);
    const to = dto.effectiveTo ? dto.effectiveTo.slice(0, 10) : null;
    if (from < this.today()) {
      throw new BadRequestException('The start date cannot be in the past');
    }
    if (to && to < from) {
      throw new BadRequestException(
        'The end date cannot be before the start date',
      );
    }

    let shiftId: string | null = null;
    let partnerId: string | null = null;

    if (dto.type === ShiftChangeType.CHANGE) {
      if (!dto.shiftId) throw new BadRequestException('Choose a shift');
      const shift = await this.prisma.shift.findUnique({
        where: { id: dto.shiftId },
      });
      if (!shift?.isActive) {
        throw new BadRequestException('That shift is not available');
      }
      shiftId = shift.id;
    } else {
      if (!dto.partnerEmployeeId) {
        throw new BadRequestException('Choose who to swap with');
      }
      if (dto.partnerEmployeeId === me.id) {
        throw new BadRequestException('You cannot swap with yourself');
      }
      if (!to) throw new BadRequestException('A swap needs an end date');
      const days = (dbDate(to).getTime() - dbDate(from).getTime()) / DAY_MS + 1;
      if (days > MAX_SWAP_DAYS) {
        throw new BadRequestException(
          `A swap can cover at most ${MAX_SWAP_DAYS} days`,
        );
      }
      const partner = await this.prisma.employee.findUnique({
        where: { id: dto.partnerEmployeeId },
        select: { id: true, employmentStatus: true },
      });
      if (!partner || partner.employmentStatus !== 'ACTIVE') {
        throw new BadRequestException('That colleague is not available');
      }
      partnerId = partner.id;
      // Fail early when the trade would not make sense.
      await this.swapShifts(me.id, partner.id, from, to);
    }

    const created = await this.prisma.shiftChangeRequest.create({
      data: {
        type: dto.type,
        status:
          dto.type === ShiftChangeType.SWAP
            ? ShiftChangeStatus.PENDING_PARTNER
            : ShiftChangeStatus.PENDING_APPROVAL,
        requesterId: me.id,
        partnerId,
        shiftId,
        effectiveFrom: dbDate(from),
        effectiveTo: to ? dbDate(to) : null,
        reason: dto.reason?.trim() || null,
      },
      include: INCLUDE,
    });

    if (created.status === ShiftChangeStatus.PENDING_PARTNER) {
      await this.notify([created.partner?.userId], created, {
        title: 'Shift swap request',
        body: `${nameOf(created.requester)} asks to swap shifts ${period(from, to)}.`,
      });
    } else {
      await this.notifyApprovers(created);
    }
    return this.view(created, userId, new Set());
  }

  /** Shifts anyone may ask for (employees do not hold `shifts:read`). */
  activeShifts() {
    return this.prisma.shift.findMany({
      where: { isActive: true },
      orderBy: { name: 'asc' },
      select: {
        id: true,
        name: true,
        code: true,
        startTime: true,
        endTime: true,
        isOvernight: true,
      },
    });
  }

  /** Colleagues the user could swap with: same department, or same manager. */
  async colleagues(userId: string) {
    const me = await this.prisma.employee.findUnique({
      where: { userId },
      select: { id: true, departmentId: true, reportingManagerId: true },
    });
    if (!me) return [];
    const scope = [
      ...(me.departmentId ? [{ departmentId: me.departmentId }] : []),
      ...(me.reportingManagerId
        ? [{ reportingManagerId: me.reportingManagerId }]
        : []),
    ];
    if (!scope.length) return [];
    const rows = await this.prisma.employee.findMany({
      where: {
        id: { not: me.id },
        employmentStatus: 'ACTIVE',
        OR: scope,
      },
      orderBy: { firstName: 'asc' },
      take: 300,
      select: {
        id: true,
        employeeCode: true,
        firstName: true,
        lastName: true,
        displayName: true,
      },
    });
    return rows.map((row) => ({
      id: row.id,
      employeeCode: row.employeeCode,
      name: nameOf(row),
    }));
  }

  /** Requests the user made or was asked to swap into, newest first. */
  async listMine(userId: string) {
    const me = await this.requireEmployee(userId);
    const rows = await this.prisma.shiftChangeRequest.findMany({
      where: { OR: [{ requesterId: me.id }, { partnerId: me.id }] },
      orderBy: { createdAt: 'desc' },
      take: 100,
      include: INCLUDE,
    });
    const keys = await this.rbac.getUserPermissionKeys(userId);
    return rows.map((row) => this.view(row, userId, keys));
  }

  /** Requests waiting on this user's decision. */
  async listForApproval(userId: string) {
    const keys = await this.rbac.getUserPermissionKeys(userId);
    if (!canApproveAny(keys)) return [];

    const rows = await this.prisma.shiftChangeRequest.findMany({
      where: { status: ShiftChangeStatus.PENDING_APPROVAL },
      orderBy: { createdAt: 'asc' },
      take: 100,
      include: INCLUDE,
    });
    return rows
      .filter((row) => this.canDecide(row, userId, keys))
      .map((row) => this.view(row, userId, keys));
  }

  async respondAsPartner(userId: string, id: string, accept: boolean) {
    const me = await this.requireEmployee(userId);
    const row = await this.get(id);
    if (row.partnerId !== me.id) {
      throw new ForbiddenException('This request is not addressed to you');
    }
    if (row.status !== ShiftChangeStatus.PENDING_PARTNER) {
      throw new ConflictException('This request is no longer waiting on you');
    }

    const claimed = await this.prisma.shiftChangeRequest.updateMany({
      where: { id, status: ShiftChangeStatus.PENDING_PARTNER },
      data: {
        status: accept
          ? ShiftChangeStatus.PENDING_APPROVAL
          : ShiftChangeStatus.REJECTED,
        partnerRespondedAt: new Date(),
        decisionNote: accept ? undefined : 'Declined by the colleague',
      },
    });
    if (claimed.count === 0) {
      throw new ConflictException('This request is no longer waiting on you');
    }
    const updated = await this.get(id);

    if (accept) {
      await this.notify([updated.requester.userId], updated, {
        title: 'Swap accepted',
        body: `${nameOf(me)} agreed to swap. It now needs manager approval.`,
      });
      await this.notifyApprovers(updated);
    } else {
      await this.notify([updated.requester.userId], updated, {
        title: 'Swap declined',
        body: `${nameOf(me)} declined to swap shifts ${period(dateKey(updated.effectiveFrom), updated.effectiveTo ? dateKey(updated.effectiveTo) : null)}.`,
      });
    }
    return this.view(updated, userId, new Set());
  }

  async decide(
    userId: string,
    id: string,
    approve: boolean,
    note: string | undefined,
  ) {
    const row = await this.get(id);
    const keys = await this.rbac.getUserPermissionKeys(userId);
    if (!this.canDecide(row, userId, keys)) {
      throw new ForbiddenException('Only HR can decide shift requests');
    }
    if (row.status !== ShiftChangeStatus.PENDING_APPROVAL) {
      throw new ConflictException(
        'This request is no longer waiting for approval',
      );
    }

    const from = dateKey(row.effectiveFrom);
    const to = row.effectiveTo ? dateKey(row.effectiveTo) : null;

    // Claim the decision first, atomically: of several simultaneous decisions
    // on one request exactly one gets through, so the schedule can never be
    // changed by an "approval" that another approver turned into a rejection.
    const claimed = await this.prisma.shiftChangeRequest.updateMany({
      where: { id, status: ShiftChangeStatus.PENDING_APPROVAL },
      data: {
        status: approve
          ? ShiftChangeStatus.APPROVED
          : ShiftChangeStatus.REJECTED,
        decidedBy: userId,
        decidedAt: new Date(),
        decisionNote: note?.trim() || null,
      },
    });
    if (claimed.count === 0) {
      throw new ConflictException(
        'This request is no longer waiting for approval',
      );
    }

    if (approve) {
      try {
        await this.apply(row, from, to, userId);
      } catch (error) {
        // The schedule could not take the change: put the request back so it
        // can be retried or rejected, rather than leaving it "approved".
        await this.prisma.shiftChangeRequest.update({
          where: { id },
          data: {
            status: ShiftChangeStatus.PENDING_APPROVAL,
            decidedBy: null,
            decidedAt: null,
            decisionNote: null,
          },
        });
        throw error;
      }
    }

    const updated = await this.get(id);

    const recipients = [updated.requester.userId, updated.partner?.userId];
    await this.notify(recipients, updated, {
      title: approve ? 'Shift request approved' : 'Shift request rejected',
      body: `${
        updated.type === ShiftChangeType.SWAP ? 'The swap' : 'The shift change'
      } ${period(from, to)} was ${approve ? 'approved' : 'rejected'}${
        note?.trim() ? `: ${note.trim()}` : '.'
      }`,
    });
    return this.view(updated, userId, keys);
  }

  async cancel(userId: string, id: string) {
    const me = await this.requireEmployee(userId);
    const row = await this.get(id);
    if (row.requesterId !== me.id) {
      throw new ForbiddenException('You can only cancel your own requests');
    }
    if (
      row.status !== ShiftChangeStatus.PENDING_PARTNER &&
      row.status !== ShiftChangeStatus.PENDING_APPROVAL
    ) {
      throw new ConflictException('This request has already been decided');
    }
    const claimed = await this.prisma.shiftChangeRequest.updateMany({
      where: {
        id,
        status: {
          in: [
            ShiftChangeStatus.PENDING_PARTNER,
            ShiftChangeStatus.PENDING_APPROVAL,
          ],
        },
      },
      data: { status: ShiftChangeStatus.CANCELLED },
    });
    if (claimed.count === 0) {
      throw new ConflictException('This request has already been decided');
    }
    const updated = await this.get(id);
    return this.view(updated, userId, new Set());
  }

  /** Writes the approved change into the schedule, all or nothing. */
  private async apply(
    row: RequestRow,
    from: string,
    to: string | null,
    approverUserId: string,
  ) {
    const reason =
      row.type === ShiftChangeType.SWAP
        ? `Swap with ${nameOf(row.partner!)}`
        : (row.reason ?? 'Approved shift change request');

    if (row.type === ShiftChangeType.CHANGE) {
      await this.assignments.assign(
        row.requesterId,
        {
          shiftId: row.shiftId!,
          effectiveFrom: from,
          effectiveTo: to,
          reason,
        },
        approverUserId,
        { notify: false },
      );
      return;
    }

    const { requesterShift, partnerShift } = await this.swapShifts(
      row.requesterId,
      row.partnerId!,
      from,
      to!,
    );
    await this.assignments.runTogether(async (tx) => {
      await this.assignments.assignWithin(
        tx,
        row.requesterId,
        {
          shiftId: partnerShift.id,
          effectiveFrom: from,
          effectiveTo: to,
          reason,
        },
        approverUserId,
      );
      await this.assignments.assignWithin(
        tx,
        row.partnerId!,
        {
          shiftId: requesterShift.id,
          effectiveFrom: from,
          effectiveTo: to,
          reason: `Swap with ${nameOf(row.requester)}`,
        },
        approverUserId,
      );
    });
    await this.assignments.syncCurrent(row.requesterId);
    await this.assignments.syncCurrent(row.partnerId!);
  }

  /** Both people's shifts for the period; they must differ and each stay constant. */
  private async swapShifts(
    requesterId: string,
    partnerId: string,
    from: string,
    to: string,
  ) {
    const [requesterShift, partnerShift] = await Promise.all([
      this.assignments.uniformShift(requesterId, from, to),
      this.assignments.uniformShift(partnerId, from, to),
    ]);
    if (requesterShift.id === partnerShift.id) {
      throw new BadRequestException(
        'You are both on the same shift for those dates, so there is nothing to swap',
      );
    }
    return { requesterShift, partnerShift };
  }

  private canDecide(row: RequestRow, userId: string, keys: Set<string>) {
    // Nobody approves a request they are part of.
    if (row.requester.userId === userId || row.partner?.userId === userId) {
      return false;
    }
    return canApproveAny(keys);
  }

  private view(row: RequestRow, userId: string, keys: Set<string>) {
    return {
      id: row.id,
      type: row.type,
      status: row.status,
      requester: {
        id: row.requester.id,
        name: nameOf(row.requester),
        employeeCode: row.requester.employeeCode,
      },
      partner: row.partner
        ? {
            id: row.partner.id,
            name: nameOf(row.partner),
            employeeCode: row.partner.employeeCode,
          }
        : null,
      shift: row.shift,
      effectiveFrom: dateKey(row.effectiveFrom),
      effectiveTo: row.effectiveTo ? dateKey(row.effectiveTo) : null,
      reason: row.reason,
      decisionNote: row.decisionNote,
      createdAt: row.createdAt,
      decidedAt: row.decidedAt,
      isMine: row.requester.userId === userId,
      awaitingMyAnswer:
        row.status === ShiftChangeStatus.PENDING_PARTNER &&
        row.partner?.userId === userId,
      canDecide:
        row.status === ShiftChangeStatus.PENDING_APPROVAL &&
        this.canDecide(row, userId, keys),
      canCancel:
        row.requester.userId === userId &&
        (row.status === ShiftChangeStatus.PENDING_PARTNER ||
          row.status === ShiftChangeStatus.PENDING_APPROVAL),
    };
  }

  private async notifyApprovers(row: RequestRow) {
    const hr = (
      await Promise.all(
        APPROVER_PERMISSIONS.map((key) =>
          this.notifications.usersWithPermission(key),
        ),
      )
    ).flat();
    const from = dateKey(row.effectiveFrom);
    const to = row.effectiveTo ? dateKey(row.effectiveTo) : null;
    await this.notify(hr, row, {
      title: 'Shift request needs approval',
      body:
        row.type === ShiftChangeType.SWAP
          ? `${nameOf(row.requester)} and ${nameOf(row.partner!)} want to swap shifts ${period(from, to)}.`
          : `${nameOf(row.requester)} asks for ${row.shift?.name ?? 'a different shift'} ${period(from, to)}.`,
    });
  }

  private async notify(
    userIds: Array<string | null | undefined>,
    row: RequestRow,
    message: { title: string; body: string },
  ) {
    await this.notifications.notify(userIds, {
      type: 'SHIFT_REQUEST',
      title: message.title,
      body: message.body,
      link: '/attendance/shifts',
      entityType: 'ShiftChangeRequest',
      entityId: row.id,
    });
  }

  private async get(id: string) {
    const row = await this.prisma.shiftChangeRequest.findUnique({
      where: { id },
      include: INCLUDE,
    });
    if (!row) throw new NotFoundException('Shift request not found');
    return row;
  }

  private async requireEmployee(userId: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { userId },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        displayName: true,
      },
    });
    if (!employee) {
      throw new ForbiddenException(
        'Your account is not linked to an employee profile',
      );
    }
    return employee;
  }

  private today() {
    return toDateKey(new Date(), getCompanyTimeZone());
  }
}
