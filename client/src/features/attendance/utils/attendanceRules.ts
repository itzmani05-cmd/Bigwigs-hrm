import { eachDayOfInterval, format, parseISO } from 'date-fns'
import type { Attendance } from '@/shared/types/api'
import type { CalendarLeave } from '@/features/calendar/api/calendar'

/** Pure attendance rules shared by the attendance screens, so every screen counts a day the same way. */

interface ApprovedLeaveDays {
  /** Every YYYY-MM-DD covered by approved leave, half days included. */
  all: Set<string>
  /** Only whole days off. A half-day leave still expects the person to turn up. */
  wholeDays: Set<string>
}

export const approvedLeaveDays = (
  leaves: CalendarLeave[],
  employeeId: string | null | undefined,
): ApprovedLeaveDays => {
  const all = new Set<string>()
  const wholeDays = new Set<string>()
  for (const leave of leaves) {
    if (leave.employeeId !== employeeId) continue
    // parseISO reads a bare date as local midnight, so no time zone can shift it to the day before.
    const interval = { start: parseISO(leave.startDate.slice(0, 10)), end: parseISO(leave.endDate.slice(0, 10)) }
    for (const day of eachDayOfInterval(interval)) {
      const key = format(day, 'yyyy-MM-dd')
      all.add(key)
      if (!leave.isHalfDay) wholeDays.add(key)
    }
  }
  return { all, wholeDays }
}

/** People off for the whole of `dateKey`: they are on leave, not "not checked in". */
export const employeesOnWholeDayLeave = (leaves: CalendarLeave[], dateKey: string): Set<string> =>
  new Set(
    leaves
      .filter(
        (leave) => !leave.isHalfDay && leave.startDate.slice(0, 10) <= dateKey && leave.endDate.slice(0, 10) >= dateKey,
      )
      .map((leave) => leave.employeeId),
  )

/** An absence marked on a day that approved leave now covers (e.g. leave approved after the date) is leave. */
export const isAbsenceCoveredByLeave = (record: Attendance, leave: ApprovedLeaveDays): boolean =>
  record.status === 'ABSENT' && leave.wholeDays.has(record.attendanceDate.slice(0, 10))

/** Days the person turned up: on time, late or leaving early. These are the days "hours worked" comes from. */
export const attendedDayCount = (totals: { present: number; late: number; earlyCheckout: number }): number =>
  totals.present + totals.late + totals.earlyCheckout

/** Average hours over finished days only; a day still in progress has no total yet and would drag it down. */
export const averageWorkedMinutes = (records: Attendance[]): number => {
  const finished = records.filter((record) => record.checkInAt && record.checkOutAt)
  if (finished.length === 0) return 0
  return Math.round(finished.reduce((sum, record) => sum + record.totalWorkMinutes, 0) / finished.length)
}

/**
 * The shift a record was judged against: the one saved on it, which stays right after the
 * employee changes shift. Older rows have none and fall back to the current shift.
 */
export const shiftIdOfRecord = (record: Attendance): string | null | undefined =>
  record.shiftId ?? record.employee?.shiftId
