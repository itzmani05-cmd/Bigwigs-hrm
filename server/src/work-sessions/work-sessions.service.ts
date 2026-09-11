import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { Prisma } from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import {
  AttendanceAccessService,
  WORK_SESSIONS_READ_ALL_PERMISSION,
} from '../attendance/attendance-access.service';
import type { UpdateWorkSessionDto } from './dto/update-work-session.dto';

@Injectable()
export class WorkSessionsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly access: AttendanceAccessService,
  ) {}

  async listForAttendance(attendanceId: string, userId: string) {
    const attendance = await this.requireAttendance(attendanceId);
    await this.access.assertOwnOrElevated(
      userId,
      WORK_SESSIONS_READ_ALL_PERMISSION,
      attendance.employeeId,
    );
    return this.prisma.workSession.findMany({
      where: { attendanceId },
      orderBy: { startedAt: 'asc' },
    });
  }

  async start(attendanceId: string, userId: string) {
    const employeeId = await this.access.requireEmployeeId(userId);
    const attendance = await this.requireAttendance(attendanceId);
    if (attendance.employeeId !== employeeId) {
      throw new ForbiddenException(
        'You can only start work sessions on your own attendance record',
      );
    }
    if (!attendance.checkInAt) {
      throw new BadRequestException(
        'You must check in before starting a work session',
      );
    }
    if (attendance.checkOutAt) {
      throw new BadRequestException(
        'This attendance day has already been checked out',
      );
    }

    const activeSession = await this.prisma.workSession.findFirst({
      where: { employeeId, endedAt: null },
    });
    if (activeSession) {
      throw new ConflictException('You already have an active work session');
    }

    return this.prisma.workSession.create({
      data: { attendanceId, employeeId, startedAt: new Date() },
    });
  }

  async get(sessionId: string, userId: string) {
    const session = await this.requireSession(sessionId);
    await this.access.assertOwnOrElevated(
      userId,
      WORK_SESSIONS_READ_ALL_PERMISSION,
      session.employeeId,
    );
    return session;
  }

  async end(sessionId: string, userId: string) {
    const employeeId = await this.access.requireEmployeeId(userId);
    const session = await this.requireSession(sessionId);
    if (session.employeeId !== employeeId) {
      throw new ForbiddenException('You can only end your own work sessions');
    }
    if (session.endedAt) {
      throw new ConflictException('This work session has already ended');
    }

    const endedAt = new Date();
    const durationMinutes = Math.max(
      0,
      Math.round((endedAt.getTime() - session.startedAt.getTime()) / 60_000),
    );

    return this.prisma.$transaction(async (tx) => {
      const updated = await tx.workSession.update({
        where: { id: sessionId },
        data: { endedAt, durationMinutes },
      });
      await this.recomputeAttendanceTotal(tx, session.attendanceId);
      return updated;
    });
  }

  async update(sessionId: string, dto: UpdateWorkSessionDto, userId: string) {
    const employeeId = await this.access.requireEmployeeId(userId);
    const session = await this.requireSession(sessionId);
    if (session.employeeId !== employeeId) {
      throw new ForbiddenException('You can only edit your own work sessions');
    }

    const startedAt = dto.startedAt
      ? new Date(dto.startedAt)
      : session.startedAt;
    const endedAt = dto.endedAt
      ? new Date(dto.endedAt)
      : (session.endedAt ?? null);
    if (endedAt && endedAt <= startedAt) {
      throw new BadRequestException('End time must be after start time');
    }

    if (endedAt) {
      const siblings = await this.prisma.workSession.findMany({
        where: {
          attendanceId: session.attendanceId,
          id: { not: sessionId },
          endedAt: { not: null },
        },
      });
      const overlaps = siblings.some(
        (sibling) =>
          startedAt < (sibling.endedAt as Date) && endedAt > sibling.startedAt,
      );
      if (overlaps) {
        throw new BadRequestException(
          'This session overlaps with another work session on the same day',
        );
      }
    }

    const durationMinutes = endedAt
      ? Math.max(
          0,
          Math.round((endedAt.getTime() - startedAt.getTime()) / 60_000),
        )
      : null;

    return this.prisma.$transaction(async (tx) => {
      const updated = await tx.workSession.update({
        where: { id: sessionId },
        data: { startedAt, endedAt, durationMinutes },
      });
      await this.recomputeAttendanceTotal(tx, session.attendanceId);
      return updated;
    });
  }

  private async recomputeAttendanceTotal(
    tx: Prisma.TransactionClient,
    attendanceId: string,
  ) {
    const sessions = await tx.workSession.findMany({
      where: { attendanceId },
      select: { durationMinutes: true },
    });
    const totalWorkMinutes = sessions.reduce(
      (sum, session) => sum + (session.durationMinutes ?? 0),
      0,
    );
    await tx.attendance.update({
      where: { id: attendanceId },
      data: { totalWorkMinutes },
    });
  }

  private async requireAttendance(attendanceId: string) {
    const attendance = await this.prisma.attendance.findUnique({
      where: { id: attendanceId },
    });
    if (!attendance) {
      throw new NotFoundException('Attendance record not found');
    }
    return attendance;
  }

  private async requireSession(sessionId: string) {
    const session = await this.prisma.workSession.findUnique({
      where: { id: sessionId },
    });
    if (!session) {
      throw new NotFoundException('Work session not found');
    }
    return session;
  }
}
