import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { addDays, addMonths, addWeeks, format, parseISO } from 'date-fns'
import { ChevronLeft, ChevronRight, Download } from 'lucide-react'
import { useState } from 'react'
import { buttonClass } from '@/shared/components/ui/Button'
import FilterBar from '@/shared/components/ui/FilterBar'
import {
  tableBusyClass,
  tableClass,
  tableFrameClass,
  tbodyClass,
  tdClass,
  thClass,
  theadClass,
  trClass,
} from '@/shared/components/ui/tableStyles'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'
import DayWiseAttendance from '@/features/attendance/components/DayWiseAttendance'
import Tabs from '@/shared/components/ui/Tabs'
import { useAuth } from '@/shared/context/AuthContext'
import { getApiErrorMessage } from '@/shared/api/client'
import { todayKeyInCompanyZone } from '@/features/attendance/api/attendanceQueries'
import { downloadReportCsv, fetchAttendanceReport, type ReportPeriod } from '@/features/attendance/api/attendanceReport'
import { formatMinutes } from '@/shared/utils/duration'

const PERIOD_TABS: Array<{ id: ReportPeriod; label: string }> = [
  { id: 'daily', label: 'Daily' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'monthly', label: 'Monthly' },
]

const stepDate = (date: Date, period: ReportPeriod, direction: -1 | 1) =>
  period === 'daily'
    ? addDays(date, direction)
    : period === 'weekly'
      ? addWeeks(date, direction)
      : addMonths(date, direction)

const AttendanceReportsPage = () => {
  // /attendance is always the signed-in person's own attendance; the whole-company view lives on /attendance/team.
  const { profile } = useAuth()
  const employeeId = profile?.employeeId ?? undefined
  const [period, setPeriod] = useState<ReportPeriod>('daily')
  const [anchor, setAnchor] = useState(() => parseISO(todayKeyInCompanyZone()))
  const todayKey = todayKeyInCompanyZone()
  const dateKey = format(anchor, 'yyyy-MM-dd')

  const { data, isLoading, error, isPlaceholderData } = useQuery({
    queryKey: ['attendance', 'report', 'own', employeeId, period, dateKey],
    enabled: Boolean(employeeId),
    // Keep the figures on screen while the next period or department loads.
    placeholderData: keepPreviousData,
    queryFn: () => fetchAttendanceReport({ period, date: dateKey, employeeId }),
  })

  const label = data
    ? period === 'daily'
      ? format(parseISO(data.fromDate), 'EEEE, d MMM yyyy')
      : period === 'weekly'
        ? `${format(parseISO(data.fromDate), 'd MMM')} – ${format(parseISO(data.toDate), 'd MMM yyyy')}`
        : format(parseISO(data.fromDate), 'MMMM yyyy')
    : ''
  const canGoForward = data ? data.toDate < todayKey : false

  const count = (value: number) => (
    <span className={value === 0 ? 'text-on-surface-variant' : 'text-on-surface'}>{value}</span>
  )

  return (
    <div className="space-y-4">
      <Tabs
        tabs={PERIOD_TABS}
        value={period}
        onChange={(next) => {
          setPeriod(next)
          setAnchor(parseISO(todayKeyInCompanyZone()))
        }}
      />

      <FilterBar
        compact
        trailing={
          <button
            type="button"
            disabled={!data || data.rows.length === 0}
            onClick={() => data && downloadReportCsv(data)}
            className={buttonClass('secondary')}
          >
            <Download size={16} /> Download CSV
          </button>
        }
      >
        <div className="flex h-9 items-center rounded-control border border-border-base bg-surface-container-lowest">
          <button
            type="button"
            aria-label="Previous period"
            onClick={() => setAnchor((a) => stepDate(a, period, -1))}
            className="flex h-9 w-9 items-center justify-center text-on-surface-variant transition-colors hover:bg-surface-container-low"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="min-w-44 px-2 text-center text-[13px] font-semibold tabular-nums text-on-surface">
            {label || '…'}
          </span>
          <button
            type="button"
            aria-label="Next period"
            disabled={!canGoForward}
            onClick={() => setAnchor((a) => stepDate(a, period, 1))}
            className="flex h-9 w-9 items-center justify-center text-on-surface-variant transition-colors hover:bg-surface-container-low disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </FilterBar>

      {isLoading ? (
        <TableSkeleton />
      ) : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load the report.')} />
      ) : data ? (
        <>
          {data.rows.length === 0 ? (
            <EmptyState message="No attendance recorded" hint="There are no attendance records for this period." />
          ) : (
            <div className={tableFrameClass}>
              {/* Below desktop width: one card per person instead of a cut-off table. */}
              <ul className={`divide-y divide-border-base lg:hidden ${isPlaceholderData ? tableBusyClass : ''}`}>
                {data.rows.map((row) => (
                  <li key={row.employeeId} className="px-4 py-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-medium text-on-surface">Total hours</span>
                      <span className="shrink-0 text-sm font-semibold tabular-nums text-on-surface">
                        {formatMinutes(row.workMinutes)}
                      </span>
                    </div>
                    <p className="mt-1.5 pl-11 text-xs tabular-nums text-on-surface-variant">
                      Present {row.present} · Late {row.late} · Early out {row.earlyCheckout} · Absent {row.absent}
                    </p>
                    <p className="mt-0.5 pl-11 text-xs tabular-nums text-on-surface-variant">
                      Permission {row.permissionLeave} · Half-day permission {row.halfDayPermission} · LOP{' '}
                      {row.lopLeave}
                    </p>
                  </li>
                ))}
              </ul>
              <div
                className={`hidden overflow-x-auto table-scroll transition-opacity lg:block ${isPlaceholderData ? tableBusyClass : ''}`}
                aria-busy={isPlaceholderData}
              >
                <table className={tableClass}>
                  <thead className={theadClass}>
                    <tr>
                      <th className={`${thClass} text-right`}>Present</th>
                      <th className={`${thClass} text-right`}>Late</th>
                      <th className={`${thClass} text-right`}>Early out</th>
                      <th className={`${thClass} text-right`}>Absent</th>
                      <th className={`${thClass} text-right`}>Permission leave</th>
                      <th className={`${thClass} text-right`}>Half day permission</th>
                      <th className={`${thClass} text-right`}>LOP leave</th>
                      <th className={`${thClass} text-right`}>Hours worked</th>
                    </tr>
                  </thead>
                  <tbody className={tbodyClass}>
                    {data.rows.map((row) => (
                      <tr key={row.employeeId} className={trClass}>
                        <td className={`${tdClass} text-right tabular-nums`}>{count(row.present)}</td>
                        <td className={`${tdClass} text-right tabular-nums`}>{count(row.late)}</td>
                        <td className={`${tdClass} text-right tabular-nums`}>{count(row.earlyCheckout)}</td>
                        <td className={`${tdClass} text-right tabular-nums`}>{count(row.absent)}</td>
                        <td className={`${tdClass} text-right tabular-nums`}>{count(row.permissionLeave)}</td>
                        <td className={`${tdClass} text-right tabular-nums`}>{count(row.halfDayPermission)}</td>
                        <td className={`${tdClass} text-right tabular-nums`}>{count(row.lopLeave)}</td>
                        <td className={`${tdClass} text-right font-semibold tabular-nums text-on-surface`}>
                          {formatMinutes(row.workMinutes)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      ) : null}

      {data && period !== 'daily' && (
        <DayWiseAttendance fromDate={data.fromDate} toDate={data.toDate} paginate={period === 'monthly'} />
      )}
    </div>
  )
}

export default AttendanceReportsPage
