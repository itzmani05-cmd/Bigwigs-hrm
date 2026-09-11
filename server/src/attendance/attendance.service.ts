import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import {
  combineDateAndTimeInZone,
  getCompanyTimeZone,
  toDateKey,
} from '../common/timezone.util';
import {
  ATTENDANCE_READ_ALL_PERMISSION,
  AttendanceAccessService,
} from './attendance-access.service';
import type { CorrectAttendanceDto } from './dto/correct-attendance.dto';
import type { QueryAttendanceDto } from './dto/query-attendance.dto';

const ATTENDANCE_INCLUDE = {
  employee: {
    select: {
      id: true,
      employeeCode: true,
      firstName: true,
      lastName: true,
      displayName: true,
      departmentId: true,
      shiftId: true,
    },
  },
  correctedByUser: { select: { id: true, email: true } },
} as const;

@Injectable()
export class AttendanceService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly access: AttendanceAccessService,
  ) {}

  async list(query: QueryAttendanceDto, userId: string) {
    const { employeeId: ownEmployeeId, isElevated } =
      await this.access.assertOwnOrElevated(
        userId,
        ATTENDANCE_READ_ALL_PERMISSION,
        query.employeeId,
      );

    const page = query.page ?? 1;
    const limit = query.limit ?? 20;

    const where = {
      employeeId: isElevated ? query.employeeId : (ownEmployeeId ?? undefined),
      status: query.status,
      attendanceDate: this.dateRangeFilter(query.fromDate, query.toDate),
      employee:
        query.departmentId || query.teamId
          ? {
              departmentId: query.departmentId,
              teamMemberships: query.teamId
                ? { some: { teamId: query.teamId, isActive: true } }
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
    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
      include: { shift: true },
    });

    const timeZone = getCompanyTimeZone();
    const now = new Date();
    const dateKey = toDateKey(now, timeZone);
    const attendanceDate = new Date(`${dateKey}T00:00:00.000Z`);

    const existing = await this.prisma.attendance.findUnique({
      where: { employeeId_attendanceDate: { employeeId, attendanceDate } },
    });
    if (existing?.checkInAt) {
      throw new ConflictException('You have already checked in today');
    }

    let status = 'PRESENT';
    let lateMinutes = 0;
    if (employee?.shift) {
      // Overnight shifts aren't modelled here — lateness is only evaluated
      // against the shift's start time on the same calendar day.
      const shiftStart = combineDateAndTimeInZone(
        dateKey,
        employee.shift.startTime,
        timeZone,
      );
      const graceMs = employee.shift.lateGraceMinutes * 60_000;
      if (now.getTime() > shiftStart.getTime() + graceMs) {
        status = 'LATE';
        lateMinutes = Math.round(
          (now.getTime() - shiftStart.getTime()) / 60_000,
        );
      }
    }

    const data = {
      employeeId,
      attendanceDate,
      checkInAt: now,
      status,
      lateMinutes,
    };

    return existing
      ? this.prisma.attendance.update({
          where: { id: existing.id },
          data,
          include: ATTENDANCE_INCLUDE,
        })
      : this.prisma.attendance.create({ data, include: ATTENDANCE_INCLUDE });
  }

  async checkOut(userId: string) {
    const employeeId = await this.access.requireEmployeeId(userId);
    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
      include: { shift: true },
    });

    const timeZone = getCompanyTimeZone();
    const now = new Date();
    const dateKey = toDateKey(now, timeZone);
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

    return this.prisma.$transaction(async (tx) => {
      // Close out any work session still running so totals stay consistent —
      // an employee cannot remain "clocked in" on a session after check-out.
      const openSessions = await tx.workSession.findMany({
        where: { attendanceId: existing.id, endedAt: null },
      });
      for (const session of openSessions) {
        const durationMinutes = Math.max(
          0,
          Math.round((now.getTime() - session.startedAt.getTime()) / 60_000),
        );
        await tx.workSession.update({
          where: { id: session.id },
          data: { endedAt: now, durationMinutes },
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
      if (status !== 'LATE' && employee?.shift) {
        const shiftEnd = combineDateAndTimeInZone(
          dateKey,
          employee.shift.endTime,
          timeZone,
        );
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

  async correct(
    attendanceId: string,
    dto: CorrectAttendanceDto,
    actorUserId: string,
  ) {
    const attendance = await this.prisma.attendance.findUnique({
      where: { id: attendanceId },
    });
    if (!attendance) {
      throw new NotFoundException('Attendance record not found');
    }

    const checkInAt = dto.checkInAt
      ? new Date(dto.checkInAt)
      : attendance.checkInAt;
    const checkOutAt = dto.checkOutAt
      ? new Date(dto.checkOutAt)
      : attendance.checkOutAt;
    if (checkInAt && checkOutAt && checkOutAt <= checkInAt) {
      throw new BadRequestException(
        'Check-out time must be after check-in time',
      );
    }

    const totalWorkMinutes =
      (dto.checkInAt || dto.checkOutAt) && checkInAt && checkOutAt
        ? Math.max(
            0,
            Math.round((checkOutAt.getTime() - checkInAt.getTime()) / 60_000) -
              attendance.totalBreakMinutes,
          )
        : attendance.totalWorkMinutes;

    return this.prisma.attendance.update({
      where: { id: attendanceId },
      data: {
        checkInAt: dto.checkInAt ? checkInAt : undefined,
        checkOutAt: dto.checkOutAt ? checkOutAt : undefined,
        status: dto.status ?? undefined,
        totalWorkMinutes,
        correctionReason: dto.reason,
        correctedBy: actorUserId,
        correctedAt: new Date(),
      },
      include: ATTENDANCE_INCLUDE,
    });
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
