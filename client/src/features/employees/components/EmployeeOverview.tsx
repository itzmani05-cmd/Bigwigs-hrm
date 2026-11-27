import { useQuery } from '@tanstack/react-query'
import { addMonths, endOfMonth, format, getDate, getDay, isSameMonth, startOfMonth } from 'date-fns'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useAuth } from '@/shared/context/AuthContext'
import { useApprovedLeaveDays } from '@/features/attendance/hooks/useApprovedLeaveDays'
import { fetchAttendanceForMonth, todayKeyInCompanyZone } from '@/features/attendance/api/attendanceQueries'
import { isAbsenceCoveredByLeave } from '@/features/attendance/utils/attendanceRules'
import { formatMinutes } from '@/shared/utils/duration'
import type { Attendance, Employee } from '@/shared/types/api'
import { minutesOf, shiftLengthMinutes, timeOf } from '@/features/companySetup/utils/shiftTime'
import { Skeleton, SkeletonRegion } from '@/shared/components/ui/Skeleton'
import EmployeeTimeline from './EmployeeTimeline'
import { GrowBar } from '@/shared/components/anim/GrowBar'

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

type DayKind = 'present' | 'late' | 'absent' | 'none'

const kindOf = (record: Attendance | undefined): DayKind => {
  if (!record) return 'none'
  if (record.status === 'LATE') return 'late'
  if (record.status === 'ABSENT') return 'absent'
  if (record.checkInAt) return 'present'
  return 'none'
}

const DAY_CLASS: Record<DayKind, string> = {
  present: 'bg-accent text-on-accent',
  late: 'bg-warning-dot text-on-accent',
  absent: 'border border-danger-dot bg-header text-danger-dot',
  none: 'bg-page text-ink-muted',
}

const clock = (iso: string | null | undefined) => (iso ? format(new Date(iso), 'HH:mm') : '—')

/** Minutes worked so far: the day's total once checked out, otherwise time since check-in less breaks. */
const workedMinutes = (record: Attendance) => {
  if (record.checkOutAt || !record.checkInAt) return record.totalWorkMinutes
  const since = Math.floor((Date.now() - new Date(record.checkInAt).getTime()) / 60_000)
  return Math.max(0, since - record.totalBreakMinutes)
}

