import { useQuery } from '@tanstack/react-query'
import { addDays, addMonths, addWeeks, endOfWeek, format, parseISO, startOfWeek } from 'date-fns'
import { ChevronLeft, ChevronRight, Clock, Download, LogOut, Pencil, Plus, UserCheck, UserX } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ManualAttendanceModal from '../../components/attendance/ManualAttendanceModal'
import RequirePermission from '../../components/layout/RequirePermission'
import Avatar from '../../components/ui/Avatar'
import Badge from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import { EmptyState, ErrorState } from '../../components/ui/States'
import { TableSkeleton } from '../../components/ui/Skeleton'
import StatTile from '../../components/ui/StatTile'
import TableFooter from '../../components/ui/TableFooter'
import { useAuth } from '../../context/AuthContext'
import { toast } from 'sonner'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import { downloadReportCsv, fetchAttendanceReport } from '../../lib/attendanceReport'
import { fetchTeamAttendance, monthRange, todayKeyInCompanyZone } from '../../lib/attendanceQueries'
import { formatMinutes } from '../../lib/duration'
import type { Attendance, Department, Employee, PaginatedResult } from '../../types/api'
import { formatDate, formatTime } from '../../lib/format'
import { employeePhotoSrc } from '../../lib/employeePhoto'
import FilterBar, { filterFieldClass } from '../../components/ui/FilterBar'
import PageHeader from '../../components/ui/PageHeader'

const PAGE_SIZE = 15
/** The "not checked in" list can hold hundreds of people; show it in batches. */
const NOT_CHECKED_IN_STEP = 50

const STATUS_OPTIONS = [
  { value: '', label: 'All statuses' },
  { value: 'PRESENT', label: 'Present' },
  { value: 'LATE', label: 'Late' },
  { value: 'EARLY_CHECKOUT', label: 'Early checkout' },
  { value: 'ABSENT', label: 'Absent' },
]

const selectClass = filterFieldClass

const employeeName = (employee: { firstName: string; lastName: string | null; displayName?: string | null }) =>
  employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' ')

type ViewMode = 'day' | 'week' | 'month'

const weekRange = (date: Date) => ({
  fromDate: format(startOfWeek(date, { weekStartsOn: 1 }), 'yyyy-MM-dd'),
  toDate: format(endOfWeek(date, { weekStartsOn: 1 }), 'yyyy-MM-dd'),
})

