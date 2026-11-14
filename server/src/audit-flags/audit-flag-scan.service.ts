import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  OnApplicationBootstrap,
  OnModuleDestroy,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Prisma } from '../../generated/prisma/client';
import { dateToKey } from '../common/calendar-days';
import {
  getCompanyTimeZone,
  shiftEndInstant,
  toDateKey,
} from '../common/timezone.util';
import { PrismaService } from '../prisma/prisma.service';
import {
  DEFAULT_SCAN_CONFIG,
  detectFlags,
  SELF_HEALING_TYPES,
  type ActivityWindow,
  type ScanConfig,
} from './audit-flag-rules';

export interface ScanResult {
  fromDate: string;
  toDate: string;
  attendanceRecords: number;
  detected: number;
  created: number;
  autoResolved: number;
  startedAt: Date;
  finishedAt: Date;
}

const DAY_MS = 86_400_000;
const MAX_RANGE_DAYS = 92;
const CHUNK = 500;
const INITIAL_DELAY_MS = 60_000;

const dbDate = (key: string) => new Date(`${key}T00:00:00.000Z`);
const shiftKey = (key: string, days: number) =>
  new Date(dbDate(key).getTime() + days * DAY_MS).toISOString().slice(0, 10);

const chunks = <T>(items: T[], size = CHUNK) =>
  Array.from({ length: Math.ceil(items.length / size) }, (_, index) =>
    items.slice(index * size, index * size + size),
  );

