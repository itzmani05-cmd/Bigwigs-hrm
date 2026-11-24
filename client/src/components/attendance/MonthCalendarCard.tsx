import { useQuery } from '@tanstack/react-query'
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  format,
  getDay,
  isAfter,
  isWeekend,
  startOfDay,
  startOfMonth,
  subMonths,
} from 'date-fns'
import { ChevronLeft, ChevronRight, Download } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { fetchAttendanceHistory } from '../../lib/attendanceQueries'
import { fetchCalendarYear } from '../../lib/calendarApi'
import { formatHm } from '../../lib/duration'

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
export const ATTENDANCE_REPORT_ID = 'attendance-report'

type Kind = 'present' | 'late' | 'absent' | 'leave' | 'holiday' | 'weekend' | 'future' | 'none'

const CELL: Record<Kind, string> = {
  present: 'bg-sidebar-active text-sidebar-accent',
  late: 'bg-warning/10 text-warning-text',
  absent: 'bg-danger/10 text-danger-text',
  leave: 'bg-success/10 text-success-text',
  holiday: 'bg-info/10 text-info-text',
  weekend: 'bg-page text-ink-muted',
  future: 'border border-dashed border-border-base text-ink-muted',
  none: 'border border-border-soft text-ink-muted',
}

const LEGEND: { kind: Kind; label: string; swatch: string }[] = [
  { kind: 'present', label: 'Present (hours)', swatch: 'bg-sidebar-active' },
  { kind: 'late', label: 'Late', swatch: 'bg-warning/20' },
  { kind: 'absent', label: 'Absent', swatch: 'bg-danger/20' },
  { kind: 'leave', label: 'Leave', swatch: 'bg-success/20' },
  { kind: 'holiday', label: 'Holiday', swatch: 'bg-info/20' },
  { kind: 'weekend', label: 'Weekend', swatch: 'bg-page' },
]

/** The signed-in employee's month as a calendar: hours worked on present days, and Late / Absent / Leave / Holiday labels. */
const MonthCalendarCard = () => {
  const { profile } = useAuth()
  const employeeId = profile?.employeeId
  const [month, setMonth] = useState(() => startOfMonth(new Date()))
  const monthKey = format(month, 'yyyy-MM')
  const isCurrent = monthKey === format(new Date(), 'yyyy-MM')

  const { data: history } = useQuery({
    queryKey: ['attendance', 'calendar', employeeId, monthKey, 'month-card'],
    queryFn: () => fetchAttendanceHistory({ employeeId: employeeId!, month, page: 1, limit: 100 }),
    enabled: Boolean(employeeId),
  })
  const { data: calendar } = useQuery({
    queryKey: ['calendar', 'year', month.getFullYear()],
    queryFn: () => fetchCalendarYear(month.getFullYear()),
    staleTime: 5 * 60_000,
  })

  const byDay = useMemo(() => new Map((history?.items ?? []).map((record) => [record.attendanceDate.slice(0, 10), record])), [history])
  const holidays = useMemo(
    () => new Map((calendar?.holidays ?? []).filter((holiday) => holiday.isActive).map((holiday) => [holiday.holidayDate.slice(0, 10), holiday.name])),
    [calendar],
  )
  // Approved leave days for this person (the calendar feed can include teammates).
  const leaveDays = useMemo(() => {
    const days = new Set<string>()
    for (const leave of calendar?.leaves ?? []) {
      if (leave.employeeId !== employeeId) continue
      for (const day of eachDayOfInterval({ start: new Date(leave.startDate.slice(0, 10)), end: new Date(leave.endDate.slice(0, 10)) })) {
        days.add(format(day, 'yyyy-MM-dd'))
      }
    }
    return days
  }, [calendar, employeeId])

  const today = startOfDay(new Date())
  const todayKey = format(today, 'yyyy-MM-dd')
  const days = eachDayOfInterval({ start: startOfMonth(month), end: endOfMonth(month) })
  const leading = (getDay(startOfMonth(month)) + 6) % 7
  const workingDaysSoFar = days.filter((day) => !isWeekend(day) && !isAfter(day, today)).length

  const describe = (day: Date): { kind: Kind; label?: string } => {
    const key = format(day, 'yyyy-MM-dd')
    const record = byDay.get(key)
    if (record?.status === 'ABSENT') return { kind: 'absent', label: 'Absent' }
    if (record?.status === 'LATE') return { kind: 'late', label: 'Late' }
    if (record?.checkInAt) return { kind: 'present', label: record.totalWorkMinutes > 0 ? formatHm(record.totalWorkMinutes) : 'In' }
    if (leaveDays.has(key)) return { kind: 'leave', label: 'Leave' }
    if (holidays.has(key)) return { kind: 'holiday', label: holidays.get(key) }
    if (isWeekend(day)) return { kind: 'weekend' }
    if (isAfter(day, today)) return { kind: 'future' }
    return { kind: 'none' }
  }

  const navButton =
    'flex h-9 w-9 items-center justify-center rounded-full border border-border-base text-on-surface transition-colors hover:bg-page disabled:opacity-40'

  return (
    <section className="rounded-[20px] border border-border-soft bg-surface-container-lowest p-5 sm:p-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold leading-tight text-on-surface">{format(month, 'MMMM yyyy')}</h2>
          <p className="mt-0.5 text-[13px] text-ink-muted">
            {isCurrent ? `${workingDaysSoFar} working days so far` : `${days.filter((day) => !isWeekend(day)).length} working days`} · Mon–Fri
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setMonth((value) => subMonths(value, 1))} className={navButton} aria-label="Previous month">
            <ChevronLeft size={16} />
          </button>
          <button type="button" onClick={() => setMonth((value) => addMonths(value, 1))} disabled={isCurrent} className={navButton} aria-label="Next month">
            <ChevronRight size={16} />
          </button>
          <button
            type="button"
            onClick={() => document.getElementById(ATTENDANCE_REPORT_ID)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
            className="flex h-9 items-center gap-2 rounded-full border border-border-base bg-header px-4 text-sm font-semibold text-on-surface transition-colors hover:bg-page"
          >
            <Download size={15} strokeWidth={1.8} />
            Report
          </button>
        </div>
      </header>

      <div className="mt-5 grid grid-cols-7 gap-2 text-center text-xs font-medium text-ink-muted">
        {WEEKDAYS.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-7 gap-2">
        {Array.from({ length: leading }, (_, index) => (
          <span key={`blank-${index}`} />
        ))}
        {days.map((day) => {
          const { kind, label } = describe(day)
          const key = format(day, 'yyyy-MM-dd')
          const isToday = key === todayKey
          return (
            <div
              key={key}
              title={label}
              className={`flex min-h-[56px] flex-col justify-between rounded-[12px] px-2.5 py-2 text-xs ${CELL[kind]} ${
                isToday ? 'ring-2 ring-accent ring-offset-2 ring-offset-surface-container-lowest' : ''
              }`}
            >
              <span className="text-[13px] font-semibold tabular-nums">{format(day, 'd')}</span>
              {label && <span className="truncate text-[11px] font-medium tabular-nums">{label}</span>}
            </div>
          )
        })}
      </div>

      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-ink-muted" aria-label="Legend">
        {LEGEND.map((item) => (
          <li key={item.kind} className="flex items-center gap-1.5">
            <span className={`h-2.5 w-2.5 rounded-[3px] ${item.swatch}`} aria-hidden="true" />
            {item.label}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default MonthCalendarCard
