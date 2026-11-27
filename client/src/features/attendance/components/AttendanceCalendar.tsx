import { useQuery } from '@tanstack/react-query'
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameMonth,
  startOfMonth,
  startOfWeek,
  subMonths,
} from 'date-fns'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useAuth } from '@/shared/context/AuthContext'
import { fetchAttendanceHistory, todayKeyInCompanyZone } from '@/features/attendance/api/attendanceQueries'
import { useApprovedLeaveDays } from '@/features/attendance/hooks/useApprovedLeaveDays'
import { isAbsenceCoveredByLeave } from '@/features/attendance/utils/attendanceRules'

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const STATUS_STYLE: Record<string, { label: string; cell: string; dot: string }> = {
  PRESENT: { label: 'Present', cell: 'bg-success/10 text-success-text', dot: 'bg-success' },
  LATE: { label: 'Late', cell: 'bg-warning/10 text-warning-text', dot: 'bg-warning' },
  EARLY_CHECKOUT: { label: 'Early checkout', cell: 'bg-warning/10 text-warning-text', dot: 'bg-warning' },
  ABSENT: { label: 'Absent', cell: 'bg-danger/10 text-danger-text', dot: 'bg-danger' },
}
const HOLIDAY_STYLE = { label: 'Holiday', cell: 'bg-tertiary/15 text-on-surface', dot: 'bg-tertiary' }
const LEAVE_STYLE = { label: 'Leave', cell: 'bg-success/10 text-success-text', dot: 'bg-success' }

/** A month grid of the signed-in employee's own attendance, with company holidays marked. */
interface AttendanceCalendarProps {
  employeeId?: string
  title?: string
  /** When given, the month is controlled by the parent and the calendar's own month stepper is hidden. */
  month?: Date
}

const AttendanceCalendar = ({
  employeeId: employeeIdProp,
  title = 'My calendar',
  month: monthProp,
}: AttendanceCalendarProps) => {
  const { profile } = useAuth()
  const employeeId = employeeIdProp ?? profile?.employeeId
  const [ownMonth, setMonth] = useState(() => new Date())
  const month = monthProp ?? ownMonth
  const monthKey = format(month, 'yyyy-MM')

  const { data: history } = useQuery({
    queryKey: ['attendance', 'calendar', employeeId, monthKey],
    queryFn: () => fetchAttendanceHistory({ employeeId: employeeId!, month, page: 1, limit: 100 }),
    enabled: Boolean(employeeId),
  })
  const { calendar, leaveDays } = useApprovedLeaveDays(employeeId, month.getFullYear())

  const recordByDay = useMemo(
    () => new Map((history?.items ?? []).map((record) => [record.attendanceDate.slice(0, 10), record])),
    [history],
  )
  const holidayByDay = useMemo(
    () =>
      new Map(
        (calendar?.holidays ?? [])
          .filter((h) => h.isActive)
          .map((holiday) => [holiday.holidayDate.slice(0, 10), holiday.name]),
      ),
    [calendar],
  )

  const days = eachDayOfInterval({
    start: startOfWeek(startOfMonth(month), { weekStartsOn: 1 }),
    end: endOfWeek(endOfMonth(month), { weekStartsOn: 1 }),
  })
  const todayKey = todayKeyInCompanyZone()

  return (
    <div className="w-full max-w-[19rem] rounded-surface border border-border-base bg-surface-container-lowest p-3">
      <div className="mb-2 flex items-center justify-between gap-2">
        <h4 className="text-xs font-semibold text-on-surface">{title}</h4>
        {!monthProp && (
          <div className="flex items-center rounded-control border border-border-base bg-surface-container-lowest">
            <button
              type="button"
              aria-label="Previous month"
              onClick={() => setMonth((m) => subMonths(m, 1))}
              className="flex h-7 w-7 items-center justify-center text-on-surface-variant transition-colors hover:bg-surface-container-low"
            >
              <ChevronLeft size={14} />
            </button>
            <span className="min-w-24 px-1 text-center text-xs font-semibold text-on-surface">
              {format(month, 'MMMM yyyy')}
            </span>
            <button
              type="button"
              aria-label="Next month"
              onClick={() => setMonth((m) => addMonths(m, 1))}
              className="flex h-7 w-7 items-center justify-center text-on-surface-variant transition-colors hover:bg-surface-container-low"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        )}
        {monthProp && (
          <span className="text-xs font-semibold text-on-surface-variant">{format(month, 'MMMM yyyy')}</span>
        )}
      </div>

      <div className="grid grid-cols-7 gap-0.5 text-center text-[10px] font-semibold uppercase tracking-wide text-on-surface-variant">
        {WEEKDAYS.map((day) => (
          <div key={day} className="py-0.5">
            {day}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-0.5">
        {days.map((day) => {
          const key = format(day, 'yyyy-MM-dd')
          const inMonth = isSameMonth(day, month)
          const record = recordByDay.get(key)
          // Approved leave shows as leave, unless the person did check in that day.
          const onLeave = record ? isAbsenceCoveredByLeave(record, leaveDays) : leaveDays.all.has(key)
          const statusStyle = onLeave ? LEAVE_STYLE : record ? STATUS_STYLE[record.status] : undefined
          const holiday = holidayByDay.get(key)
          const style = statusStyle ?? (holiday ? HOLIDAY_STYLE : undefined)
          const title = [holiday, statusStyle?.label].filter(Boolean).join(' · ')
          return (
            <div
              key={key}
              title={title || undefined}
              className={`flex h-8 items-center justify-center rounded text-xs tabular-nums ${
                inMonth ? (style?.cell ?? 'text-on-surface') : 'text-on-surface-variant/40'
              } ${key === todayKey ? 'ring-2 ring-primary/50' : ''}`}
            >
              <span className="font-medium">{format(day, 'd')}</span>
            </div>
          )
        })}
      </div>

      <ul
        className="mt-3 grid grid-cols-3 gap-x-2 gap-y-1.5 border-t border-border-base pt-3 text-[11px] text-on-surface-variant"
        aria-label="Legend"
      >
        {[
          ...Object.values(STATUS_STYLE).filter((s, i, a) => a.findIndex((x) => x.label === s.label) === i),
          LEAVE_STYLE,
          HOLIDAY_STYLE,
        ].map((s) => (
          <li key={s.label} className="flex items-center gap-1.5 whitespace-nowrap">
            <span className={`h-2.5 w-2.5 shrink-0 rounded-sm ${s.dot}`} aria-hidden="true" />
            {s.label}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default AttendanceCalendar
