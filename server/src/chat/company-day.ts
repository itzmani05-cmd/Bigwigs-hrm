export const COMPANY_TIME_ZONE = 'Asia/Kolkata';
export const HOUR_MS = 60 * 60 * 1000;

/** Midnight at the start of the company-calendar day containing `now`. */
export function startOfCompanyDay(now: Date) {
  const offsetMs = 5.5 * HOUR_MS; // Asia/Kolkata has no DST
  const local = new Date(now.getTime() + offsetMs);
  local.setUTCHours(0, 0, 0, 0);
  return new Date(local.getTime() - offsetMs);
}

/** Today's company-calendar date as UTC midnight, matching how @db.Date columns are read. */
export function companyDateAsUtc(now: Date) {
  const key = new Intl.DateTimeFormat('en-CA', {
    timeZone: COMPANY_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
  return new Date(`${key}T00:00:00.000Z`);
}
