import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  AttendanceStatus,
  LeaveStatus,
  Prisma,
  type Shift,
} from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import {
  combineDateAndTimeInZone,
  getCompanyTimeZone,
  addDaysToDateKey,
  resolveAttendanceDay,
  shiftEndInstant,
  toDateKey,
} from '../common/timezone.util';
import {
  ATTENDANCE_READ_ALL_PERMISSION,
  AttendanceAccessService,
} from './attendance-access.service';
import { ShiftAssignmentsService } from '../shift-assignments/shift-assignments.service';
import type { CorrectAttendanceDto } from './dto/correct-attendance.dto';
import type { DailySummaryQueryDto } from './dto/daily-summary.dto';
import type { MarkAttendanceDto } from './dto/mark-attendance.dto';
import type { QueryAttendanceDto } from './dto/query-attendance.dto';
import {
  ReportPeriod,
  type AttendanceReportQueryDto,
} from './dto/attendance-report.dto';

/**
 * Days of an approved leave that fall inside [from, to] (YYYY-MM-DD keys).
 * A single half-day request counts 0.5; a half-day start/end of a longer
 * request takes 0.5 off that edge day when the edge is inside the range.
 */
function leaveDaysInRange(
  leave: {
    startDate: Date;
    endDate: Date;
    isHalfDay: boolean;
    startHalfDay: boolean;
    endHalfDay: boolean;
  },
  from: string,
  to: string,
): number {
  const startKey = leave.startDate.toISOString().slice(0, 10);
  const endKey = leave.endDate.toISOString().slice(0, 10);
  if (leave.isHalfDay) return startKey >= from && startKey <= to ? 0.5 : 0;
  const lo = startKey > from ? startKey : from;
  const hi = endKey < to ? endKey : to;
  if (lo > hi) return 0;
  const DAY = 86_400_000;
  let days =
    (Date.parse(`${hi}T00:00:00Z`) - Date.parse(`${lo}T00:00:00Z`)) / DAY + 1;
  if (leave.startHalfDay && startKey >= from) days -= 0.5;
  if (leave.endHalfDay && endKey <= to && endKey !== startKey) days -= 0.5;
  return days;
}

/** The employee details one report row is built from. */
const SUMMARY_EMPLOYEE_SELECT = {
  id: true,
  employeeCode: true,
  firstName: true,
  lastName: true,
  displayName: true,
  department: { select: { name: true } },
  shift: { select: { name: true } },
} satisfies Prisma.EmployeeSelect;

type SummaryEmployee = Prisma.EmployeeGetPayload<{
  select: typeof SUMMARY_EMPLOYEE_SELECT;
}>;

const emptySummaryRow = (emp: SummaryEmployee): AttendanceSummaryRow => ({
  employeeId: emp.id,
  employeeCode: emp.employeeCode,
  name:
    emp.displayName || [emp.firstName, emp.lastName].filter(Boolean).join(' '),
  department: emp.department?.name ?? null,
  shift: emp.shift?.name ?? null,
  present: 0,
  late: 0,
  earlyCheckout: 0,
  absent: 0,
  workMinutes: 0,
  breakMinutes: 0,
  lateMinutes: 0,
  permissionLeave: 0,
  halfDayPermission: 0,
  lopLeave: 0,
});

const ATTENDANCE_INCLUDE = {
  employee: {
    select: {
      id: true,
      employeeCode: true,
      firstName: true,
      lastName: true,
      displayName: true,
      profilePhotoUrl: true,
      departmentId: true,
      shiftId: true,
    },
  },
  correctedByUser: { select: { id: true, email: true } },
} as const;

/**
 * Filters attendance by the shift it was recorded under. Rows saved before
 * the shift was snapshotted (shiftId null) fall back to the employee's
 * current shift.
 */
const shiftFilter = (shiftId?: string) =>
  shiftId
    ? { OR: [{ shiftId }, { shiftId: null, employee: { shiftId } }] }
    : {};

export interface AttendanceSummaryRow {
  employeeId: string;
  employeeCode: string;
  name: string;
  department: string | null;
  shift: string | null;
  present: number;
  late: number;
  earlyCheckout: number;
  absent: number;
  workMinutes: number;
  breakMinutes: number;
  lateMinutes: number;
  permissionLeave: number;
  halfDayPermission: number;
  lopLeave: number;
}

