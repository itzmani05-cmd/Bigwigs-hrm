import { addDays, dateToKey } from '../../common/calendar-days';

export interface PayrollPeriod {
  month: number;
  year: number;
  /** YYYY-MM-DD */
  start: string;
  /** YYYY-MM-DD */
  end: string;
  calendarDays: number;
}

export const payrollPeriod = (month: number, year: number): PayrollPeriod => {
  const start = dateToKey(new Date(Date.UTC(year, month - 1, 1)));
  const end = dateToKey(new Date(Date.UTC(year, month, 0)));
  return { month, year, start, end, calendarDays: Number(end.slice(8, 10)) };
};

/** Indian financial year (April–March) a payroll month belongs to, as "YYYY-YYYY". */
export const financialYearOf = (month: number, year: number) => {
  const startYear = month >= 4 ? year : year - 1;
  return `${startYear}-${startYear + 1}`;
};

export const currentFinancialYear = (today = new Date()) =>
  financialYearOf(today.getUTCMonth() + 1, today.getUTCFullYear());

/** 0 for April … 11 for March. */
export const monthIndexInFinancialYear = (month: number) => (month + 8) % 12;

/** Every (month, year) of a financial year, April first. */
export const financialYearMonths = (financialYear: string) => {
  const startYear = Number(financialYear.slice(0, 4));
  return Array.from({ length: 12 }, (_, index) => {
    const month = ((index + 3) % 12) + 1;
    return { month, year: month >= 4 ? startYear : startYear + 1 };
  });
};

export const monthLabel = (month: number, year: number) =>
  new Date(Date.UTC(year, month - 1, 1)).toLocaleString('en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

export const dayBefore = (key: string) => addDays(key, -1);
