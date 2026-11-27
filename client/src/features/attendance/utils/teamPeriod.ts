import { type ViewMode, weekRange } from './teamAttendance'
import { monthRange, todayKeyInCompanyZone } from '@/features/attendance/api/attendanceQueries'
import { format, parseISO } from 'date-fns'

/** Everything derived from the chosen view (day, week or month) and its anchor date. */
export const periodOf = (view: ViewMode, anchor: Date) => {
  const todayKey = todayKeyInCompanyZone()
  const dayKey = format(anchor, 'yyyy-MM-dd')
  const range =
    view === 'day' ? { fromDate: dayKey, toDate: dayKey } : view === 'week' ? weekRange(anchor) : monthRange(anchor)
  const rangeKey = `${range.fromDate}_${range.toDate}`
  const isToday = view === 'day' && dayKey === todayKey
  const canGoForward =
    view === 'day'
      ? dayKey < todayKey
      : view === 'week'
        ? range.toDate < todayKey
        : format(anchor, 'yyyy-MM') < todayKey.slice(0, 7)
  return { todayKey, dayKey, range, rangeKey, isToday, canGoForward }
}

export type TeamPeriod = ReturnType<typeof periodOf>

/** The page heading's small and long descriptions of the chosen period. */
export const periodHeading = (view: ViewMode, anchor: Date, { range, isToday }: TeamPeriod) => {
  const subtitle =
    view === 'month'
      ? `All attendance records for ${format(anchor, 'MMMM yyyy')}.`
      : view === 'week'
        ? `Attendance from ${format(parseISO(range.fromDate), 'd MMM')} to ${format(parseISO(range.toDate), 'd MMM yyyy')}.`
        : isToday
          ? "Who's in, who's late and who hasn't checked in today."
          : `Attendance for ${format(anchor, 'd MMMM yyyy')}.`
  const eyebrow =
    view === 'day'
      ? `${format(anchor, 'EEEE, d MMM yyyy')}${isToday ? ' · Live' : ''}`
      : view === 'week'
        ? 'Weekly view'
        : 'Monthly view'
  return { subtitle, eyebrow }
}