@Injectable()
export class AttendanceService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly access: AttendanceAccessService,
    private readonly shifts: ShiftAssignmentsService,
  ) {}

  /**
   * Which attendance day an instant belongs to for this employee and the shift
   * they were assigned on that day (not the one they have now).
   */
  private async resolveDay(
    employeeId: string,
    instant: Date,
    timeZone: string,
  ) {
    const todayKey = toDateKey(instant, timeZone);
    const [yesterday, today] = await Promise.all([
      this.shifts.shiftOn(employeeId, addDaysToDateKey(todayKey, -1)),
      this.shifts.shiftOn(employeeId, todayKey),
    ]);
    return resolveAttendanceDay(instant, { yesterday, today }, timeZone);
  }

  async list(query: QueryAttendanceDto, userId: string) {
    const { employeeId: ownEmployeeId, isElevated } =
      await this.access.assertOwnOrElevated(
        userId,
        ATTENDANCE_READ_ALL_PERMISSION,
        query.employeeId,
      );

    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const search = query.search?.trim() || undefined;

    const where = {
      employeeId: isElevated ? query.employeeId : (ownEmployeeId ?? undefined),
      status: query.status,
      attendanceDate: this.dateRangeFilter(query.fromDate, query.toDate),
      ...shiftFilter(query.shiftId),
      employee:
        query.departmentId || query.teamId || search
          ? {
              departmentId: query.departmentId,
              teamMemberships: query.teamId
                ? { some: { teamId: query.teamId, isActive: true } }
                : undefined,
              OR: search
                ? [
                    {
                      firstName: {
                        contains: search,
                        mode: 'insensitive' as const,
                      },
                    },
                    {
                      lastName: {
                        contains: search,
                        mode: 'insensitive' as const,
                      },
                    },
                    {
                      displayName: {
                        contains: search,
                        mode: 'insensitive' as const,
                      },
                    },
                    {
                      employeeCode: {
                        contains: search,
                        mode: 'insensitive' as const,
                      },
                    },
                  ]
                : undefined,
            }
          : undefined,
    };

    const [items, total] = await this.prisma.$transaction([
      this.prisma.attendance.findMany({
        where,
        include: ATTENDANCE_INCLUDE,
        orderBy: { attendanceDate: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.attendance.count({ where }),
    ]);

    return { items, total, page, limit };
  }

  /**
   * Daily / weekly (Mon–Sun) / monthly attendance report: one summary row per
   * employee that has records (or permission / loss-of-pay leave) in the
   * period, plus company-wide totals.
   * Non-elevated callers only ever see their own row.
   */
  async report(query: AttendanceReportQueryDto, userId: string) {
    const { employeeId: ownEmployeeId, isElevated } =
      await this.access.assertOwnOrElevated(
        userId,
        ATTENDANCE_READ_ALL_PERMISSION,
        query.employeeId,
      );

    const anchorKey =
      query.date?.slice(0, 10) ?? toDateKey(new Date(), getCompanyTimeZone());
    const { from, to } = this.reportRange(query.period, anchorKey);

    const records = await this.prisma.attendance.findMany({
      where: {
        employeeId: isElevated
          ? query.employeeId
          : (ownEmployeeId ?? undefined),
        attendanceDate: { gte: new Date(from), lte: new Date(to) },
        ...shiftFilter(query.shiftId),
        employee: query.departmentId
          ? { departmentId: query.departmentId }
          : undefined,
      },
      select: {
        status: true,
        attendanceDate: true,
        lateMinutes: true,
        totalWorkMinutes: true,
        totalBreakMinutes: true,
        employee: { select: SUMMARY_EMPLOYEE_SELECT },
      },
    });

    const byEmployee = new Map<string, AttendanceSummaryRow>();
    const rowFor = (emp: (typeof records)[number]['employee']) => {
      let row = byEmployee.get(emp.id);
      if (!row) {
        row = emptySummaryRow(emp);
        byEmployee.set(emp.id, row);
      }
      return row;
    };
    const totals = {
      present: 0,
      late: 0,
      earlyCheckout: 0,
      absent: 0,
      workMinutes: 0,
      lateMinutes: 0,
      permissionLeave: 0,
      halfDayPermission: 0,
      lopLeave: 0,
    };
    for (const record of records) {
      const row = rowFor(record.employee);
      if (record.status === AttendanceStatus.PRESENT) row.present += 1;
      else if (record.status === AttendanceStatus.LATE) row.late += 1;
      else if (record.status === AttendanceStatus.EARLY_CHECKOUT)
        row.earlyCheckout += 1;
      else if (record.status === AttendanceStatus.ABSENT) row.absent += 1;
      row.workMinutes += record.totalWorkMinutes;
      row.breakMinutes += record.totalBreakMinutes;
      row.lateMinutes += record.lateMinutes;
    }

    // Approved leave in the period: for the people already in the report, and for
    // anyone else it covers, since a whole period on leave leaves no attendance.
    const leaves = await this.prisma.leaveRequest.findMany({
      where: {
        status: LeaveStatus.APPROVED,
        startDate: { lte: new Date(to) },
        endDate: { gte: new Date(from) },
        OR: [
          { employeeId: { in: [...byEmployee.keys()] } },
          {
            employeeId: isElevated
              ? query.employeeId
              : (ownEmployeeId ?? undefined),
            employee: {
              departmentId: query.departmentId,
              shiftId: query.shiftId,
            },
          },
        ],
      },
      select: {
        employeeId: true,
        startDate: true,
        endDate: true,
        isHalfDay: true,
        startHalfDay: true,
        endHalfDay: true,
        leaveType: { select: { name: true, code: true, isPaid: true } },
        employee: { select: SUMMARY_EMPLOYEE_SELECT },
      },
    });
    for (const leave of leaves) {
      const days = leaveDaysInRange(leave, from, to);
      if (days === 0) continue;
      const isPermission = /permission/i.test(
        `${leave.leaveType.name} ${leave.leaveType.code}`,
      );
      // Only permission and unpaid leave have a column; other paid leave alone
      // would add an all-zero row.
      const hasColumn = isPermission || !leave.leaveType.isPaid;
      const row = hasColumn
        ? rowFor(leave.employee)
        : byEmployee.get(leave.employeeId);
      if (!row) continue;
      // A day that was marked absent but is now covered by approved leave
      // (e.g. HR approved it after the date) is leave, not an absence.
      const leaveStart = leave.startDate.toISOString().slice(0, 10);
      const leaveEnd = leave.endDate.toISOString().slice(0, 10);
      if (!leave.isHalfDay) {
        for (const record of records) {
          if (
            record.employee.id !== leave.employeeId ||
            record.status !== AttendanceStatus.ABSENT
          )
            continue;
          const key = record.attendanceDate.toISOString().slice(0, 10);
          if (key < leaveStart || key > leaveEnd) continue;
          if (
            (key === leaveStart && leave.startHalfDay) ||
            (key === leaveEnd && leave.endHalfDay)
          )
            continue;
          row.absent = Math.max(row.absent - 1, 0);
        }
      }
      if (isPermission) {
        if (leave.isHalfDay) row.halfDayPermission += days;
        else row.permissionLeave += days;
      }
      if (!leave.leaveType.isPaid) row.lopLeave += days;
    }

    const rows = [...byEmployee.values()].sort((a, b) =>
      a.name.localeCompare(b.name),
    );
    for (const row of rows) {
      totals.present += row.present;
      totals.late += row.late;
      totals.earlyCheckout += row.earlyCheckout;
      totals.absent += row.absent;
      totals.workMinutes += row.workMinutes;
      totals.lateMinutes += row.lateMinutes;
      totals.permissionLeave += row.permissionLeave;
      totals.halfDayPermission += row.halfDayPermission;
      totals.lopLeave += row.lopLeave;
    }

    return {
      period: query.period,
      fromDate: from,
      toDate: to,
      employees: rows.length,
      totals,
      rows,
    };
  }

  /**
   * Per-day counts (checked in / late / absent) for a date range, aggregated
   * in the database so it stays exact however many employees there are.
   * Non-elevated callers only ever see their own days.
   */
  async dailySummary(query: DailySummaryQueryDto, userId: string) {
    const { employeeId: ownEmployeeId, isElevated } =
      await this.access.assertOwnOrElevated(
        userId,
        ATTENDANCE_READ_ALL_PERMISSION,
        query.employeeId,
      );

    const where = {
      employeeId: isElevated ? query.employeeId : (ownEmployeeId ?? undefined),
      attendanceDate: {
        gte: new Date(query.fromDate),
        lte: new Date(query.toDate),
      },
      ...shiftFilter(query.shiftId),
      employee: query.departmentId
        ? { departmentId: query.departmentId }
        : undefined,
    };

    const [checkedIn, byStatus] = await Promise.all([
      this.prisma.attendance.groupBy({
        by: ['attendanceDate'],
        where: { ...where, checkInAt: { not: null } },
        orderBy: { attendanceDate: 'asc' },
        _count: { _all: true },
      }),
      this.prisma.attendance.groupBy({
        by: ['attendanceDate', 'status'],
        where: {
          ...where,
          status: { in: [AttendanceStatus.LATE, AttendanceStatus.ABSENT] },
        },
        orderBy: { attendanceDate: 'asc' },
        _count: { _all: true },
      }),
    ]);

    const days = new Map<
      string,
      { date: string; checkedIn: number; late: number; absent: number }
    >();
    const day = (date: Date) => {
      const key = date.toISOString().slice(0, 10);
      let row = days.get(key);
      if (!row) {
        row = { date: key, checkedIn: 0, late: 0, absent: 0 };
        days.set(key, row);
      }
      return row;
    };
    for (const g of checkedIn) day(g.attendanceDate).checkedIn = g._count._all;
    for (const g of byStatus) {
      if (g.status === AttendanceStatus.LATE)
        day(g.attendanceDate).late = g._count._all;
      else day(g.attendanceDate).absent = g._count._all;
    }
    return {
      days: [...days.values()].sort((a, b) => a.date.localeCompare(b.date)),
    };
  }

  private reportRange(period: ReportPeriod, anchorKey: string) {
    const anchor = new Date(`${anchorKey}T00:00:00.000Z`);
    const key = (d: Date) => d.toISOString().slice(0, 10);
    if (period === ReportPeriod.DAILY) {
      return { from: anchorKey, to: anchorKey };
    }
    if (period === ReportPeriod.WEEKLY) {
      const mondayOffset = (anchor.getUTCDay() + 6) % 7;
      const monday = new Date(anchor);
      monday.setUTCDate(anchor.getUTCDate() - mondayOffset);
      const sunday = new Date(monday);
      sunday.setUTCDate(monday.getUTCDate() + 6);
      return { from: key(monday), to: key(sunday) };
    }
    const first = new Date(
      Date.UTC(anchor.getUTCFullYear(), anchor.getUTCMonth(), 1),
    );
    const last = new Date(
      Date.UTC(anchor.getUTCFullYear(), anchor.getUTCMonth() + 1, 0),
    );
    return { from: key(first), to: key(last) };
  }

  listForEmployee(
    employeeId: string,
    query: QueryAttendanceDto,
    userId: string,
  ) {
    return this.list({ ...query, employeeId }, userId);
  }

  async get(attendanceId: string, userId: string) {
    const attendance = await this.prisma.attendance.findUnique({
      where: { id: attendanceId },
      include: ATTENDANCE_INCLUDE,
    });
    if (!attendance) {
      throw new NotFoundException('Attendance record not found');
    }
    await this.access.assertOwnOrElevated(
      userId,
      ATTENDANCE_READ_ALL_PERMISSION,
      attendance.employeeId,
    );
    return attendance;
  }

  async checkIn(userId: string) {
    const employeeId = await this.access.requireEmployeeId(userId);

    const timeZone = getCompanyTimeZone();
    const now = new Date();
    const { dateKey, shift } = await this.resolveDay(employeeId, now, timeZone);
    const attendanceDate = new Date(`${dateKey}T00:00:00.000Z`);

    const existing = await this.prisma.attendance.findUnique({
      where: { employeeId_attendanceDate: { employeeId, attendanceDate } },
    });
    if (existing?.checkInAt) {
      throw new ConflictException('You have already checked in today');
    }

    let status: AttendanceStatus = AttendanceStatus.PRESENT;
    let lateMinutes = 0;
    if (shift) {
      const shiftStart = combineDateAndTimeInZone(
        dateKey,
        shift.startTime,
        timeZone,
      );
      const graceMs = shift.lateGraceMinutes * 60_000;
      if (now.getTime() > shiftStart.getTime() + graceMs) {
        status = AttendanceStatus.LATE;
        lateMinutes = Math.round(
          (now.getTime() - shiftStart.getTime()) / 60_000,
        );
      }
    }

    const data = {
      employeeId,
      shiftId: shift?.id ?? null,
      attendanceDate,
      checkInAt: now,
      status,
      lateMinutes,
    };

    try {
      if (existing) {
        // The day already has a row without a check-in (e.g. marked absent).
        // Claim it only while it is still unclaimed, so simultaneous requests
        // cannot each overwrite the other's check-in time.
        const claimed = await this.prisma.attendance.updateMany({
          where: { id: existing.id, checkInAt: null },
          data,
        });
        if (claimed.count === 0) {
          throw new ConflictException('You have already checked in today');
        }
        return await this.prisma.attendance.findUniqueOrThrow({
          where: { id: existing.id },
          include: ATTENDANCE_INCLUDE,
        });
      }
      return await this.prisma.attendance.create({
        data,
        include: ATTENDANCE_INCLUDE,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        // Two concurrent first-time check-ins both passed the check above;
        // the @@unique([employeeId, attendanceDate]) constraint is the real
        // safety net.
        throw new ConflictException('You have already checked in today');
      }
      throw error;
    }
  }

  async checkOut(userId: string) {
    const employeeId = await this.access.requireEmployeeId(userId);

    const timeZone = getCompanyTimeZone();
    const now = new Date();
    const { dateKey } = await this.resolveDay(employeeId, now, timeZone);
    const attendanceDate = new Date(`${dateKey}T00:00:00.000Z`);

    const existing = await this.prisma.attendance.findUnique({
      where: { employeeId_attendanceDate: { employeeId, attendanceDate } },
    });
    if (!existing || !existing.checkInAt) {
      throw new BadRequestException('You must check in before checking out');
    }
    if (existing.checkOutAt) {
      throw new ConflictException('You have already checked out today');
    }

    // Judge the check-out against the shift this day was recorded under.
    const dayShift = existing.shiftId
      ? await this.prisma.shift.findUnique({ where: { id: existing.shiftId } })
      : await this.shifts.shiftOn(employeeId, dateKey);

    return this.prisma.$transaction(async (tx) => {
      // Close out any work session still running so totals stay consistent —
      // an employee cannot remain "clocked in" on a session after check-out.
      const openSessions = await tx.workSession.findMany({
        where: { attendanceId: existing.id, endedAt: null },
      });
      // Validate every session before writing any of them. A session that
      // starts after the check-out instant has no valid end time (the DB
      // requires ended_at >= started_at), and inventing one would record
      // work that never happened — so refuse and let the employee correct the
      // start time. Nothing has been written yet, so nothing is left partial.
      const invalid = openSessions.filter(
        (session) =>
          !(session.startedAt instanceof Date) ||
          Number.isNaN(session.startedAt.getTime()) ||
          session.startedAt.getTime() > now.getTime(),
      );
      if (invalid.length > 0) {
        throw new BadRequestException(
          'A work session has a start time in the future. Correct its start time before checking out.',
        );
      }
      for (const session of openSessions) {
        // An equal start and end is a valid zero-minute session.
        const durationMinutes = Math.max(
          0,
          Math.round((now.getTime() - session.startedAt.getTime()) / 60_000),
        );
        await tx.workSession.update({
          where: { id: session.id },
          data: { endedAt: now, durationMinutes, activeEmployeeId: null },
        });
      }

      const sessions = await tx.workSession.findMany({
        where: { attendanceId: existing.id },
        select: { durationMinutes: true },
      });
      const totalWorkMinutes = sessions.reduce(
        (sum, session) => sum + (session.durationMinutes ?? 0),
        0,
      );

      let status = existing.status;
      if (status !== 'LATE' && dayShift) {
        const shiftEnd = shiftEndInstant(dateKey, dayShift, timeZone);
        status =
          now.getTime() < shiftEnd.getTime() ? 'EARLY_CHECKOUT' : 'PRESENT';
      }

      return tx.attendance.update({
        where: { id: existing.id },
        data: { checkOutAt: now, totalWorkMinutes, status },
        include: ATTENDANCE_INCLUDE,
      });
    });
  }

  /**
   * Records attendance on behalf of an employee who forgot to check in (and
   * optionally out). Only creates a new day — an existing check-in must be
   * edited through `correct` instead.
   */
  async markForEmployee(dto: MarkAttendanceDto, actorUserId: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { id: dto.employeeId },
    });
    if (!employee) {
      throw new NotFoundException('Employee not found');
    }

    const checkInAt = new Date(dto.checkInAt);
    const checkOutAt = dto.checkOutAt ? new Date(dto.checkOutAt) : null;
    this.assertValidTimes(checkInAt, checkOutAt);

    const timeZone = getCompanyTimeZone();
    const { dateKey, shift } = await this.resolveDay(
      employee.id,
      checkInAt,
      timeZone,
    );
    const attendanceDate = new Date(`${dateKey}T00:00:00.000Z`);

    const existing = await this.prisma.attendance.findUnique({
      where: {
        employeeId_attendanceDate: {
          employeeId: employee.id,
          attendanceDate,
        },
      },
    });
    if (existing?.checkInAt) {
      throw new ConflictException(
        'This employee already has a check-in for that date — edit the existing record instead',
      );
    }

    const { status, lateMinutes } = this.deriveStatus(
      shift,
      dateKey,
      checkInAt,
      checkOutAt,
    );

    const data = {
      employeeId: employee.id,
      shiftId: shift?.id ?? null,
      attendanceDate,
      checkInAt,
      checkOutAt,
      status,
      lateMinutes,
      totalWorkMinutes: checkOutAt
        ? Math.round((checkOutAt.getTime() - checkInAt.getTime()) / 60_000)
        : 0,
      correctionReason: dto.reason,
      correctedBy: actorUserId,
      correctedAt: new Date(),
    };

    try {
      return await (existing
        ? this.prisma.attendance.update({
            where: { id: existing.id },
            data,
            include: ATTENDANCE_INCLUDE,
          })
        : this.prisma.attendance.create({
            data,
            include: ATTENDANCE_INCLUDE,
          }));
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'This employee already has attendance for that date',
        );
      }
      throw error;
    }
  }

  async correct(
    attendanceId: string,
    dto: CorrectAttendanceDto,
    actorUserId: string,
  ) {
    const attendance = await this.prisma.attendance.findUnique({
      where: { id: attendanceId },
      include: { employee: { include: { shift: true } }, shift: true },
    });
    if (!attendance) {
      throw new NotFoundException('Attendance record not found');
    }
    // Judge the correction against the shift the day was recorded under, not
    // whatever shift the employee has since moved to.
    const dayShift =
      attendance.shift ??
      (await this.shifts.shiftOn(
        attendance.employeeId,
        attendance.attendanceDate.toISOString().slice(0, 10),
      ));

    const checkInAt = dto.checkInAt
      ? new Date(dto.checkInAt)
      : attendance.checkInAt;
    const checkOutAt = dto.checkOutAt
      ? new Date(dto.checkOutAt)
      : attendance.checkOutAt;
    if (checkOutAt && !checkInAt) {
      throw new BadRequestException(
        'A check-in time is required before setting a check-out time',
      );
    }
    if (checkInAt) {
      this.assertValidTimes(checkInAt, checkOutAt);
    }

    const timesChanged = Boolean(dto.checkInAt || dto.checkOutAt);
    const totalWorkMinutes =
      timesChanged && checkInAt && checkOutAt
        ? Math.max(
            0,
            Math.round((checkOutAt.getTime() - checkInAt.getTime()) / 60_000) -
              attendance.totalBreakMinutes,
          )
        : attendance.totalWorkMinutes;

    // When times change and no explicit status was given, re-derive it the
    // same way a live check-in/out would, so fixing a forgotten punch also
    // fixes LATE / EARLY_CHECKOUT.
    let status = dto.status;
    let lateMinutes: number | undefined;
    if (timesChanged && checkInAt) {
      const derived = this.deriveStatus(
        dayShift,
        attendance.attendanceDate.toISOString().slice(0, 10),
        checkInAt,
        checkOutAt,
      );
      // An explicit status wins, but late minutes must still follow the
      // corrected check-in time or they go stale.
      status = status ?? derived.status;
      lateMinutes = derived.lateMinutes;
    }

    return this.prisma.$transaction(async (tx) => {
      // Setting a check-out on behalf of an employee who forgot must also
      // close any work session they left running, otherwise it stays
      // "active" and blocks them from starting a session the next day.
      if (checkOutAt) {
        const openSessions = await tx.workSession.findMany({
          where: { attendanceId, endedAt: null },
        });
        for (const session of openSessions) {
          const endedAt =
            checkOutAt > session.startedAt ? checkOutAt : session.startedAt;
          await tx.workSession.update({
            where: { id: session.id },
            data: {
              endedAt,
              durationMinutes: Math.round(
                (endedAt.getTime() - session.startedAt.getTime()) / 60_000,
              ),
              activeEmployeeId: null,
            },
          });
        }
      }

      return tx.attendance.update({
        where: { id: attendanceId },
        data: {
          checkInAt: dto.checkInAt ? checkInAt : undefined,
          checkOutAt: dto.checkOutAt ? checkOutAt : undefined,
          status: status ?? undefined,
          lateMinutes,
          totalWorkMinutes,
          correctionReason: dto.reason,
          correctedBy: actorUserId,
          correctedAt: new Date(),
        },
        include: ATTENDANCE_INCLUDE,
      });
    });
  }

  private assertValidTimes(checkInAt: Date, checkOutAt: Date | null) {
    const now = Date.now();
    if (
      checkInAt.getTime() > now ||
      (checkOutAt && checkOutAt.getTime() > now)
    ) {
      throw new BadRequestException('Attendance times cannot be in the future');
    }
    if (checkOutAt && checkOutAt <= checkInAt) {
      throw new BadRequestException(
        'Check-out time must be after check-in time',
      );
    }
  }

  /**
   * Mirrors the live check-in/check-out rules: LATE if checked in after the
   * shift start + grace period, otherwise EARLY_CHECKOUT if checked out
   * before the shift end, otherwise PRESENT.
   */
  private deriveStatus(
    shift: Pick<
      Shift,
      'startTime' | 'endTime' | 'lateGraceMinutes' | 'isOvernight'
    > | null,
    dateKey: string,
    checkInAt: Date,
    checkOutAt: Date | null,
  ): { status: AttendanceStatus; lateMinutes: number } {
    if (!shift) {
      return { status: AttendanceStatus.PRESENT, lateMinutes: 0 };
    }
    const timeZone = getCompanyTimeZone();
    const shiftStart = combineDateAndTimeInZone(
      dateKey,
      shift.startTime,
      timeZone,
    );
    const graceMs = shift.lateGraceMinutes * 60_000;
    if (checkInAt.getTime() > shiftStart.getTime() + graceMs) {
      return {
        status: AttendanceStatus.LATE,
        lateMinutes: Math.round(
          (checkInAt.getTime() - shiftStart.getTime()) / 60_000,
        ),
      };
    }
    if (checkOutAt) {
      const shiftEnd = shiftEndInstant(dateKey, shift, timeZone);
      if (checkOutAt.getTime() < shiftEnd.getTime()) {
        return { status: AttendanceStatus.EARLY_CHECKOUT, lateMinutes: 0 };
      }
    }
    return { status: AttendanceStatus.PRESENT, lateMinutes: 0 };
  }

  private dateRangeFilter(fromDate?: string, toDate?: string) {
    if (!fromDate && !toDate) {
      return undefined;
    }
    return {
      gte: fromDate ? new Date(fromDate) : undefined,
      lte: toDate ? new Date(toDate) : undefined,
    };
  }
}