const TeamAttendancePageContent = () => {
  // Opens on today's attendance (company timezone); switch to Month for the full month.
  const [view, setView] = useState<ViewMode>('day')
  const [anchor, setAnchor] = useState(() => parseISO(todayKeyInCompanyZone()))
  const [page, setPage] = useState(1)
  // Dashboard chips deep-link here with ?status=LATE.
  const [searchParams] = useSearchParams()
  const [status, setStatus] = useState(() => {
    const requested = searchParams.get('status') ?? ''
    return STATUS_OPTIONS.some((option) => option.value === requested) ? requested : ''
  })
  const [departmentId, setDepartmentId] = useState('')
  const [employeeId, setEmployeeId] = useState('')
  // null = closed, 'new' = mark a missing day, Attendance = correct / check out that record
  const [manualTarget, setManualTarget] = useState<Attendance | 'new' | null>(null)
  // Employee picked from the "not checked in" list, pre-filled into the Mark form.
  const [markEmployeeId, setMarkEmployeeId] = useState<string | undefined>(undefined)
  const { hasPermission } = useAuth()
  const canCorrect = hasPermission('attendance:correct')

  const { data: departments } = useQuery({
    queryKey: ['departments'],
    queryFn: async () => (await api.get<Department[]>('/departments')).data,
  })

  const { data: employees } = useQuery({
    queryKey: ['employees', 'for-attendance-filter'],
    queryFn: async () => (await api.get<PaginatedResult<Employee>>('/employees', { params: { limit: 500 } })).data.items,
  })

  const todayKey = todayKeyInCompanyZone()
  const dayKey = format(anchor, 'yyyy-MM-dd')
  const range = view === 'day' ? { fromDate: dayKey, toDate: dayKey } : view === 'week' ? weekRange(anchor) : monthRange(anchor)
  const rangeKey = `${range.fromDate}_${range.toDate}`
  const isToday = view === 'day' && dayKey === todayKey
  const canGoForward = view === 'day' ? dayKey < todayKey : view === 'week' ? range.toDate < todayKey : format(anchor, 'yyyy-MM') < todayKey.slice(0, 7)

  const { data, isLoading, error } = useQuery({
    queryKey: ['attendance', 'team', rangeKey, page, status, departmentId, employeeId],
    queryFn: () =>
      fetchTeamAttendance({
        range,
        page,
        limit: PAGE_SIZE,
        status: status || undefined,
        departmentId: departmentId || undefined,
        employeeId: employeeId || undefined,
      }),
  })

  const statQuery = (statStatus: string) => ({
    queryKey: ['attendance', 'team-stat', rangeKey, statStatus],
    queryFn: async () => (await fetchTeamAttendance({ range, page: 1, limit: 1, status: statStatus })).total,
  })
  const presentQuery = useQuery(statQuery('PRESENT'))
  const lateQuery = useQuery(statQuery('LATE'))
  const earlyCheckoutQuery = useQuery(statQuery('EARLY_CHECKOUT'))
  const absentQuery = useQuery(statQuery('ABSENT'))

  // Day view: active employees with no check-in that day, so HR can mark them.
  const dayRecords = useQuery({
    queryKey: ['attendance', 'team-day-all', dayKey],
    queryFn: () => fetchTeamAttendance({ range: { fromDate: dayKey, toDate: dayKey }, page: 1, limit: 500 }),
    enabled: view === 'day',
  })
  const checkedInIds = new Set(
    (dayRecords.data?.items ?? []).filter((record) => record.checkInAt).map((record) => record.employeeId),
  )
  const [notCheckedInShown, setNotCheckedInShown] = useState(NOT_CHECKED_IN_STEP)
  const notCheckedIn =
    view === 'day' && !status && dayRecords.data
      ? (employees ?? []).filter(
          (employee) =>
            employee.employmentStatus === 'ACTIVE' &&
            !checkedInIds.has(employee.id) &&
            (!departmentId || employee.departmentId === departmentId) &&
            (!employeeId || employee.id === employeeId),
        )
      : []

  const totalPages = data ? Math.max(1, Math.ceil(data.total / PAGE_SIZE)) : 1
  const rangeStart = data && data.total > 0 ? (page - 1) * PAGE_SIZE + 1 : 0
  const rangeEnd = data ? Math.min(data.total, page * PAGE_SIZE) : 0

  const step = (direction: -1 | 1) => {
    setAnchor((current) =>
      view === 'day' ? addDays(current, direction) : view === 'week' ? addWeeks(current, direction) : addMonths(current, direction),
    )
    setPage(1)
  }

  const changeView = (next: ViewMode) => {
    setView(next)
    // Month view starts on the current month; day view goes back to today.
    setAnchor(parseISO(todayKeyInCompanyZone()))
    setPage(1)
  }

  const downloadReport = async () => {
    try {
      const report = await fetchAttendanceReport({
        period: view === 'day' ? 'daily' : view === 'week' ? 'weekly' : 'monthly',
        date: dayKey,
        departmentId: departmentId || undefined,
      })
      if (report.rows.length === 0) {
        toast.info('No attendance to export for this period.')
        return
      }
      downloadReportCsv(report)
    } catch (err) {
      toastApiError(err, 'Could not download the report.')
    }
  }

  const resetFilters = () => {
    setStatus('')
    setDepartmentId('')
    setEmployeeId('')
    setPage(1)
  }

  const hasFilters = Boolean(status || departmentId || employeeId)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Team Attendance"
        subtitle={
          view === 'month'
              ? `All attendance records for ${format(anchor, 'MMMM yyyy')}.`
              : view === 'week'
                ? `Attendance from ${format(parseISO(range.fromDate), 'd MMM')} to ${format(parseISO(range.toDate), 'd MMM yyyy')}.`
                : isToday
                ? "Today's attendance for every employee."
                : `Attendance for ${format(anchor, 'd MMMM yyyy')}.`
        }
        actions={
          <>
            <div className="flex flex-wrap items-center gap-2">
              {canCorrect && (
                <button
                  type="button"
                  onClick={() => setManualTarget('new')}
                  className="flex h-9 items-center gap-1.5 rounded-control bg-primary px-3 text-sm font-bold text-on-primary transition hover:bg-primary-container"
                >
                  <Plus size={16} />
                  Mark Attendance
                </button>
              )}
              <button
                type="button"
                onClick={downloadReport}
                className="flex h-9 items-center gap-1.5 rounded-control border border-border-base bg-surface-container-lowest px-3 text-sm font-semibold text-on-surface transition hover:bg-surface-container-low"
              >
                <Download size={16} />
                Download report
              </button>
              <div className="flex rounded-control border border-border-base bg-surface-container-lowest p-0.5">
                {(['day', 'week', 'month'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => changeView(mode)}
                    className={`rounded-control px-3 py-1.5 text-sm font-semibold transition ${
                      view === mode ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {mode === 'day' ? 'Day' : mode === 'week' ? 'Week' : 'Month'}
                  </button>
                ))}
              </div>
              <div className="flex items-center rounded-control border border-border-base bg-surface-container-lowest">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label={`Previous ${view}`}
                  className="flex h-9 w-9 items-center justify-center text-on-surface-variant transition-colors hover:bg-surface-container-low"
                >
                  <ChevronLeft size={16} />
                </button>
                {view === 'day' ? (
                  <input
                    type="date"
                    value={dayKey}
                    max={todayKey}
                    onChange={(event) => {
                      if (!event.target.value) return
                      setAnchor(parseISO(event.target.value))
                      setPage(1)
                    }}
                    aria-label="Attendance date"
                    className="bg-transparent px-1 text-sm font-semibold text-on-surface focus:outline-none"
                  />
                ) : view === 'week' ? (
                  <span className="px-2 text-sm font-semibold text-on-surface">
                    {format(parseISO(range.fromDate), 'd MMM')} – {format(parseISO(range.toDate), 'd MMM')}
                  </span>
                ) : (
                  <span className="px-2 text-sm font-semibold text-on-surface">{format(anchor, 'MMM yyyy')}</span>
                )}
                <button
                  type="button"
                  onClick={() => step(1)}
                  disabled={!canGoForward}
                  aria-label={`Next ${view}`}
                  className="flex h-9 w-9 items-center justify-center text-on-surface-variant transition-colors hover:bg-surface-container-low disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile value={presentQuery.data ?? '—'} label="Present" icon={UserCheck} tone="success" />
        <StatTile value={lateQuery.data ?? '—'} label="Late" icon={Clock} tone="warning" />
        <StatTile value={earlyCheckoutQuery.data ?? '—'} label="Early Checkout" icon={LogOut} tone="warning" />
        <StatTile value={absentQuery.data ?? '—'} label="Absent" icon={UserX} tone="neutral" alert={(absentQuery.data ?? 0) > 0} />
      </div>

      <FilterBar onReset={resetFilters} hasFilters={hasFilters}>
        <select
          value={employeeId}
          onChange={(event) => {
            setEmployeeId(event.target.value)
            setPage(1)
          }}
          aria-label="Employee"
          className={selectClass}
        >
          <option value="">All employees</option>
          {employees?.map((employee) => (
            <option key={employee.id} value={employee.id}>
              {employeeName(employee)} ({employee.employeeCode})
            </option>
          ))}
        </select>

        <select
          value={departmentId}
          onChange={(event) => {
            setDepartmentId(event.target.value)
            setPage(1)
          }}
          aria-label="Department"
          className={selectClass}
        >
          <option value="">All departments</option>
          {departments?.map((department) => (
            <option key={department.id} value={department.id}>
              {department.name}
            </option>
          ))}
        </select>

        <select
          value={status}
          onChange={(event) => {
            setStatus(event.target.value)
            setPage(1)
          }}
          aria-label="Status"
          className={selectClass}
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option.label} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </FilterBar>

      <Card className="p-0">
        {isLoading ? (
          <TableSkeleton columns={6} rows={8} label="Loading attendance" />
        ) : error ? (
          <ErrorState message={getApiErrorMessage(error, 'Could not load attendance records.')} />
        ) : !data || data.items.length === 0 ? (
          <EmptyState message={isToday ? 'No one has checked in yet today.' : 'No attendance records for this period.'} />
        ) : (
          <>
          {/* Phones: one card per record instead of a clipped table. */}
          <ul className="divide-y divide-border-base md:hidden">
            {data.items.map((record, index) => (
              <li key={record.id} className="flex items-start gap-3 px-4 py-3">
                <Avatar name={record.employee ? employeeName(record.employee) : '?'} src={employeePhotoSrc(record.employee?.id, record.employee?.profilePhotoUrl)} seed={index} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate font-semibold text-on-surface">
                      {record.employee ? employeeName(record.employee) : '—'}
                    </p>
                    <Badge status={record.status} />
                  </div>
                  <p className="text-xs text-on-surface-variant">
                    {formatDate(record.attendanceDate)} · In {formatTime(record.checkInAt)} · Out {formatTime(record.checkOutAt)}
                  </p>
                  {canCorrect && (
                    <button
                      type="button"
                      onClick={() => setManualTarget(record)}
                      className="mt-1 text-xs font-semibold text-primary"
                    >
                      {record.checkInAt && !record.checkOutAt ? 'Check out' : 'Edit'}
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <div className="hidden overflow-x-auto table-scroll md:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border-base bg-surface-container-low text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                <tr>
                  <th className="px-5 py-3">Employee</th>
                  <th className="px-5 py-3">Date</th>
                  <th className="px-5 py-3">Check In</th>
                  <th className="px-5 py-3">Check Out</th>
                  <th className="px-5 py-3">Worked</th>
                  <th className="px-5 py-3">Status</th>
                  {canCorrect && <th className="px-5 py-3 text-right">Actions</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-border-base">
                {data.items.map((record) => (
                  <tr key={record.id} className="hover:bg-primary/5">
                    <td className="px-5 py-3">
                      {record.employee ? (
                        <div className="flex items-center gap-3">
                          <Avatar name={employeeName(record.employee)} src={employeePhotoSrc(record.employee.id, record.employee.profilePhotoUrl)} size="sm" />
                          <div className="min-w-0">
                            <p className="font-semibold text-on-surface">{employeeName(record.employee)}</p>
                            <p className="truncate text-xs text-on-surface-variant">{record.employee.employeeCode}</p>
                          </div>
                        </div>
                      ) : (
                        '—'
                      )}
                    </td>
                    <td className="px-5 py-3 text-on-surface-variant">
                      {formatDate(record.attendanceDate)}
                    </td>
                    <td className="px-5 py-3 text-on-surface-variant">
                      {record.checkInAt
                        ? formatTime(record.checkInAt)
                        : '—'}
                    </td>
                    <td className="px-5 py-3 text-on-surface-variant">
                      {record.checkOutAt
                        ? formatTime(record.checkOutAt)
                        : '—'}
                    </td>
                    <td className="px-5 py-3 text-on-surface-variant">
                      {record.checkInAt ? formatMinutes(record.totalWorkMinutes) : '—'}
                    </td>
                    <td className="px-5 py-3">
                      <Badge status={record.status} />
                    </td>
                    {canCorrect && (
                      <td className="px-5 py-3 text-right">
                        {record.checkInAt && !record.checkOutAt ? (
                          <button
                            type="button"
                            onClick={() => setManualTarget(record)}
                            className="inline-flex items-center gap-1 rounded-control border border-border-base px-2.5 py-1 text-xs font-semibold text-on-surface transition hover:border-primary hover:text-primary"
                          >
                            <LogOut size={14} />
                            Check out
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setManualTarget(record)}
                            aria-label="Edit attendance"
                            title={record.checkInAt ? 'Edit attendance' : 'Mark check-in'}
                            className="rounded-control p-1.5 text-on-surface-variant transition hover:bg-surface-container-low hover:text-primary"
                          >
                            <Pencil size={14} />
                          </button>
                        )}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </>
        )}

        <TableFooter
          total={data?.total ?? 0}
          rangeStart={rangeStart}
          rangeEnd={rangeEnd}
          noun="records"
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </Card>

      {notCheckedIn.length > 0 && (
        <Card className="p-0">
          <div className="flex items-center justify-between gap-3 px-5 pb-3 pt-5">
            <div>
              <h2 className="text-base font-bold text-on-surface">Not checked in ({notCheckedIn.length})</h2>
              <p className="mt-0.5 text-sm text-on-surface-variant">
                Active employees with no check-in {isToday ? 'yet today' : 'on this day'}.
              </p>
            </div>
          </div>
          <ul className="divide-y divide-border-base border-t border-border-base">
            {notCheckedIn.slice(0, notCheckedInShown).map((employee, index) => (
              <li key={employee.id} className="flex items-center gap-3 px-5 py-3">
                <Avatar name={employeeName(employee)} src={employeePhotoSrc(employee.id, employee.profilePhotoUrl)} seed={index} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-on-surface">{employeeName(employee)}</p>
                  <p className="truncate text-xs text-on-surface-variant">
                    {employee.employeeCode}
                    {employee.department ? ` · ${employee.department.name}` : ''}
                  </p>
                </div>
                {canCorrect && (
                  <button
                    type="button"
                    onClick={() => {
                      setMarkEmployeeId(employee.id)
                      setManualTarget('new')
                    }}
                    className="flex shrink-0 items-center gap-1 rounded-control border border-border-base px-2.5 py-1 text-xs font-semibold text-on-surface transition hover:border-primary hover:text-primary"
                  >
                    <Plus size={14} />
                    Mark
                  </button>
                )}
              </li>
            ))}
          </ul>
          {notCheckedIn.length > notCheckedInShown && (
            <div className="border-t border-border-base px-5 py-3 text-center">
              <button
                type="button"
                onClick={() => setNotCheckedInShown((shown) => shown + NOT_CHECKED_IN_STEP)}
                className="text-sm font-semibold text-primary hover:underline"
              >
                Show {Math.min(NOT_CHECKED_IN_STEP, notCheckedIn.length - notCheckedInShown)} more ({notCheckedIn.length - notCheckedInShown} remaining)
              </button>
            </div>
          )}
        </Card>
      )}

      {manualTarget && (
        <ManualAttendanceModal
          record={manualTarget === 'new' ? undefined : manualTarget}
          defaultDate={view === 'day' ? dayKey : undefined}
          defaultEmployeeId={manualTarget === 'new' ? markEmployeeId : undefined}
          employees={employees}
          onClose={() => {
            setManualTarget(null)
            setMarkEmployeeId(undefined)
          }}
        />
      )}
    </div>
  )
}

const TeamAttendancePage = () => (
  <RequirePermission permission="attendance:read-all">
    <TeamAttendancePageContent />
  </RequirePermission>
)

export default TeamAttendancePage
