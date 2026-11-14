import type {
  AuditFlagPriority,
  AuditFlagType,
} from '../../generated/prisma/client';
import { toDateKey } from '../common/timezone.util';

export interface ScanSession {
  id: string;
  startedAt: Date;
  endedAt: Date | null;
  durationMinutes: number | null;
  source: string;
}

export interface ScanAttendance {
  id: string;
  employeeId: string;
  attendanceDate: Date;
  checkInAt: Date | null;
  checkOutAt: Date | null;
  correctedAt: Date | null;
  correctionReason: string | null;
  /** When the employee's shift for this attendance day ends (null if no shift). */
  shiftEndsAt?: Date | null;
  workSessions: ScanSession[];
}

export interface ActivityWindow {
  startedAt: Date;
  endedAt: Date;
}

export interface ScanInput {
  attendances: ScanAttendance[];
  markedAttendanceIds: Set<string>;
  checkInCounts: Map<string, number>;
  activityByEmployee: Map<string, ActivityWindow[]>;
  today: string;
  now: Date;
  timeZone: string;
}

export interface ScanConfig {
  shortSessionMinutes: number;
  maxSessionMinutes: number;
  activityCheckMinSessionMinutes: number;
  toleranceMinutes: number;
}

export const DEFAULT_SCAN_CONFIG: ScanConfig = {
  shortSessionMinutes: 15,
  maxSessionMinutes: 16 * 60,
  activityCheckMinSessionMinutes: 60,
  toleranceMinutes: 5,
};

export interface DetectedFlag {
  type: AuditFlagType;
  priority: AuditFlagPriority;
  fingerprint: string;
  employeeId: string;
  attendanceId: string;
  attendanceDate: string;
  reason: string;
  details: Record<string, unknown>;
}

export const SELF_HEALING_TYPES: AuditFlagType[] = [
  'MISSING_CHECK_OUT',
  'SHORT_WORK_SESSION',
  'OVERLAPPING_SESSIONS',
  'SESSION_WITHOUT_ATTENDANCE',
  'ATTENDANCE_WITHOUT_SESSION',
  'INVALID_SESSION_DURATION',
  'ACTIVITY_INCONSISTENCY',
];

const MINUTE_MS = 60_000;

const minutesBetween = (from: Date, to: Date) =>
  Math.round((to.getTime() - from.getTime()) / MINUTE_MS);

