import { keepPreviousData, useQueries, useQuery } from '@tanstack/react-query'
import { addMonths, format, startOfMonth, subMonths } from 'date-fns'
import {
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Clock,
  Hourglass,
  LogOut,
  Percent,
  Timer,
  UserCheck,
  UserX,
  Wallet,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { getApiErrorMessage } from '../../lib/api'
import { fetchAttendanceReport, type AttendanceReport } from '../../lib/attendanceReport'
import { formatMinutes } from '../../lib/duration'
import AttendanceCalendar from '../attendance/AttendanceCalendar'
import { Card, CardHeader } from '../ui/Card'
import { TableSkeleton } from '../ui/Skeleton'
import StatTile from '../ui/StatTile'
import { ErrorState } from '../ui/States'
import { tableClass, tableFrameClass, tbodyClass, tdClass, thClass, theadClass, trClass } from '../ui/tableStyles'

const MONTHS_BACK = 6

/** Share of recorded working days the person turned up (present, late or left early) rather than absent. */
const attendanceRate = (totals: AttendanceReport['totals']) => {
  const attended = totals.present + totals.late + totals.earlyCheckout
  const recorded = attended + totals.absent
  return recorded === 0 ? null : Math.round((attended / recorded) * 100)
}

const rateText = (rate: number | null) => (rate === null ? '—' : `${rate}%`)

/** One employee's attendance: monthly totals, a calendar and a six-month trend. */
const EmployeeAttendanceSection = ({ employeeId }: { employeeId: string }) => {
  const [month, setMonth] = useState(() => startOfMonth(new Date()))
  const dateKey = format(month, 'yyyy-MM-dd')
  const isCurrentMonth = format(month, 'yyyy-MM') === format(new Date(), 'yyyy-MM')

  const { data, isLoading, error } = useQuery({
    queryKey: ['attendance', 'report', 'employee', employeeId, 'monthly', dateKey],
    queryFn: () => fetchAttendanceReport({ period: 'monthly', date: dateKey, employeeId }),
    placeholderData: keepPreviousData,
  })

  const trendMonths = useMemo(
    () => Array.from({ length: MONTHS_BACK }, (_, index) => startOfMonth(subMonths(new Date(), index))),
    [],
  )
  const trend = useQueries({
    queries: trendMonths.map((trendMonth) => ({
      queryKey: ['attendance', 'report', 'employee', employeeId, 'monthly', format(trendMonth, 'yyyy-MM-dd')],
      queryFn: () => fetchAttendanceReport({ period: 'monthly', date: format(trendMonth, 'yyyy-MM-dd'), employeeId }),
      staleTime: 60_000,
    })),
  })

  const totals = data?.totals
  const row = data?.rows[0]
  const rate = totals ? attendanceRate(totals) : null
  const workedDays = totals ? totals.present + totals.late + totals.earlyCheckout : 0
  const avgMinutes = totals && workedDays > 0 ? Math.round(totals.workMinutes / workedDays) : 0

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader
          title="Attendance statistics"
          subtitle={`Totals for ${format(month, 'MMMM yyyy')}.`}
          action={
            <div className="flex items-center rounded-control border border-border-base bg-surface-container-lowest">
              <button
                type="button"
                aria-label="Previous month"
                onClick={() => setMonth((current) => subMonths(current, 1))}
                className="flex h-9 w-9 items-center justify-center text-on-surface-variant transition-colors hover:bg-surface-container-low"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="min-w-28 px-2 text-center text-sm font-semibold tabular-nums text-on-surface">
                {format(month, 'MMM yyyy')}
              </span>
              <button
                type="button"
                aria-label="Next month"
                disabled={isCurrentMonth}
                onClick={() => setMonth((current) => addMonths(current, 1))}
                className="flex h-9 w-9 items-center justify-center text-on-surface-variant transition-colors hover:bg-surface-container-low disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          }
        />

        {isLoading ? (
          <TableSkeleton />
        ) : error ? (
          <ErrorState message={getApiErrorMessage(error, 'Could not load attendance statistics.')} />
        ) : totals ? (
          <div className="grid grid-cols-2 gap-gutter md:grid-cols-3 xl:grid-cols-4">
            <StatTile
              label="Attendance rate"
              value={rateText(rate)}
              icon={Percent}
              tone="primary"
              sublabel="Of recorded working days"
            />
            <StatTile label="Present" value={totals.present} icon={UserCheck} tone="success" />
            <StatTile
              label="Late"
              value={totals.late}
              icon={Clock}
              tone="warning"
              sublabel={totals.lateMinutes ? `${formatMinutes(totals.lateMinutes)} in total` : undefined}
            />
            <StatTile label="Early checkout" value={totals.earlyCheckout} icon={LogOut} tone="warning" />
            <StatTile label="Absent" value={totals.absent} icon={UserX} tone="danger" alert={totals.absent > 0} />
            <StatTile
              label="Hours worked"
              value={formatMinutes(totals.workMinutes)}
              icon={Timer}
              tone="primary"
              sublabel={avgMinutes ? `${formatMinutes(avgMinutes)} per day` : undefined}
            />
            <StatTile
              label="Break time"
              value={formatMinutes(row?.breakMinutes ?? 0)}
              icon={Hourglass}
              tone="neutral"
            />
            <StatTile
              label="Leave"
              value={totals.permissionLeave + totals.halfDayPermission + totals.lopLeave}
              icon={Wallet}
              tone="neutral"
              sublabel={`Permission ${totals.permissionLeave} · Half-day ${totals.halfDayPermission} · LOP ${totals.lopLeave}`}
            />
          </div>
        ) : null}
      </Card>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[19rem_minmax(0,1fr)]">
        <AttendanceCalendar employeeId={employeeId} month={month} title="Calendar" />

        <Card className="p-0">
          <div className="flex items-center gap-3 border-b border-border-base px-5 py-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-primary/10 text-primary">
              <CalendarCheck size={18} />
            </span>
            <div>
              <h3 className="text-base font-bold text-on-surface">Last {MONTHS_BACK} months</h3>
              <p className="text-sm text-on-surface-variant">Month-by-month attendance trend.</p>
            </div>
          </div>
          <div className={tableFrameClass}>
            <div className="overflow-x-auto table-scroll">
              <table className={tableClass}>
                <thead className={theadClass}>
                  <tr>
                    <th className={thClass}>Month</th>
                    <th className={`${thClass} text-right`}>Present</th>
                    <th className={`${thClass} text-right`}>Late</th>
                    <th className={`${thClass} text-right`}>Early out</th>
                    <th className={`${thClass} text-right`}>Absent</th>
                    <th className={`${thClass} text-right`}>Hours worked</th>
                    <th className={`${thClass} text-right`}>Rate</th>
                  </tr>
                </thead>
                <tbody className={tbodyClass}>
                  {trendMonths.map((trendMonth, index) => {
                    const query = trend[index]
                    const t = query.data?.totals
                    return (
                      <tr key={trendMonth.toISOString()} className={trClass}>
                        <td className={`${tdClass} font-semibold text-on-surface`}>
                          {format(trendMonth, 'MMMM yyyy')}
                        </td>
                        {t ? (
                          <>
                            <td className={`${tdClass} text-right tabular-nums`}>{t.present}</td>
                            <td className={`${tdClass} text-right tabular-nums`}>{t.late}</td>
                            <td className={`${tdClass} text-right tabular-nums`}>{t.earlyCheckout}</td>
                            <td className={`${tdClass} text-right tabular-nums`}>{t.absent}</td>
                            <td className={`${tdClass} text-right tabular-nums`}>{formatMinutes(t.workMinutes)}</td>
                            <td className={`${tdClass} text-right font-semibold tabular-nums text-on-surface`}>
                              {rateText(attendanceRate(t))}
                            </td>
                          </>
                        ) : (
                          <td colSpan={6} className={`${tdClass} text-right text-on-surface-variant`}>
                            {query.isError ? 'Could not load' : 'Loading…'}
                          </td>
                        )}
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default EmployeeAttendanceSection