/** Overview tab of the employee profile: this month's attendance as a calendar, today's check-in, and the activity feed. */
const EmployeeOverview = ({ employee, onOpenAttendance }: { employee: Employee; onOpenAttendance?: () => void }) => {
  const { hasPermission } = useAuth()
  const canAttendance = hasPermission('attendance:read-all')
  const [month, setMonth] = useState(() => startOfMonth(new Date()))
  const isCurrentMonth = isSameMonth(month, new Date())

  const { data: attendance, isLoading } = useQuery({
    queryKey: ['attendance', 'month', employee.id, format(month, 'yyyy-MM'), 'overview'],
    queryFn: () => fetchAttendanceForMonth(employee.id, month),
    enabled: canAttendance,
  })
  const { leaveDays } = useApprovedLeaveDays(employee.id, month.getFullYear(), canAttendance)
  const records = useMemo(
    () => (attendance ?? []).filter((record) => !isAbsenceCoveredByLeave(record, leaveDays)),
    [attendance, leaveDays],
  )
  const byDay = useMemo(() => new Map(records.map((record) => [record.attendanceDate.slice(0, 10), record])), [records])
  const count = (status: string) => records.filter((record) => record.status === status).length
  const totalWorked = records.reduce((sum, record) => sum + record.totalWorkMinutes, 0)

  const todayKey = todayKeyInCompanyZone()
  const today = byDay.get(todayKey)
  const shift = employee.shift
  const shiftMinutes = shift ? shiftLengthMinutes(shift) : 0
  const worked = today ? workedMinutes(today) : 0
  const progress = shiftMinutes ? Math.min(100, Math.round((worked / shiftMinutes) * 100)) : 0
  const minutesToShiftEnd = shift
    ? (() => {
        const now = new Date()
        return minutesOf(timeOf(shift.endTime)) - (now.getHours() * 60 + now.getMinutes())
      })()
    : 0

  const first = startOfMonth(month)
  const leading = (getDay(first) + 6) % 7
  const days = Array.from({ length: getDate(endOfMonth(month)) }, (_, index) => index + 1)
  const stats = [
    { label: 'Present', value: String(records.filter((record) => record.checkInAt).length), dot: 'bg-accent' },
    { label: 'Late', value: String(count('LATE')), dot: 'bg-warning-dot' },
    { label: 'Absent', value: String(count('ABSENT')), dot: 'bg-danger-dot' },
    { label: 'Worked', value: formatMinutes(totalWorked), dot: 'bg-outline' },
  ]

  const navButton =
    'flex h-8 w-8 items-center justify-center rounded-[10px] border border-border-base text-on-surface transition-colors hover:bg-page'

  return (
    <div className="space-y-6">
      {canAttendance && (
        <section className="rounded-[20px] border border-border-soft bg-surface-container-lowest p-5 sm:p-6">
          <header className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-on-surface">Attendance · {format(month, 'MMMM yyyy')}</h2>
              <p className="mt-0.5 text-[13px] text-ink-muted">
                {records.length
                  ? `${records.length} ${records.length === 1 ? 'day' : 'days'} recorded`
                  : 'No attendance recorded yet'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMonth((value) => addMonths(value, -1))}
                className={navButton}
                aria-label="Previous month"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => setMonth((value) => addMonths(value, 1))}
                disabled={isCurrentMonth}
                className={`${navButton} disabled:opacity-40`}
                aria-label="Next month"
              >
                <ChevronRight size={16} />
              </button>
              {onOpenAttendance && (
                <button
                  type="button"
                  onClick={onOpenAttendance}
                  className="ml-1 text-sm font-semibold text-sidebar-accent hover:underline"
                >
                  Full log →
                </button>
              )}
            </div>
          </header>

          {isLoading ? (
            <SkeletonRegion label="Loading attendance" className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {Array.from({ length: 4 }, (_, index) => (
                <Skeleton key={index} className="h-[58px] rounded-control" />
              ))}
            </SkeletonRegion>
          ) : (
            <>
              <dl className="mt-4 grid grid-cols-2 border-y border-border-soft sm:grid-cols-4">
                {stats.map((item, index) => (
                  <div key={item.label} className={`px-4 py-3 ${index > 0 ? 'sm:border-l sm:border-border-soft' : ''}`}>
                    <dt className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-ink-muted">
                      <span className={`h-2 w-2 rounded-full ${item.dot}`} aria-hidden="true" />
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-[28px] font-medium leading-none tracking-[-0.02em] tabular-nums text-on-surface">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,280px)]">
                <div>
                  <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-medium text-ink-muted">
                    {WEEKDAYS.map((day) => (
                      <span key={day} className="py-1">
                        {day}
                      </span>
                    ))}
                  </div>
                  <div className="mt-1 grid grid-cols-7 gap-1.5">
                    {Array.from({ length: leading }, (_, index) => (
                      <span key={`blank-${index}`} />
                    ))}
                    {days.map((day) => {
                      const key = format(new Date(month.getFullYear(), month.getMonth(), day), 'yyyy-MM-dd')
                      const kind = kindOf(byDay.get(key))
                      const isToday = key === todayKey
                      return (
                        <span
                          key={day}
                          title={kind === 'none' ? undefined : kind}
                          className={`flex h-10 items-center justify-center rounded-[10px] text-sm font-medium tabular-nums ${DAY_CLASS[kind]} ${
                            isToday ? 'ring-2 ring-accent ring-offset-2 ring-offset-surface-container-lowest' : ''
                          }`}
                        >
                          {day}
                        </span>
                      )
                    })}
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-muted">
                    <li className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-[3px] bg-accent" /> Present
                    </li>
                    <li className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-[3px] bg-warning-dot" /> Late
                    </li>
                    <li className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-[3px] border border-danger-dot" /> Absent
                    </li>
                    <li className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-[3px] bg-page" /> No record / before joining
                    </li>
                  </ul>
                </div>

                {isCurrentMonth && (
                  <div className="self-start rounded-[16px] bg-page p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-ink-muted">
                      Today · {format(new Date(), 'EEE dd MMM')}
                    </p>
                    <dl className="mt-3 space-y-2 text-sm">
                      <div className="flex justify-between gap-3">
                        <dt className="text-ink-muted">Check-in</dt>
                        <dd className="font-semibold tabular-nums text-on-surface">{clock(today?.checkInAt)}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-ink-muted">Check-out</dt>
                        <dd className="font-semibold tabular-nums text-on-surface">{clock(today?.checkOutAt)}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-ink-muted">{today?.checkOutAt ? 'Worked' : 'Worked so far'}</dt>
                        <dd className="font-semibold tabular-nums text-on-surface">
                          {today?.checkInAt ? formatMinutes(worked) : '—'}
                        </dd>
                      </div>
                    </dl>
                    {shift && today?.checkInAt && (
                      <>
                        <div className="mt-3 h-1.5 w-full rounded-full bg-surface-container" aria-hidden="true">
                          <GrowBar className="h-full rounded-full bg-accent" style={{ width: `${progress}%` }} />
                        </div>
                        <p className="mt-2 text-xs text-ink-muted">
                          {minutesToShiftEnd > 0
                            ? `Shift ends ${timeOf(shift.endTime)} · ${minutesToShiftEnd} min left`
                            : `Shift ended ${timeOf(shift.endTime)}`}
                        </p>
                      </>
                    )}
                    {!today?.checkInAt && <p className="mt-3 text-xs text-ink-muted">Not checked in yet today.</p>}
                  </div>
                )}
              </div>
            </>
          )}
        </section>
      )}

      <EmployeeTimeline employeeId={employee.id} />
    </div>
  )
}

export default EmployeeOverview
