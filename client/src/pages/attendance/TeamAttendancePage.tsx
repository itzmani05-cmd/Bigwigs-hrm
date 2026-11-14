import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { addDays, addMonths, addWeeks, endOfWeek, format, parseISO, startOfWeek } from 'date-fns'
import { ChevronLeft, ChevronRight, Clock, Download, Eye, LogOut, Pencil, Plus, UserCheck, UserX } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ManualAttendanceModal from '../../components/attendance/ManualAttendanceModal'
import RequirePermission from '../../components/layout/RequirePermission'
import Avatar from '../../components/ui/Avatar'
import Badge from '../../components/ui/Badge'
import { buttonClass } from '../../components/ui/Button'
import PersonCell from '../../components/ui/PersonCell'
import { EmptyState, ErrorState } from '../../components/ui/States'
import { TableSkeleton } from '../../components/ui/Skeleton'
import StatTile from '../../components/ui/StatTile'
import { tableBusyClass, tableClass, tableFrameClass, tbodyClass, tdClass, thClass, theadClass, trClass } from '../../components/ui/tableStyles'
import TableFooter from '../../components/ui/TableFooter'
import { useAuth } from '../../context/AuthContext'
import { toast } from 'sonner'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import { downloadReportCsv, fetchAttendanceReport, type AttendanceReportRow } from '../../lib/attendanceReport'
import { fetchTeamAttendance, monthRange, todayKeyInCompanyZone } from '../../lib/attendanceQueries'
import { formatMinutes } from '../../lib/duration'
import type { Attendance, Department, Employee, PaginatedResult, Shift } from '../../types/api'
import { formatDate, formatTime } from '../../lib/format'
import { employeePhotoSrc } from '../../lib/employeePhoto'
import FilterBar, { filterFieldClass, type FilterChip } from '../../components/ui/FilterBar'
import PageHeader from '../../components/ui/PageHeader'
import { useDebounced } from '../../components/payroll/payrollHelpers'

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

/** Which of a week row's day counts a status filter keeps. */
const WEEK_STATUS_COUNT: Record<string, keyof AttendanceReportRow> = {
  PRESENT: 'present',
  LATE: 'late',
  EARLY_CHECKOUT: 'earlyCheckout',
  ABSENT: 'absent',
}

