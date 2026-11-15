import type {
  AttendanceStatus,
  LOPCalculationMethod,
  LOPSource,
} from '../../../generated/prisma/client';
import { daysBetween, isWeekday } from '../../common/calendar-days';
import type { PayrollPeriod } from './period';

interface AttendanceDay {
  id: string;
  /** YYYY-MM-DD */
  date: string;
  status: AttendanceStatus;
}

interface ApprovedLeave {
  id: string;
  /** YYYY-MM-DD */
  start: string;
  /** YYYY-MM-DD */
  end: string;
  isHalfDay: boolean;
  /** Multi-day leave: only the second half of `start` is taken. */
  startHalfDay?: boolean;
  /** Multi-day leave: only the first half of `end` is taken. */
  endHalfDay?: boolean;
  isPaid: boolean;
}

interface LopEntryDraft {
  date: string;
  days: number;
  source: LOPSource;
  attendanceId?: string;
  leaveRequestId?: string;
  reason: string;
}

export interface DayLedger {
  calendarDays: number;
  workingDays: number;
  /** Days the monthly salary is divided by: depends on the LOP method. */
  basisDays: number;
  presentDays: number;
  absentDays: number;
  paidLeaveDays: number;
  unpaidLeaveDays: number;
  halfDays: number;
  lopDays: number;
  paidDays: number;
  lopEntries: LopEntryDraft[];
  /** Absent days not charged yet because a leave request covering them is still undecided. */
  heldLeaveDates: string[];
}

export interface LedgerInput {
  period: PayrollPeriod;
  method: LOPCalculationMethod;
  /** First payable day (YYYY-MM-DD): the later of joining and salary start. */
  joiningDate: string;
  /** Last payable day (YYYY-MM-DD): the earlier of exit and salary end, if any. */
  exitDate: string | null;
  holidays: Set<string>;
  attendance: AttendanceDay[];
  leaves: ApprovedLeave[];
  /** Leave requests nobody has decided yet: absences they cover are held, not charged. */
  pendingLeaves?: Array<{ start: string; end: string }>;
}

/**
 * Builds the month's day-by-day pay ledger. Loss of pay comes from three
 * places: days outside the payable window (joined, exited, or salary started
 * or ended mid-month), approved unpaid leave, and attendance explicitly
 * marked ABSENT on a working day.
 * A working day with no attendance row is *not* treated as LOP — missing data
 * shouldn't silently cut someone's salary; HR marks the absence instead.
 */
export function buildDayLedger(input: LedgerInput): DayLedger {
  const { period, method, joiningDate, exitDate, holidays } = input;
  const days = daysBetween(period.start, period.end);
  const isWorkingDay = (key: string) => isWeekday(key) && !holidays.has(key);
  const workingDays = days.filter(isWorkingDay).length;
  const basisDays =
    method === 'WORKING_DAYS'
      ? workingDays
      : method === 'FIXED_30_DAYS'
        ? 30
        : period.calendarDays;

  const attendanceByDate = new Map(input.attendance.map((a) => [a.date, a]));
  const leaveOn = (key: string) =>
    input.leaves.find((leave) => leave.start <= key && key <= leave.end);

  const ledger: DayLedger = {
    calendarDays: period.calendarDays,
    workingDays,
    basisDays,
    presentDays: 0,
    absentDays: 0,
    paidLeaveDays: 0,
    unpaidLeaveDays: 0,
    halfDays: 0,
    lopDays: 0,
    paidDays: basisDays,
    lopEntries: [],
    heldLeaveDates: [],
  };
  const pendingOn = (key: string) =>
    (input.pendingLeaves ?? []).some((l) => l.start <= key && key <= l.end);

  for (const key of days) {
    const employed = key >= joiningDate && (!exitDate || key <= exitDate);
    if (!employed) {
      // Under WORKING_DAYS only working days are part of the basis.
      if (method !== 'WORKING_DAYS' || isWorkingDay(key)) {
        ledger.lopEntries.push({
          date: key,
          days: 1,
          source: 'MANUAL',
          reason:
            key < joiningDate ? 'Not yet on payroll' : 'No longer on payroll',
        });
      }
      continue;
    }
    if (!isWorkingDay(key)) continue;

    const attendance = attendanceByDate.get(key);
    const leave = leaveOn(key);
    if (leave) {
      const half =
        leave.isHalfDay ||
        (key === leave.start && Boolean(leave.startHalfDay)) ||
        (key === leave.end && Boolean(leave.endHalfDay));
      const leaveDays = half ? 0.5 : 1;
      if (half) ledger.halfDays += 1;
      if (leave.isPaid) {
        ledger.paidLeaveDays += leaveDays;
      } else {
        ledger.unpaidLeaveDays += leaveDays;
        ledger.lopEntries.push({
          date: key,
          days: leaveDays,
          source: half ? 'HALF_DAY' : 'UNPAID_LEAVE',
          leaveRequestId: leave.id,
          reason: half ? 'Unpaid half-day leave' : 'Unpaid leave',
        });
      }
      // The other half of a half-day leave counts as worked if they showed up.
      if (half && attendance && attendance.status !== 'ABSENT') {
        ledger.presentDays += 0.5;
      }
      continue;
    }

    if (attendance?.status === 'ABSENT' && pendingOn(key)) {
      // A leave request covers this day and is still undecided: don't cut pay
      // until HR decides. Approved, it becomes paid/unpaid leave; rejected,
      // the next calculation charges it as an absence.
      ledger.heldLeaveDates.push(key);
    } else if (attendance?.status === 'ABSENT') {
      ledger.absentDays += 1;
      ledger.lopEntries.push({
        date: key,
        days: 1,
        source: 'ABSENCE',
        attendanceId: attendance.id,
        reason: 'Marked absent',
      });
    } else if (attendance) {
      ledger.presentDays += 1;
    }
  }

  const lop = ledger.lopEntries.reduce((total, entry) => total + entry.days, 0);
  ledger.lopDays = Math.min(lop, basisDays);
  ledger.paidDays = Math.max(basisDays - ledger.lopDays, 0);
  return ledger;
}
