import { useQuery } from '@tanstack/react-query'
import { addDays, addMonths, addWeeks, format, parseISO } from 'date-fns'
import { ChevronLeft, ChevronRight, Download } from 'lucide-react'
import { useState } from 'react'
import { Card } from '../../components/ui/Card'
import { buttonClass } from '../../components/ui/Button'
import { filterFieldClass } from '../../components/ui/FilterBar'
import PageHeader from '../../components/ui/PageHeader'
import { EmptyState, ErrorState } from '../../components/ui/States'
import { TableSkeleton } from '../../components/ui/Skeleton'
import Tabs from '../../components/ui/Tabs'
import { useAuth } from '../../context/AuthContext'
import { api, getApiErrorMessage } from '../../lib/api'
import { todayKeyInCompanyZone } from '../../lib/attendanceQueries'
import { downloadReportCsv, fetchAttendanceReport, type ReportPeriod } from '../../lib/attendanceReport'
import { formatMinutes } from '../../lib/duration'
import type { Department } from '../../types/api'

const PERIOD_TABS: Array<{ id: ReportPeriod; label: string }> = [
  { id: 'daily', label: 'Daily' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'monthly', label: 'Monthly' },
]

const stepDate = (date: Date, period: ReportPeriod, direction: -1 | 1) =>
  period === 'daily' ? addDays(date, direction) : period === 'weekly' ? addWeeks(date, direction) : addMonths(date, direction)

const AttendanceReportsPage = () => {
  const { hasPermission } = useAuth()
  const canFilter = hasPermission('attendance:read-all')
  const [period, setPeriod] = useState<ReportPeriod>('daily')
  const [anchor, setAnchor] = useState(() => parseISO(todayKeyInCompanyZone()))
  const [departmentId, setDepartmentId] = useState('')
  const todayKey = todayKeyInCompanyZone()
  const dateKey = format(anchor, 'yyyy-MM-dd')

  const { data: departments } = useQuery({
    queryKey: ['departments'],
    queryFn: async () => (await api.get<Department[]>('/departments')).data,
    enabled: canFilter,
  })

  const { data, isLoading, error } = useQuery({
    queryKey: ['attendance', 'report', period, dateKey, departmentId],
    queryFn: () => fetchAttendanceReport({ period, date: dateKey, departmentId: departmentId || undefined }),
  })

  const label = data
    ? period === 'daily'
      ? format(parseISO(data.fromDate), 'EEEE, d MMM yyyy')
      : period === 'weekly'
        ? `${format(parseISO(data.fromDate), 'd MMM')} – ${format(parseISO(data.toDate), 'd MMM yyyy')}`
        : format(parseISO(data.fromDate), 'MMMM yyyy')
    : ''
  const canGoForward = data ? data.toDate < todayKey : false

  const tiles = data
    ? [
        { label: 'Present', value: data.totals.present, tone: 'text-success-text' },
        { label: 'Late', value: data.totals.late, tone: 'text-warning-text' },
        { label: 'Early checkout', value: data.totals.earlyCheckout, tone: 'text-info-text' },
        { label: 'Absent', value: data.totals.absent, tone: 'text-danger-text' },
        { label: 'Hours worked', value: formatMinutes(data.totals.workMinutes), tone: 'text-on-surface' },
      ]
    : []

  return (
    <div className="space-y-6">
      <PageHeader
        title="Attendance reports"
        subtitle="Daily, weekly and monthly attendance summaries."
        actions={
          <button
            type="button"
            disabled={!data || data.rows.length === 0}
            onClick={() => data && downloadReportCsv(data)}
            className={`${buttonClass('secondary')} flex items-center gap-1.5 disabled:opacity-50`}
          >
            <Download size={16} /> Download CSV
          </button>
        }
      />

      <Tabs
        tabs={PERIOD_TABS}
        value={period}
        onChange={(next) => {
          setPeriod(next)
          setAnchor(parseISO(todayKeyInCompanyZone()))
        }}
      />

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1">
          <button type="button" aria-label="Previous period" onClick={() => setAnchor((a) => stepDate(a, period, -1))} className="rounded-control p-2 hover:bg-surface-container-low">
            <ChevronLeft size={18} />
          </button>
          <span className="min-w-52 text-center text-sm font-semibold text-on-surface">{label}</span>
          <button type="button" aria-label="Next period" disabled={!canGoForward} onClick={() => setAnchor((a) => stepDate(a, period, 1))} className="rounded-control p-2 hover:bg-surface-container-low disabled:opacity-30">
            <ChevronRight size={18} />
          </button>
        </div>
        {canFilter && (
          <select value={departmentId} onChange={(e) => setDepartmentId(e.target.value)} className={filterFieldClass} aria-label="Department">
            <option value="">All departments</option>
            {(departments ?? []).map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </select>
        )}
      </div>

      {isLoading ? (
        <TableSkeleton />
      ) : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load the report.')} />
      ) : data ? (
        <>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
            {tiles.map((tile) => (
              <Card key={tile.label} className="p-4">
                <p className="text-caption font-semibold uppercase tracking-wide text-on-surface-variant">{tile.label}</p>
                <p className={`mt-1 text-2xl font-bold ${tile.tone}`}>{tile.value}</p>
              </Card>
            ))}
          </div>

          {data.rows.length === 0 ? (
            <EmptyState message="No attendance recorded" hint="There are no attendance records for this period." />
          ) : (
            <Card className="overflow-x-auto p-0">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="bg-surface-container-low text-caption uppercase tracking-wide text-on-surface-variant">
                  <tr>
                    <th className="px-4 py-3">Employee</th>
                    <th className="px-4 py-3">Department</th>
                    <th className="px-4 py-3 text-right">Present</th>
                    <th className="px-4 py-3 text-right">Late</th>
                    <th className="px-4 py-3 text-right">Early out</th>
                    <th className="px-4 py-3 text-right">Absent</th>
                    <th className="px-4 py-3 text-right">Hours worked</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-base">
                  {data.rows.map((row) => (
                    <tr key={row.employeeId} className="hover:bg-surface-container-low/60">
                      <td className="px-4 py-3">
                        <p className="font-semibold text-on-surface">{row.name}</p>
                        <p className="text-caption text-on-surface-variant">{row.employeeCode}</p>
                      </td>
                      <td className="px-4 py-3 text-on-surface-variant">{row.department ?? '—'}</td>
                      <td className="px-4 py-3 text-right">{row.present}</td>
                      <td className="px-4 py-3 text-right">{row.late}</td>
                      <td className="px-4 py-3 text-right">{row.earlyCheckout}</td>
                      <td className="px-4 py-3 text-right">{row.absent}</td>
                      <td className="px-4 py-3 text-right font-semibold">{formatMinutes(row.workMinutes)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          )}
        </>
      ) : null}
    </div>
  )
}

export default AttendanceReportsPage
