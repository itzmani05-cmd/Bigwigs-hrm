const DAY_MS = 86_400_000;

export const keyToDate = (key: string) => new Date(`${key}T00:00:00.000Z`);

export const dateToKey = (date: Date) => date.toISOString().slice(0, 10);

export const addDays = (key: string, days: number) =>
  dateToKey(new Date(keyToDate(key).getTime() + days * DAY_MS));

export const isWeekday = (key: string) => {
  const day = keyToDate(key).getUTCDay();
  return day !== 0; // Saturday is a working day; only Sunday is off
};

export const weekStart = (key: string) => {
  const day = keyToDate(key).getUTCDay();
  return addDays(key, day === 0 ? -6 : 1 - day);
};

export const daysBetween = (from: string, to: string): string[] => {
  const days: string[] = [];
  for (let key = from; key <= to; key = addDays(key, 1)) days.push(key);
  return days;
};

export const isoWeek = (key: string) => {
  const date = keyToDate(key);
  const thursday = new Date(
    date.getTime() + (3 - ((date.getUTCDay() + 6) % 7)) * DAY_MS,
  );
  const yearStart = Date.UTC(thursday.getUTCFullYear(), 0, 1);
  return Math.ceil(((thursday.getTime() - yearStart) / DAY_MS + 1) / 7);
};

interface LeaveSpan {
  startDate: Date;
  endDate: Date;
}

export const leaveDayKeys = (leaves: LeaveSpan[], from: string, to: string) => {
  const keys = new Set<string>();
  for (const leave of leaves) {
    const start =
      dateToKey(leave.startDate) > from ? dateToKey(leave.startDate) : from;
    const end = dateToKey(leave.endDate) < to ? dateToKey(leave.endDate) : to;
    for (const key of daysBetween(start, end)) keys.add(key);
  }
  return keys;
};

interface ExpectedDayRules {
  holidays: Set<string>;
  leaveDays: Set<string>;
  joinedOn: string;
}

export const isExpectedDay = (key: string, rules: ExpectedDayRules) =>
  isWeekday(key) &&
  key >= rules.joinedOn &&
  !rules.holidays.has(key) &&
  !rules.leaveDays.has(key);

export const workingDayKeys = (
  from: string,
  to: string,
  holidays: Set<string>,
) =>
  daysBetween(from, to).filter((key) => isWeekday(key) && !holidays.has(key));

/**
 * Safety cap for calendar lists. Callers normally pass a from/to window; this
 * only stops a request without one from loading every row ever created.
 */
export const CALENDAR_LIST_LIMIT = 1000;