const selectClass = `${filterFieldClass} min-w-[9.5rem] flex-1 sm:flex-none`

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
  const [shiftId, setShiftId] = useState('')
  // Free-text employee search (name or code). employeeId is only set by the week list's "View" button.
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounced(search.trim())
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

  const { data: shifts } = useQuery({
    queryKey: ['shifts'],
    queryFn: async () => (await api.get<Shift[]>('/shifts')).data,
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

  const { data, isLoading, error, isPlaceholderData } = useQuery({
    queryKey: ['attendance', 'team', rangeKey, page, status, departmentId, shiftId, employeeId, debouncedSearch],
    // Keep the rows on screen while the next page, date or filter loads.
    placeholderData: keepPreviousData,
    queryFn: () =>
      fetchTeamAttendance({
        range,
        page,
        limit: PAGE_SIZE,
        status: status || undefined,
        departmentId: departmentId || undefined,
        shiftId: shiftId || undefined,
        employeeId: employeeId || undefined,
        search: debouncedSearch || undefined,
      }),
  })

  // Week and Month views list one row per employee (days present / absent, hours worked).
  // Picking an employee's "View" switches to their day-by-day records below.
  const weekSummaryMode = view !== 'day' && !employeeId
  const weekReport = useQuery({
    queryKey: ['attendance', 'period-report', view, range.fromDate, departmentId, shiftId],
    enabled: weekSummaryMode,
    placeholderData: keepPreviousData,
    queryFn: () => fetchAttendanceReport({ period: view === 'month' ? 'monthly' : 'weekly', date: range.fromDate, departmentId: departmentId || undefined, shiftId: shiftId || undefined }),
  })
  const weekRows = (weekReport.data?.rows ?? []).filter((row) => {
    if (debouncedSearch) {
      const needle = debouncedSearch.toLowerCase()
      if (!row.name.toLowerCase().includes(needle) && !row.employeeCode.toLowerCase().includes(needle)) return false
    }
    if (!status) return true
    const key = WEEK_STATUS_COUNT[status]
    return key ? Number(row[key]) > 0 : true
  })
  const weekPages = Math.max(1, Math.ceil(weekRows.length / PAGE_SIZE))
  const weekPageRows = weekRows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const statQuery = (statStatus: string) => ({
    enabled: view === 'day',
    queryKey: ['attendance', 'team-stat', rangeKey, statStatus, debouncedSearch, departmentId, shiftId],
    queryFn: async () =>
      (await fetchTeamAttendance({ range, page: 1, limit: 1, status: statStatus, search: debouncedSearch || undefined, departmentId: departmentId || undefined, shiftId: shiftId || undefined })).total,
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
  // Who is on the chosen shift that day (not who is on it now).
  const shiftRoster = useQuery({
    queryKey: ['shift-roster', shiftId, dayKey],
    queryFn: async () =>
      (await api.get<{ employeeIds: string[] }>(`/shifts/${shiftId}/roster`, { params: { date: dayKey } })).data
        .employeeIds,
    enabled: view === 'day' && Boolean(shiftId),
  })
  const rosterIds = new Set(shiftRoster.data ?? [])
  const [notCheckedInShown, setNotCheckedInShown] = useState(NOT_CHECKED_IN_STEP)
  const notCheckedIn =
    view === 'day' && !status && dayRecords.data && (!shiftId || shiftRoster.data)
      ? (employees ?? []).filter(
          (employee) =>
            employee.employmentStatus === 'ACTIVE' &&
            !checkedInIds.has(employee.id) &&
            (!departmentId || employee.departmentId === departmentId) &&
            (!shiftId || rosterIds.has(employee.id)) &&
            (!employeeId || employee.id === employeeId) &&
            (!debouncedSearch ||
              employeeName(employee).toLowerCase().includes(debouncedSearch.toLowerCase()) ||
              employee.employeeCode.toLowerCase().includes(debouncedSearch.toLowerCase())),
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
    // The status filter only exists on the Day view.
    if (next !== 'day') setStatus('')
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
        shiftId: shiftId || undefined,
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
    setShiftId('')
    setEmployeeId('')
    setSearch('')
    setPage(1)
  }

  const hasFilters = Boolean(status || departmentId || shiftId || employeeId || search.trim())
  const departmentName = (id: string | null | undefined) => departments?.find((item) => item.id === id)?.name
  const filterChips: FilterChip[] = []
  const chipEmployee = employees?.find((item) => item.id === employeeId)
  if (chipEmployee) filterChips.push({ label: `Employee: ${employeeName(chipEmployee)}`, onRemove: () => { setEmployeeId(''); setPage(1) } })
  if (departmentId && departmentName(departmentId)) filterChips.push({ label: `Department: ${departmentName(departmentId)}`, onRemove: () => { setDepartmentId(''); setPage(1) } })
  const shiftLabel = shifts?.find((item) => item.id === shiftId)?.name
  if (shiftId && shiftLabel) filterChips.push({ label: `Shift: ${shiftLabel}`, onRemove: () => { setShiftId(''); setPage(1) } })
  if (status) filterChips.push({ label: `Status: ${STATUS_OPTIONS.find((o) => o.value === status)?.label ?? status}`, onRemove: () => { setStatus(''); setPage(1) } })

  const controls = (
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={downloadReport} className={buttonClass('secondary')}>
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
  )

  return (
    <div className="space-y-4">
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
        actions={<div className="hidden xl:block">{controls}</div>}
      />

      <div className="xl:hidden">{controls}</div>

      {view === 'day' && (
        <div className="stagger grid grid-cols-2 gap-gutter lg:grid-cols-4" role="group" aria-label="Attendance summary for this period">
          <StatTile label="Present" value={presentQuery.data ?? 0} loading={presentQuery.isLoading} icon={UserCheck} tone="success" />
          <StatTile label="Late" value={lateQuery.data ?? 0} loading={lateQuery.isLoading} icon={Clock} tone="warning" />
          <StatTile label="Early checkout" value={earlyCheckoutQuery.data ?? 0} loading={earlyCheckoutQuery.isLoading} icon={LogOut} tone="warning" />
          <StatTile
            label="Absent"
            value={absentQuery.data ?? 0}
            loading={absentQuery.isLoading}
            icon={UserX}
            tone="neutral"
            alert={(absentQuery.data ?? 0) > 0}
          />
        </div>
      )}

      <FilterBar
        search={{
          value: search,
          onChange: (value) => {
            setSearch(value)
            setPage(1)
          },
          placeholder: 'Search employee by name or ID…',
        }}
        onReset={resetFilters}
        hasFilters={hasFilters}
        chips={filterChips}
        compact
      >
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
          value={shiftId}
          onChange={(event) => {
            setShiftId(event.target.value)
            setPage(1)
          }}
          aria-label="Shift"
          className={selectClass}
        >
          <option value="">All shifts</option>
          {shifts?.map((shift) => (
            <option key={shift.id} value={shift.id}>
              {shift.name}
            </option>
          ))}
        </select>

        {view === 'day' && (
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
        )}
      </FilterBar>

      {weekSummaryMode && (
        <div className={tableFrameClass}>
          {weekReport.isLoading ? (
            <TableSkeleton columns={10} rows={8} label="Loading attendance" />
          ) : weekReport.error ? (
            <ErrorState message={getApiErrorMessage(weekReport.error, 'Could not load attendance.')} />
          ) : weekRows.length === 0 ? (
            <EmptyState message={`No attendance for this ${view}.`} />
          ) : (
            <div className={`table-scroll overflow-x-auto transition-opacity ${weekReport.isPlaceholderData ? tableBusyClass : ''}`} aria-busy={weekReport.isPlaceholderData}>
              <table className={tableClass}>
                <thead className={theadClass}>
                  <tr>
                    <th className={thClass}>Employee</th>
                    <th className={thClass}>Department</th>
                    <th className={`${thClass} text-right`}>Present</th>
                    <th className={`${thClass} text-right`}>Late</th>
                    <th className={`${thClass} text-right`}>Early checkout</th>
                    <th className={`${thClass} text-right`}>Absent</th>
                    <th className={`${thClass} text-right`}>Permission leave</th>
                    <th className={`${thClass} text-right`}>Half day permission</th>
                    <th className={`${thClass} text-right`}>LOP leave</th>
                    <th className={`${thClass} text-right`}>Worked hrs</th>
                    <th className={`${thClass} text-right`}>Action</th>
                  </tr>
                </thead>
                <tbody className={tbodyClass}>
                  {weekPageRows.map((row, index) => (
                    <tr key={row.employeeId} className={trClass}>
                      <td className={tdClass}>
                        <PersonCell
                          name={row.name}
                          src={(() => {
                            const person = employees?.find((item) => item.id === row.employeeId)
                            return employeePhotoSrc(row.employeeId, person?.profilePhotoUrl)
                          })()}
                          seed={index}
                          secondary={row.employeeCode}
                        />
                      </td>
                      <td className={`${tdClass} text-on-surface-variant`}>{row.department ?? '—'}</td>
                      <td className={`${tdClass} text-right tabular-nums font-semibold text-on-surface`}>
                        {row.present + row.late + row.earlyCheckout}
                      </td>
                      {[row.late, row.earlyCheckout].map((value, i) => (
                        <td key={i} className={`${tdClass} text-right tabular-nums ${value > 0 ? 'text-on-surface' : 'text-on-surface-variant'}`}>
                          {value}
                        </td>
                      ))}
                      <td className={`${tdClass} text-right tabular-nums ${row.absent > 0 ? 'font-semibold text-danger-text' : 'text-on-surface-variant'}`}>
                        {row.absent}
                      </td>
                      {[row.permissionLeave, row.halfDayPermission, row.lopLeave].map((value, i) => (
                        <td key={i} className={`${tdClass} text-right tabular-nums ${value > 0 ? 'text-on-surface' : 'text-on-surface-variant'}`}>
                          {value ?? 0}
                        </td>
                      ))}
                      <td className={`${tdClass} whitespace-nowrap text-right tabular-nums text-on-surface`}>
                        {row.workMinutes > 0 ? formatMinutes(row.workMinutes) : '—'}
                      </td>
                      <td className={`${tdClass} text-right`}>
                        <button
                          type="button"
                          onClick={() => {
                            setEmployeeId(row.employeeId)
                            setPage(1)
                          }}
                          className={buttonClass('secondary', 'sm')}
                          aria-label={`View ${row.name}'s days`}
                        >
                          <Eye size={14} />
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <TableFooter
            total={weekRows.length}
            rangeStart={weekRows.length > 0 ? (page - 1) * PAGE_SIZE + 1 : 0}
            rangeEnd={Math.min(weekRows.length, page * PAGE_SIZE)}
            noun="employees"
            page={page}
            totalPages={weekPages}
            onPageChange={setPage}
            compact
          />
        </div>
      )}

      {!weekSummaryMode && (
      <div className={tableFrameClass}>
        {isLoading ? (
          <TableSkeleton columns={6} rows={8} label="Loading attendance" />
        ) : error ? (
          <ErrorState message={getApiErrorMessage(error, 'Could not load attendance records.')} />
        ) : !data || data.items.length === 0 ? (
          <EmptyState message={isToday ? 'No one has checked in yet today.' : 'No attendance records for this period.'} />
        ) : (
          <>
          {/* Phones: one card per record instead of a clipped table. */}
          <ul className="divide-y divide-border-base lg:hidden">
            {data.items.map((record, index) => (
              <li key={record.id} className="flex items-start gap-3 px-4 py-3">
                <Avatar name={record.employee ? employeeName(record.employee) : '?'} src={employeePhotoSrc(record.employee?.id, record.employee?.profilePhotoUrl)} seed={index} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate font-semibold text-on-surface">
                      {record.employee ? employeeName(record.employee) : '—'}
                    </p>
                    <Badge status={record.status} dot={false} />
                  </div>
                  <p className="text-xs tabular-nums text-on-surface-variant">
                    {formatDate(record.attendanceDate)} · In {formatTime(record.checkInAt)} · Out {formatTime(record.checkOutAt)}
                  </p>
                  <p className="text-xs tabular-nums text-on-surface-variant">
                    Worked {record.checkInAt ? formatMinutes(record.totalWorkMinutes) : '—'}
                    {record.lateMinutes > 0 ? ` · Late by ${formatMinutes(record.lateMinutes)}` : ''}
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
          <div className={`hidden overflow-x-auto table-scroll transition-opacity lg:block ${isPlaceholderData ? tableBusyClass : ''}`} aria-busy={isPlaceholderData}>
            <table className={tableClass}>
              <thead className={theadClass}>
                <tr>
                  <th className={thClass}>Employee</th>
                  <th className={thClass}>Department</th>
                  {view !== 'day' && <th className={thClass}>Date</th>}
                  <th className={thClass}>Check in</th>
                  <th className={thClass}>Check out</th>
                  <th className={`${thClass} text-right`}>Worked</th>
                  <th className={thClass}>Status</th>
                  {canCorrect && <th className={`${thClass} text-right`}>Action</th>}
                </tr>
              </thead>
              <tbody className={tbodyClass}>
                {data.items.map((record, index) => (
                  <tr key={record.id} className={trClass}>
                    <td className={tdClass}>
                      {record.employee ? (
                        <PersonCell
                          name={employeeName(record.employee)}
                          src={employeePhotoSrc(record.employee.id, record.employee.profilePhotoUrl)}
                          seed={index}
                          secondary={record.employee.employeeCode}
                        />
                      ) : (
                        '—'
                      )}
                    </td>
                    <td className={`${tdClass} text-on-surface-variant`}>
                      {(record.employee && departmentName(record.employee.departmentId)) || '—'}
                    </td>
                    {view !== 'day' && (
                      <td className={`${tdClass} whitespace-nowrap tabular-nums text-on-surface-variant`}>{formatDate(record.attendanceDate)}</td>
                    )}
                    <td className={`${tdClass} whitespace-nowrap tabular-nums`}>
                      {record.checkInAt ? (
                        <>
                          <span className="text-on-surface">{formatTime(record.checkInAt)}</span>
                          {record.lateMinutes > 0 && (
                            <span className="block text-xs text-warning-text">Late by {formatMinutes(record.lateMinutes)}</span>
                          )}
                        </>
                      ) : (
                        <span className="text-on-surface-variant">—</span>
                      )}
                    </td>
                    <td className={`${tdClass} whitespace-nowrap tabular-nums ${record.checkOutAt ? 'text-on-surface' : 'text-on-surface-variant'}`}>
                      {record.checkOutAt ? formatTime(record.checkOutAt) : '—'}
                    </td>
                    <td className={`${tdClass} whitespace-nowrap text-right tabular-nums ${record.checkInAt ? 'font-semibold text-on-surface' : 'text-on-surface-variant'}`}>
                      {record.checkInAt ? formatMinutes(record.totalWorkMinutes) : '—'}
                    </td>
                    <td className={tdClass}>
                      <Badge status={record.status} dot={false} />
                    </td>
                    {canCorrect && (
                      <td className={`${tdClass} text-right`}>
                        {(() => {
                          const needsCheckout = Boolean(record.checkInAt && !record.checkOutAt)
                          const label = needsCheckout ? 'Check out' : record.checkInAt ? 'Edit' : 'Mark'
                          const Icon = needsCheckout ? LogOut : record.checkInAt ? Pencil : Plus
                          return (
                            <button
                              type="button"
                              onClick={() => setManualTarget(record)}
                              title={needsCheckout ? 'Record the check-out time' : record.checkInAt ? 'Edit attendance' : 'Mark check-in'}
                              className={`${buttonClass(needsCheckout ? 'primary' : 'secondary', 'sm')} min-w-[6.5rem] justify-center`}
                            >
                              <Icon size={14} />
                              {label}
                            </button>
                          )
                        })()}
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
          compact
        />
      </div>
      )}

      {notCheckedIn.length > 0 && (
        <div className={tableFrameClass}>
          <div className="flex items-baseline gap-2 px-4 py-2.5">
            <h2 className="text-sm font-semibold text-on-surface">Not checked in ({notCheckedIn.length})</h2>
            <p className="text-caption text-on-surface-variant">
              Active employees with no check-in {isToday ? 'yet today' : 'on this day'}.
            </p>
          </div>
          <ul className="divide-y divide-border-base border-t border-border-base">
            {notCheckedIn.slice(0, notCheckedInShown).map((employee, index) => (
              <li key={employee.id} className="flex items-center gap-3 px-4 py-2.5">
                <div className="min-w-0 flex-1">
                  <PersonCell
                    name={employeeName(employee)}
                    src={employeePhotoSrc(employee.id, employee.profilePhotoUrl)}
                    seed={index}
                    secondary={`${employee.employeeCode}${employee.department ? ` · ${employee.department.name}` : ''}`}
                  />
                </div>
                {canCorrect && (
                  <button
                    type="button"
                    onClick={() => {
                      setMarkEmployeeId(employee.id)
                      setManualTarget('new')
                    }}
                    className={`${buttonClass('secondary', 'sm')} shrink-0`}
                  >
                    <Plus size={14} />
                    Mark
                  </button>
                )}
              </li>
            ))}
          </ul>
          {notCheckedIn.length > notCheckedInShown && (
            <div className="border-t border-border-base px-4 py-2.5 text-center">
              <button
                type="button"
                onClick={() => setNotCheckedInShown((shown) => shown + NOT_CHECKED_IN_STEP)}
                className="text-sm font-semibold text-primary hover:underline"
              >
                Show {Math.min(NOT_CHECKED_IN_STEP, notCheckedIn.length - notCheckedInShown)} more ({notCheckedIn.length - notCheckedInShown} remaining)
              </button>
            </div>
          )}
        </div>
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