const clock = (instant: Date, timeZone: string) =>
  new Intl.DateTimeFormat('en-IN', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(instant);

const plural = (count: number, unit: string) =>
  `${count} ${unit}${count === 1 ? '' : 's'}`;

export function detectFlags(
  input: ScanInput,
  config: ScanConfig = DEFAULT_SCAN_CONFIG,
): DetectedFlag[] {
  const flags: DetectedFlag[] = [];
  const tolerance = config.toleranceMinutes * MINUTE_MS;
  const time = (instant: Date) => clock(instant, input.timeZone);

  for (const attendance of input.attendances) {
    const date = attendance.attendanceDate.toISOString().slice(0, 10);
    // An overnight shift that started yesterday is still in progress until
    // its end instant, so it must not be treated as a finished past day.
    const shiftInProgress = Boolean(
      attendance.shiftEndsAt && input.now < attendance.shiftEndsAt,
    );
    const isPastDay = date < input.today && !shiftInProgress;
    const sessions = [...attendance.workSessions].sort(
      (a, b) => a.startedAt.getTime() - b.startedAt.getTime(),
    );
    const base = {
      employeeId: attendance.employeeId,
      attendanceId: attendance.id,
      attendanceDate: date,
    };
    const push = (flag: Omit<DetectedFlag, keyof typeof base>) =>
      flags.push({ ...base, ...flag });

    if (isPastDay && attendance.checkInAt && !attendance.checkOutAt) {
      push({
        type: 'MISSING_CHECK_OUT',
        priority: 'HIGH',
        fingerprint: attendance.id,
        reason: `Checked in at ${time(attendance.checkInAt)} but never checked out.`,
        details: { checkInAt: attendance.checkInAt },
      });
    }

    const checkIns = input.checkInCounts.get(attendance.id) ?? 0;
    if (checkIns > 1) {
      push({
        type: 'DUPLICATE_CHECK_IN',
        priority: 'LOW',
        fingerprint: attendance.id,
        reason: `${checkIns} check-in requests were recorded for the same day.`,
        details: { checkIns },
      });
    }

    if (attendance.correctedAt) {
      push({
        type: 'ATTENDANCE_CORRECTION',
        priority: 'LOW',
        fingerprint: `${attendance.id}:${attendance.correctedAt.toISOString()}`,
        reason: attendance.correctionReason
          ? `Attendance was corrected: ${attendance.correctionReason}`
          : 'Attendance times were corrected after the original punch.',
        details: { correctedAt: attendance.correctedAt },
      });
    }

    const marked = input.markedAttendanceIds.has(attendance.id);
    if (marked) {
      push({
        type: 'MANUAL_ATTENDANCE_CHANGE',
        priority: 'LOW',
        fingerprint: attendance.id,
        reason:
          'Attendance was entered manually on the employee’s behalf instead of a live check-in.',
        details: {},
      });
    }

    const dayClosed = Boolean(attendance.checkOutAt) || isPastDay;
    if (
      attendance.checkInAt &&
      dayClosed &&
      sessions.length === 0 &&
      !marked &&
      !attendance.correctedAt
    ) {
      push({
        type: 'ATTENDANCE_WITHOUT_SESSION',
        priority: 'MEDIUM',
        fingerprint: attendance.id,
        reason:
          'The employee checked in but recorded no work sessions, so no working time was captured.',
        details: {},
      });
    }

    for (const session of sessions) {
      const end = session.endedAt ?? input.now;

      if (session.endedAt) {
        const actual = minutesBetween(session.startedAt, session.endedAt);
        const stored = session.durationMinutes;
        const problem =
          session.endedAt < session.startedAt
            ? 'ends before it starts'
            : stored === null
              ? 'has no recorded duration'
              : stored < 0
                ? `has a negative duration (${stored} min)`
                : Math.abs(stored - actual) > 1
                  ? `records ${plural(stored, 'minute')} but its timestamps span ${plural(actual, 'minute')}`
                  : actual > config.maxSessionMinutes
                    ? `lasted ${plural(actual, 'minute')}, longer than the ${config.maxSessionMinutes / 60}-hour limit`
                    : null;

        if (problem) {
          push({
            type: 'INVALID_SESSION_DURATION',
            priority: 'HIGH',
            fingerprint: session.id,
            reason: `The work session starting at ${time(session.startedAt)} ${problem}.`,
            details: { sessionId: session.id, stored, actual },
          });
        } else if (actual < config.shortSessionMinutes) {
          push({
            type: 'SHORT_WORK_SESSION',
            priority: 'MEDIUM',
            fingerprint: session.id,
            reason: `A work session lasted only ${plural(actual, 'minute')}, below the ${config.shortSessionMinutes}-minute minimum.`,
            details: { sessionId: session.id, minutes: actual },
          });
        }
      } else if (
        !shiftInProgress &&
        toDateKey(session.startedAt, input.timeZone) < input.today
      ) {
        push({
          type: 'INVALID_SESSION_DURATION',
          priority: 'HIGH',
          fingerprint: session.id,
          reason: `A work session started at ${time(session.startedAt)} is still running from a previous day.`,
          details: { sessionId: session.id },
        });
      }

      const startsEarly =
        attendance.checkInAt &&
        session.startedAt.getTime() <
          attendance.checkInAt.getTime() - tolerance;
      const endsLate =
        attendance.checkOutAt &&
        end.getTime() > attendance.checkOutAt.getTime() + tolerance;
      if (startsEarly || endsLate) {
        push({
          type: 'SESSION_WITHOUT_ATTENDANCE',
          priority: 'MEDIUM',
          fingerprint: session.id,
          reason: startsEarly
            ? `A work session started at ${time(session.startedAt)}, before the ${time(attendance.checkInAt!)} check-in.`
            : `A work session ran until ${time(end)}, after the ${time(attendance.checkOutAt!)} check-out.`,
          details: { sessionId: session.id },
        });
      }

      const activity = input.activityByEmployee.get(attendance.employeeId);
      if (
        activity &&
        activity.length > 0 &&
        session.endedAt &&
        session.source === 'WEB' &&
        minutesBetween(session.startedAt, session.endedAt) >=
          config.activityCheckMinSessionMinutes &&
        !activity.some(
          (window) =>
            window.startedAt < session.endedAt! &&
            window.endedAt > session.startedAt,
        )
      ) {
        push({
          type: 'ACTIVITY_INCONSISTENCY',
          priority: 'MEDIUM',
          fingerprint: session.id,
          reason: `No app activity was recorded during the ${time(session.startedAt)}–${time(session.endedAt)} work session.`,
          details: { sessionId: session.id },
        });
      }
    }

    for (let i = 0; i < sessions.length; i++) {
      const first = sessions[i];
      const firstEnd = first.endedAt ?? input.now;
      for (let j = i + 1; j < sessions.length; j++) {
        const second = sessions[j];
        if (second.startedAt.getTime() >= firstEnd.getTime() - MINUTE_MS) break;
        const overlapEnd = new Date(
          Math.min(firstEnd.getTime(), (second.endedAt ?? input.now).getTime()),
        );
        push({
          type: 'OVERLAPPING_SESSIONS',
          priority: 'MEDIUM',
          fingerprint: `${first.id}:${second.id}`,
          reason: `Two work sessions overlap between ${time(second.startedAt)} and ${time(overlapEnd)}.`,
          details: { sessionIds: [first.id, second.id] },
        });
      }
    }
  }

  return flags;
}
