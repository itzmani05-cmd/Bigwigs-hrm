/**
 * Attendance timestamps are always stored in UTC. The company operates on a
 * single configured timezone (COMPANY_TIMEZONE, default Asia/Kolkata) for
 * deriving the "attendance day" a check-in/out belongs to and for comparing
 * against shift start/end times, which are stored as timezone-less wall-clock
 * values. These helpers keep that UTC <-> company-timezone math in one place.
 */

const DEFAULT_COMPANY_TIMEZONE = 'Asia/Kolkata';

export function getCompanyTimeZone(): string {
  return process.env.COMPANY_TIMEZONE ?? DEFAULT_COMPANY_TIMEZONE;
}

/** Returns the YYYY-MM-DD calendar date `instant` falls on in `timeZone`. */
export function toDateKey(instant: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(instant);
}

/** Milliseconds to add to a UTC instant to get the local wall-clock time in `timeZone`. */
function getTimeZoneOffsetMs(timeZone: string, instant: Date): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).formatToParts(instant);

  const lookup: Record<string, string> = {};
  for (const part of parts) {
    if (part.type !== 'literal') {
      lookup[part.type] = part.value;
    }
  }

  const asUtc = Date.UTC(
    Number(lookup.year),
    Number(lookup.month) - 1,
    Number(lookup.day),
    Number(lookup.hour) % 24,
    Number(lookup.minute),
    Number(lookup.second),
  );

  return asUtc - instant.getTime();
}

/**
 * Combines a YYYY-MM-DD date key with a timezone-less wall-clock time (as
 * stored in a Prisma `@db.Time` column, whose Date value carries the
 * hour/minute/second on an arbitrary 1970-01-01 date) into the UTC instant
 * that represents that local time, in `timeZone`, on that date.
 */
export function combineDateAndTimeInZone(
  dateKey: string,
  time: Date,
  timeZone: string,
): Date {
  const [year, month, day] = dateKey.split('-').map(Number);
  const hours = time.getUTCHours();
  const minutes = time.getUTCMinutes();
  const seconds = time.getUTCSeconds();

  const naiveUtc = new Date(
    Date.UTC(year, month - 1, day, hours, minutes, seconds),
  );
  const offsetMs = getTimeZoneOffsetMs(timeZone, naiveUtc);
  return new Date(naiveUtc.getTime() - offsetMs);
}

/** Returns the date key `days` days after (or before, if negative) `dateKey`. */
export function addDaysToDateKey(dateKey: string, days: number): string {
  const [year, month, day] = dateKey.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day + days))
    .toISOString()
    .slice(0, 10);
}

interface ShiftTimes {
  startTime: Date;
  endTime: Date;
  isOvernight?: boolean | null;
}

/** How long before an overnight shift starts an arrival still counts for that day's shift. */
const OVERNIGHT_EARLY_ARRIVAL_MS = 3 * 60 * 60_000;

/** Grace after an overnight shift ends, when the next day is a different shift. */
const SHIFT_CHANGE_LATE_CHECKOUT_MS = 2 * 60 * 60_000;

/**
 * The attendance day an instant belongs to. For a normal shift that is the
 * calendar date. For an overnight shift (e.g. 22:00-06:00) everything after
 * midnight - including a late check-out at 06:10 - still belongs to the day
 * the shift started. Anything earlier than 3 hours before the shift start
 * counts as the previous day's shift.
 */
export function resolveShiftDateKey(
  instant: Date,
  shift: ShiftTimes | null | undefined,
  timeZone: string,
): string {
  const calendarKey = toDateKey(instant, timeZone);
  if (!shift?.isOvernight) return calendarKey;
  const startToday = combineDateAndTimeInZone(
    calendarKey,
    shift.startTime,
    timeZone,
  );
  return instant.getTime() < startToday.getTime() - OVERNIGHT_EARLY_ARRIVAL_MS
    ? addDaysToDateKey(calendarKey, -1)
    : calendarKey;
}

/**
 * The attendance day an instant belongs to, given the shifts the employee was
 * assigned on yesterday and today. An employee who worked an overnight shift
 * yesterday is still on it until 3 hours before it would start again, even if
 * today's assignment is a different shift.
 */
export function resolveAttendanceDay<S extends ShiftTimes>(
  instant: Date,
  shifts: { yesterday: S | null | undefined; today: S | null | undefined },
  timeZone: string,
): { dateKey: string; shift: S | null } {
  const todayKey = toDateKey(instant, timeZone);
  const yesterday = shifts.yesterday;
  if (yesterday?.isOvernight) {
    const startToday = combineDateAndTimeInZone(
      todayKey,
      yesterday.startTime,
      timeZone,
    );
    const today = shifts.today;
    const changedShift =
      !!today &&
      (today.startTime.getTime() !== yesterday.startTime.getTime() ||
        today.endTime.getTime() !== yesterday.endTime.getTime());
    // When today is a different shift, last night's only runs a little past its
    // end, so a morning arrival is not mistaken for a very late checkout.
    const lastCall = changedShift
      ? shiftEndInstant(
          addDaysToDateKey(todayKey, -1),
          yesterday,
          timeZone,
        ).getTime() + SHIFT_CHANGE_LATE_CHECKOUT_MS
      : startToday.getTime() - OVERNIGHT_EARLY_ARRIVAL_MS;
    if (instant.getTime() < lastCall) {
      return { dateKey: addDaysToDateKey(todayKey, -1), shift: yesterday };
    }
  }
  return { dateKey: todayKey, shift: shifts.today ?? null };
}

/** The instant the shift that started on `dateKey` ends (next day if overnight). */
export function shiftEndInstant(
  dateKey: string,
  shift: ShiftTimes,
  timeZone: string,
): Date {
  return combineDateAndTimeInZone(
    shift.isOvernight ? addDaysToDateKey(dateKey, 1) : dateKey,
    shift.endTime,
    timeZone,
  );
}
