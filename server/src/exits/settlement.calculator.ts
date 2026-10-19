export interface SuggestedLine {
  type: 'EARNING' | 'DEDUCTION';
  code: 'SALARY_PRORATA' | 'LEAVE_ENCASHMENT' | 'NOTICE_RECOVERY';
  label: string;
  amount: number;
  note?: string;
}

export interface SettlementInput {
  monthlyGross: number;
  joiningDate: Date;
  lastWorkingDay: Date;
  submittedAt: Date;
  noticeDays: number;
  exitType: 'RESIGNATION' | 'TERMINATION' | 'RETIREMENT' | 'END_OF_CONTRACT';
  /** The leaver already has a payroll item for the exit month, so it pays that salary. */
  salaryPaidInPayroll: boolean;
  /** Unused paid-leave days for the exit year, summed over leave types. */
  leaveDays: number;
}

/** Salary is divided over 30 days for leave and notice, the usual F&F convention. */
export const DAYS_PER_MONTH_FOR_RATES = 30;
const DAY_MS = 24 * 60 * 60 * 1000;

export const round2 = (value: number) => Math.round(value * 100) / 100;

const utcMidnight = (date: Date) =>
  Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());

const daysBetween = (from: Date, to: Date) =>
  Math.round((utcMidnight(to) - utcMidnight(from)) / DAY_MS);

const daysInMonth = (date: Date) =>
  new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0),
  ).getUTCDate();

const monthName = (date: Date) =>
  date.toLocaleString('en-IN', { month: 'long', timeZone: 'UTC' });

/**
 * The lines a settlement starts with. They are suggestions: HR can edit or
 * delete any of them and add their own. Leave-without-pay and statutory
 * deductions for the final month are not applied here.
 */
export const suggestLines = (input: SettlementInput): SuggestedLine[] => {
  const lines: SuggestedLine[] = [];
  const dailyRate = input.monthlyGross / DAYS_PER_MONTH_FOR_RATES;
  const last = input.lastWorkingDay;

  if (!input.salaryPaidInPayroll) {
    const monthStart = new Date(
      Date.UTC(last.getUTCFullYear(), last.getUTCMonth(), 1),
    );
    const from =
      utcMidnight(input.joiningDate) > utcMidnight(monthStart)
        ? input.joiningDate
        : monthStart;
    const workedDays = Math.max(0, daysBetween(from, last) + 1);
    const calendarDays = daysInMonth(last);
    const amount = round2((input.monthlyGross * workedDays) / calendarDays);
    if (amount > 0) {
      lines.push({
        type: 'EARNING',
        code: 'SALARY_PRORATA',
        label: `Salary for ${monthName(last)} (${workedDays} of ${calendarDays} days)`,
        amount,
        note: 'Before loss-of-pay and statutory deductions.',
      });
    }
  }

  const leaveAmount = round2(input.leaveDays * dailyRate);
  if (leaveAmount > 0) {
    lines.push({
      type: 'EARNING',
      code: 'LEAVE_ENCASHMENT',
      label: `Leave encashment (${input.leaveDays} day${input.leaveDays === 1 ? '' : 's'})`,
      amount: leaveAmount,
      note: 'All unused paid leave. Remove or edit if some types are not encashable.',
    });
  }

  if (input.exitType === 'RESIGNATION') {
    const served = Math.max(0, daysBetween(input.submittedAt, last));
    const shortfall = Math.max(0, input.noticeDays - served);
    const recovery = round2(shortfall * dailyRate);
    if (recovery > 0) {
      lines.push({
        type: 'DEDUCTION',
        code: 'NOTICE_RECOVERY',
        label: `Notice shortfall recovery (${shortfall} day${shortfall === 1 ? '' : 's'})`,
        amount: recovery,
        note: `${served} of ${input.noticeDays} notice days served.`,
      });
    }
  }

  return lines;
};

export const netAmount = (
  lines: Array<{ type: 'EARNING' | 'DEDUCTION'; amount: number }>,
) =>
  round2(
    lines.reduce(
      (sum, line) =>
        sum + (line.type === 'EARNING' ? line.amount : -line.amount),
      0,
    ),
  );