@Injectable()
export class AuditFlagScanService
  implements OnApplicationBootstrap, OnModuleDestroy
{
  private readonly logger = new Logger(AuditFlagScanService.name);
  private interval?: NodeJS.Timeout;
  private kickoff?: NodeJS.Timeout;
  private running = false;
  private last: ScanResult | null = null;

  constructor(
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
  ) {}

  get lastScan() {
    return this.last;
  }

  onApplicationBootstrap() {
    const minutes = this.numberSetting('AUDIT_FLAGS_SCAN_INTERVAL_MINUTES', 60);
    if (process.env.NODE_ENV === 'test' || minutes <= 0) return;

    const run = () => {
      void this.scan().catch((error: unknown) => {
        if (error instanceof ConflictException) return;
        this.logger.error(
          'Scheduled audit flag scan failed',
          error instanceof Error ? error.stack : String(error),
        );
      });
    };
    this.kickoff = setTimeout(run, INITIAL_DELAY_MS);
    this.interval = setInterval(run, minutes * 60_000);
    this.kickoff.unref();
    this.interval.unref();
  }

  onModuleDestroy() {
    if (this.kickoff) clearTimeout(this.kickoff);
    if (this.interval) clearInterval(this.interval);
  }

  async scan(range: { fromDate?: string; toDate?: string } = {}) {
    if (this.running) {
      throw new ConflictException('An audit scan is already running');
    }
    this.running = true;
    try {
      const result = await this.execute(range);
      this.last = result;
      this.logger.log(
        `Audit scan ${result.fromDate}..${result.toDate}: ${result.attendanceRecords} records, ${result.created} new, ${result.autoResolved} auto-resolved`,
      );
      return result;
    } finally {
      this.running = false;
    }
  }

  private async execute(range: { fromDate?: string; toDate?: string }) {
    const startedAt = new Date();
    const timeZone = getCompanyTimeZone();
    const today = toDateKey(startedAt, timeZone);
    const lookback = this.numberSetting('AUDIT_FLAGS_LOOKBACK_DAYS', 7);

    const toDate = range.toDate?.slice(0, 10) ?? today;
    const fromDate =
      range.fromDate?.slice(0, 10) ?? shiftKey(toDate, -lookback);
    if (fromDate > toDate) {
      throw new BadRequestException('fromDate must be on or before toDate');
    }
    if (
      (dbDate(toDate).getTime() - dbDate(fromDate).getTime()) / DAY_MS >
      MAX_RANGE_DAYS
    ) {
      throw new BadRequestException(
        `A scan can cover at most ${MAX_RANGE_DAYS} days`,
      );
    }

    const attendanceDate = { gte: dbDate(fromDate), lte: dbDate(toDate) };
    const attendances = await this.prisma.attendance.findMany({
      where: { attendanceDate },
      select: {
        id: true,
        employeeId: true,
        attendanceDate: true,
        checkInAt: true,
        checkOutAt: true,
        correctedAt: true,
        correctionReason: true,
        // The shift the day was recorded under; the employee's current shift
        // is only a fallback for rows saved before shifts were recorded.
        shift: {
          select: { startTime: true, endTime: true, isOvernight: true },
        },
        employee: {
          select: {
            userId: true,
            shift: {
              select: { startTime: true, endTime: true, isOvernight: true },
            },
          },
        },
        workSessions: {
          select: {
            id: true,
            startedAt: true,
            endedAt: true,
            durationMinutes: true,
            source: true,
          },
        },
      },
    });

    const markedAttendanceIds = new Set<string>();
    const checkInCounts = new Map<string, number>();
    for (const ids of chunks(attendances.map((row) => row.id))) {
      const logs = await this.prisma.auditLog.groupBy({
        by: ['entityId', 'action'],
        where: {
          entityType: 'Attendance',
          action: { in: ['ATTENDANCE_CHECKED_IN', 'ATTENDANCE_MARKED'] },
          entityId: { in: ids },
        },
        _count: { _all: true },
      });
      for (const log of logs) {
        if (!log.entityId) continue;
        if (log.action === 'ATTENDANCE_MARKED')
          markedAttendanceIds.add(log.entityId);
        else checkInCounts.set(log.entityId, log._count._all);
      }
    }

    const activityByEmployee = await this.activityWindows(
      attendances.map((row) => ({
        employeeId: row.employeeId,
        userId: row.employee.userId,
      })),
      dbDate(shiftKey(fromDate, -1)),
      dbDate(shiftKey(toDate, 2)),
    );

    const detected = detectFlags(
      {
        attendances: attendances.map((row) => ({
          ...row,
          shiftEndsAt:
            (row.shift ?? row.employee.shift)
              ? shiftEndInstant(
                  dateToKey(row.attendanceDate),
                  (row.shift ?? row.employee.shift)!,
                  timeZone,
                )
              : null,
        })),
        markedAttendanceIds,
        checkInCounts,
        activityByEmployee,
        today,
        now: startedAt,
        timeZone,
      },
      this.scanConfig(),
    );

    let created = 0;
    for (const batch of chunks(detected)) {
      const rows = await this.prisma.auditFlag.createManyAndReturn({
        data: batch.map((flag) => ({
          type: flag.type,
          priority: flag.priority,
          fingerprint: flag.fingerprint,
          employeeId: flag.employeeId,
          attendanceId: flag.attendanceId,
          attendanceDate: dbDate(flag.attendanceDate),
          reason: flag.reason,
          details: flag.details as Prisma.InputJsonValue,
          detectedAt: startedAt,
        })),
        skipDuplicates: true,
        select: { id: true },
      });
      if (rows.length > 0) {
        await this.prisma.auditFlagEvent.createMany({
          data: rows.map((row) => ({
            flagId: row.id,
            action: 'DETECTED',
            label: 'Flag detected',
            createdAt: startedAt,
          })),
        });
      }
      created += rows.length;
    }

    const autoResolved = await this.autoResolve(
      attendanceDate,
      new Set(detected.map((flag) => `${flag.type}|${flag.fingerprint}`)),
    );

    return {
      fromDate,
      toDate,
      attendanceRecords: attendances.length,
      detected: detected.length,
      created,
      autoResolved,
      startedAt,
      finishedAt: new Date(),
    } satisfies ScanResult;
  }

  private async autoResolve(
    attendanceDate: Prisma.DateTimeFilter,
    stillPresent: Set<string>,
  ) {
    const candidates = await this.prisma.auditFlag.findMany({
      where: {
        attendanceDate,
        attendanceId: { not: null },
        status: { in: ['OPEN', 'UNDER_REVIEW'] },
        type: { in: SELF_HEALING_TYPES },
      },
      select: { id: true, type: true, fingerprint: true },
    });
    const stale = candidates
      .filter((flag) => !stillPresent.has(`${flag.type}|${flag.fingerprint}`))
      .map((flag) => flag.id);

    const now = new Date();
    let resolved = 0;
    for (const ids of chunks(stale)) {
      const rows = await this.prisma.auditFlag.updateManyAndReturn({
        where: { id: { in: ids }, status: { in: ['OPEN', 'UNDER_REVIEW'] } },
        data: {
          status: 'RESOLVED',
          resolutionType: 'Auto-resolved',
          resolutionNote:
            'The underlying attendance record no longer shows this issue.',
          resolvedAt: now,
        },
        select: { id: true },
      });
      if (rows.length > 0) {
        await this.prisma.auditFlagEvent.createMany({
          data: rows.map((row) => ({
            flagId: row.id,
            action: 'AUTO_RESOLVED',
            label: 'Auto-resolved — issue no longer present',
            createdAt: now,
          })),
        });
      }
      resolved += rows.length;
    }
    return resolved;
  }

  private async activityWindows(
    people: Array<{ employeeId: string; userId: string }>,
    from: Date,
    to: Date,
  ) {
    const employeeByUser = new Map(
      people.map((person) => [person.userId, person.employeeId]),
    );
    const result = new Map<string, ActivityWindow[]>();
    for (const userIds of chunks([...employeeByUser.keys()])) {
      const sessions = await this.prisma.userSession.findMany({
        where: {
          userId: { in: userIds },
          startedAt: { lt: to },
          lastActiveAt: { gt: from },
        },
        select: { userId: true, startedAt: true, lastActiveAt: true },
      });
      for (const session of sessions) {
        const employeeId = employeeByUser.get(session.userId);
        if (!employeeId) continue;
        const windows = result.get(employeeId) ?? [];
        windows.push({
          startedAt: session.startedAt,
          endedAt: session.lastActiveAt,
        });
        result.set(employeeId, windows);
      }
    }
    return result;
  }

  private scanConfig(): ScanConfig {
    return {
      shortSessionMinutes: this.numberSetting(
        'AUDIT_FLAGS_SHORT_SESSION_MINUTES',
        DEFAULT_SCAN_CONFIG.shortSessionMinutes,
      ),
      maxSessionMinutes: this.numberSetting(
        'AUDIT_FLAGS_MAX_SESSION_MINUTES',
        DEFAULT_SCAN_CONFIG.maxSessionMinutes,
      ),
      activityCheckMinSessionMinutes: this.numberSetting(
        'AUDIT_FLAGS_ACTIVITY_MIN_SESSION_MINUTES',
        DEFAULT_SCAN_CONFIG.activityCheckMinSessionMinutes,
      ),
      toleranceMinutes: this.numberSetting(
        'AUDIT_FLAGS_TOLERANCE_MINUTES',
        DEFAULT_SCAN_CONFIG.toleranceMinutes,
      ),
    };
  }

  private numberSetting(key: string, fallback: number) {
    const raw = this.config.get<string | number>(key);
    const value = raw === undefined || raw === '' ? fallback : Number(raw);
    return Number.isFinite(value) && value >= 0 ? value : fallback;
  }
}
