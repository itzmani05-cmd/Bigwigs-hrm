/**
 * Attendance timestamps are always stored in UTC. The company operates on a
 * single configured timezone (COMPANY_TIMEZONE, default Asia/Kolkata) for
 * deriving the "attendance day" a check-in/out belongs to and for comparing
 * against shift start/end times, which are stored as timezone-less wall-clock
 * values. These helpers keep that UTC <-> company-timezone math in one place.
 */

export const DEFAULT_COMPANY_TIMEZONE = 'Asia/Kolkata';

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
