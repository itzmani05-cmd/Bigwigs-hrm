import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { addDays, addMonths, addWeeks, endOfWeek, format, parseISO, startOfWeek } from 'date-fns'
import { CalendarDays, ChevronLeft, ChevronRight, Download, Eye, Pencil, Plus, Search } from 'lucide-react'
import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ManualAttendanceModal from '@/features/attendance/components/ManualAttendanceModal'
import RequirePermission from '@/features/layout/components/RequirePermission'
import Avatar from '@/shared/components/ui/Avatar'
import Badge from '@/shared/components/ui/Badge'
import { buttonClass } from '@/shared/components/ui/Button'
import PersonCell from '@/shared/components/ui/PersonCell'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'
import StatStrip, { type StatItem } from '@/shared/components/ui/StatStrip'
import { tableBusyClass, tableClass, tableFrameClass, tbodyClass, tdClass, thClass, theadClass, trClass } from '@/shared/components/ui/tableStyles'
import TableFooter from '@/shared/components/ui/TableFooter'
import { useAuth } from '@/shared/context/AuthContext'
import { toast } from 'sonner'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import { downloadReportCsv, fetchAttendanceReport, type AttendanceReportRow } from '@/features/attendance/api/attendanceReport'
import { employeesOnWholeDayLeave, shiftIdOfRecord } from '@/features/attendance/utils/attendanceRules'
import { fetchCalendarDay } from '@/features/calendar/api/calendar'
import { fetchTeamAttendance, monthRange, timeInCompanyZone, todayKeyInCompanyZone } from '@/features/attendance/api/attendanceQueries'
import { formatMinutes } from '@/shared/utils/duration'
import type { Attendance, Department, Employee, PaginatedResult, Shift } from '@/shared/types/api'
import { formatDate, formatTime } from '@/shared/utils/format'
import { employeePhotoSrc } from '@/shared/utils/employeePhoto'
import PageHeader from '@/shared/components/ui/PageHeader'
import { useDebounced } from '@/features/payroll/utils/payrollHelpers'
import { GrowBar } from '@/shared/components/anim/GrowBar'
import { staggerDelay } from '@/shared/utils/motion'
import SegmentedControl from '@/shared/components/anim/SegmentedControl'

const PAGE_SIZE = 15
/** The"not checked in" list can hold hundreds of people; show it in batches. */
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

const selectClass =
  'h-10 min-w-[9rem] flex-1 cursor-pointer rounded-full border border-border-base bg-surface-container-lowest px-4 text-sm font-medium text-on-surface-variant transition hover:border-outline hover:text-on-surface focus:border-primary focus:outline-none focus:ring-[3px] focus:ring-primary/15 sm:flex-none'

// ---- Day timeline: a 06:00 to 22:00 track with the shift window outlined and the worked time filled in.
const TRACK_START = 6 * 60
const TRACK_SPAN = 16 * 60
const trackPct = (minutes: number) => Math.min(100, Math.max(0, ((minutes - TRACK_START) / TRACK_SPAN) * 100))
const minutesOfDay = (iso: string) => {
  const [hours, minutes] = timeInCompanyZone(iso).split(':').map(Number)
  return hours * 60 + minutes
}
/** Shift times arrive as"09:00:00" or as a time-of-day stored on 1970-01-01 ("1970-01-01T09:00:00.000Z"). */
const clockMinutes = (time: string) => {
  const match = /(\d{2}):(\d{2})/.exec(time)
  return match ? Number(match[1]) * 60 + Number(match[2]) : 0
}

const DayBar = ({ record, shift, live, index }: { record: Attendance; shift: Shift | undefined; live: boolean; index: number }) => {
  const start = record.checkInAt ? minutesOfDay(record.checkInAt) : null
  const running = live && Boolean(record.checkInAt) && !record.checkOutAt
  const end = record.checkOutAt ? minutesOfDay(record.checkOutAt) : running ? minutesOfDay(new Date().toISOString()) : start
  return (
    <div className="relative h-2.5 rounded-full bg-page" aria-hidden="true">
      {shift && (
        <span
          className="absolute inset-y-0 rounded-full border border-border-base"
          style={{ left: `${trackPct(clockMinutes(shift.startTime))}%`, width: `${trackPct(clockMinutes(shift.endTime)) - trackPct(clockMinutes(shift.startTime))}%` }}
        />
      )}
      {start !== null && end !== null && (
        <>
          {/* Blocks grow left to right, a row at a time (0.03s apart, none past ten rows). */}
          <GrowBar
            className="absolute inset-y-0 rounded-full"
            delay={staggerDelay(index, 10, 0.03)}
            style={{
              left: `${trackPct(start)}%`,
              width: `${Math.max(trackPct(end) - trackPct(start), 1.5)}%`,
              backgroundColor: record.status === 'LATE' ? 'var(--warning-dot)' : 'var(--chart-2)',
            }}
          />
          {/* Still checked in today: a soft "now" marker at the end of the block. */}
          {running && <span className="live-pulse absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" style={{ left: `${trackPct(end)}%` }} />}
        </>
      )}
    </div>
  )
}

const STATUS_VIEW: Record<string, { label: string; className: string; dot: string }> = {
  PRESENT: { label: 'On time', className: 'bg-success/10 text-success-text', dot: 'var(--success-dot)' },
  LATE: { label: 'Late', className: 'bg-warning/15 text-warning-text', dot: 'var(--warning-dot)' },
  ABSENT: { label: 'Absent', className: 'bg-danger/10 text-danger-text', dot: 'var(--danger-dot)' },
  EARLY_CHECKOUT: { label: 'Early checkout', className: 'bg-on-surface-variant/10 text-on-surface-variant', dot: 'var(--neutral-dot)' },
}
const ATTENTION_RANK: Record<string, number> = { ABSENT: 0, LATE: 1, EARLY_CHECKOUT: 2 }

const shortName = (employee: { firstName: string; lastName: string | null; displayName?: string | null }) => {
  const first = (employee.displayName || employee.firstName).split(' ')[0]
  const last = employee.lastName?.[0] ?? ''
  return last ? `${first} ${last}.` : first
}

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
  // Free-text employee search (name or code). employeeId is only set by the week list's"View" button.
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounced(search.trim())
  const [employeeId, setEmployeeId] = useState('')
  // null = closed,'new' = mark a missing day, Attendance = correct / check out that record
  const [manualTarget, setManualTarget] = useState<Attendance | 'new' | null>(null)
  // Employee picked from the"not checked in" list, pre-filled into the Mark form.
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
  // Picking an employee's"View" switches to their day-by-day records below.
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
  // Anyone with a record that day (present, late or marked absent) is already accounted for.
  const recordedIds = new Set((dayRecords.data?.items ?? []).map((record) => record.employeeId))
  // Who is on the chosen shift that day (not who is on it now).
  const shiftRoster = useQuery({
    queryKey: ['shift-roster', shiftId, dayKey],
    queryFn: async () =>
      (await api.get<{ employeeIds: string[] }>(`/shifts/${shiftId}/roster`, { params: { date: dayKey } })).data
        .employeeIds,
    enabled: view === 'day' && Boolean(shiftId),
  })
  const rosterIds = new Set(shiftRoster.data ?? [])
  // People on approved leave that day are not expected in, so they are not "not checked in".
  const dayCalendar = useQuery({
    queryKey: ['calendar', 'day', dayKey],
    queryFn: () => fetchCalendarDay(dayKey),
    enabled: view === 'day',
  })
  const onLeaveIds = employeesOnWholeDayLeave(dayCalendar.data?.leaves ?? [], dayKey)
  const [notCheckedInShown, setNotCheckedInShown] = useState(NOT_CHECKED_IN_STEP)
  const rosterReady = !shiftId || Boolean(shiftRoster.data)
  const notCheckedInAll =
    view === 'day' && dayRecords.data && rosterReady && !dayCalendar.isLoading
      ? (employees ?? []).filter(
          (employee) =>
            employee.employmentStatus === 'ACTIVE' &&
            !recordedIds.has(employee.id) &&
            !onLeaveIds.has(employee.id) &&
            (!departmentId || employee.departmentId === departmentId) &&
            (!shiftId || rosterIds.has(employee.id)) &&
            (!employeeId || employee.id === employeeId) &&
            (!debouncedSearch ||
              employeeName(employee).toLowerCase().includes(debouncedSearch.toLowerCase()) ||
              employee.employeeCode.toLowerCase().includes(debouncedSearch.toLowerCase())),
        )
      : []
  // The list under the table is hidden while a status filter is on.
  const notCheckedIn = status ? [] : notCheckedInAll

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
  const chipEmployee = employees?.find((item) => item.id === employeeId)
  const shiftById = (id: string | null | undefined) => shifts?.find((item) => item.id === id)

  const datePicker = useRef<HTMLInputElement>(null)
  const openDatePicker = () => {
    try {
      datePicker.current?.showPicker()
    } catch {
      datePicker.current?.focus()
    }
  }

  const controls = (
    <div className="flex flex-wrap items-center gap-2">
      <SegmentedControl
        ariaLabel="Period"
        value={view}
        onChange={changeView}
        options={[
          { id: 'day', label: 'Day' },
          { id: 'week', label: 'Week' },
          { id: 'month', label: 'Month' },
        ]}
      />
      <div className="flex items-center rounded-full border border-border-base bg-surface-container-lowest">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label={`Previous ${view}`}
          className="flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-page"
        >
          <ChevronLeft size={16} />
        </button>
        {view === 'day' ? (
          <span className="relative">
            <button type="button" onClick={openDatePicker} aria-label="Attendance date" className="flex h-10 items-center gap-2 px-1 text-sm font-semibold text-on-surface">
              <CalendarDays size={15} className="text-on-surface-variant" aria-hidden="true" />
              {format(anchor, 'EEE, d MMM yyyy')}
              {isToday && <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">Today</span>}
            </button>
            <input
              ref={datePicker}
              type="date"
              value={dayKey}
              max={todayKey}
              tabIndex={-1}
              aria-hidden="true"
              onChange={(event) => {
                if (!event.target.value) return
                setAnchor(parseISO(event.target.value))
                setPage(1)
              }}
              className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
            />
          </span>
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
          className="flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-page disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRight size={16} />
        </button>
      </div>
      <button
        type="button"
        onClick={downloadReport}
        className="flex h-10 items-center gap-2 rounded-full border border-border-base bg-surface-container-lowest px-4 text-sm font-semibold text-on-surface transition hover:bg-page"
      >
        <Download size={15} />
        Export
      </button>
    </div>
  )

  // ---- Figures strip (day view)
  const activeCount = (employees ?? []).filter((employee) => employee.employmentStatus === 'ACTIVE').length
  const presentCount = presentQuery.data ?? 0
  const lateCount = lateQuery.data ?? 0
  const earlyCount = earlyCheckoutQuery.data ?? 0
  const absentCount = absentQuery.data ?? 0
  const dayItems = dayRecords.data?.items ?? []
  const firstLate = dayItems.find((record) => record.status === 'LATE')
  const firstAbsent = dayItems.find((record) => record.status === 'ABSENT')
  const stats: StatItem[] = [
    {
      label: 'Present',
      dot: 'var(--success-dot)',
      value: presentCount,
      loading: presentQuery.isLoading,
      chip: activeCount && presentCount ? { text: `${Math.round((presentCount / activeCount) * 100)}%`, tone: 'good' } : undefined,
      note: activeCount ? `of ${activeCount} active employees` : 'No one present yet',
    },
    {
      label: 'Late',
      dot: 'var(--warning-dot)',
      value: lateCount,
      loading: lateQuery.isLoading,
      chip: firstLate?.employee ? { text: shortName(firstLate.employee), tone: 'warn' } : undefined,
      note: firstLate?.checkInAt ? `in at ${timeInCompanyZone(firstLate.checkInAt)} · ${firstLate.lateMinutes} min late${lateCount > 1 ? ` (+${lateCount - 1} more)` : ''}` : 'no late check-ins',
    },
    { label: 'Early checkout', dot: 'var(--neutral-dot)', value: earlyCount, loading: earlyCheckoutQuery.isLoading, note: earlyCount ? 'left before shift end' : 'no one left before shift end' },
    {
      label: 'Absent',
      dot: 'var(--danger-dot)',
      value: absentCount,
      loading: absentQuery.isLoading,
      chip: firstAbsent?.employee ? { text: shortName(firstAbsent.employee), tone: 'bad' } : undefined,
      note: absentCount ? 'marked absent by HR' : 'no one absent',
    },
    {
      label: 'Not checked in',
      value: notCheckedInAll.length,
      loading: dayRecords.isLoading,
      chip: notCheckedInAll.length && isToday ? { text: 'Act now', tone: 'warn' } : undefined,
      note: 'no check-in, no leave, not marked',
    },
  ]

  // ---- Filters: status chips (day view), search, department and shift
  const statusOption = (value: string, label: string, count: number, dot?: string) => ({
    id: value,
    label: (
      <>
        {dot && <span className="h-2 w-2 rounded-full" style={{ backgroundColor: dot }} aria-hidden="true" />}
        {label}
      </>
    ),
    count,
  })

  const toolbar = (
    <div className="flex flex-col gap-3 border-b border-border-base px-4 py-3 xl:flex-row xl:items-center xl:justify-between">
      {view === 'day' ? (
        <SegmentedControl
          role="group"
          ariaLabel="Filter by status"
          value={status}
          onChange={(next) => {
            setStatus(next)
            setPage(1)
          }}
          size="sm"
          options={[
            statusOption('', 'All', presentCount + lateCount + earlyCount + absentCount),
            statusOption('PRESENT', 'Present', presentCount, 'var(--success-dot)'),
            statusOption('LATE', 'Late', lateCount, 'var(--warning-dot)'),
            statusOption('ABSENT', 'Absent', absentCount, 'var(--danger-dot)'),
            statusOption('EARLY_CHECKOUT', 'Early out', earlyCount, 'var(--neutral-dot)'),
          ]}
        />
      ) : (
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-sm font-semibold text-on-surface">{employeeId ? 'Days' : view === 'week' ? 'This week' : 'This month'}</h2>
          {chipEmployee && (
            <button
              type="button"
              onClick={() => {
                setEmployeeId('')
                setPage(1)
              }}
              className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary"
            >
              {employeeName(chipEmployee)} <span aria-hidden="true">×</span>
              <span className="sr-only">Show everyone</span>
            </button>
          )}
        </div>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <label className="relative block w-full sm:w-60">
          <Search size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <input
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value)
              setPage(1)
            }}
            placeholder="Name or employee ID"
            aria-label="Search employees"
            className="h-10 w-full rounded-full border border-border-base bg-surface-container-lowest pl-10 pr-4 text-sm text-on-surface placeholder:text-outline transition hover:border-outline focus:border-primary focus:outline-none focus:ring-[3px] focus:ring-primary/15"
          />
        </label>
        <select
          value={departmentId}
          onChange={(event) => {
            setDepartmentId(event.target.value)
            setPage(1)
          }}
          aria-label="Department"
          className={selectClass}
        >
          <option value="">Department</option>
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
          <option value="">Shift</option>
          {shifts?.map((shift) => (
            <option key={shift.id} value={shift.id}>
              {shift.name}
            </option>
          ))}
        </select>
        {hasFilters && (
          <button type="button" onClick={resetFilters} className="h-10 rounded-full px-3 text-sm font-semibold text-on-surface-variant transition hover:bg-page hover:text-danger-text">
            Clear
          </button>
        )}
      </div>
    </div>
  )

  const subtitle =
    view === 'month'
      ? `All attendance records for ${format(anchor, 'MMMM yyyy')}.`
      : view === 'week'
        ? `Attendance from ${format(parseISO(range.fromDate), 'd MMM')} to ${format(parseISO(range.toDate), 'd MMM yyyy')}.`
        : isToday
          ? "Who's in, who's late and who hasn't checked in today."
          : `Attendance for ${format(anchor, 'd MMMM yyyy')}.`
  const eyebrow =
    view === 'day' ? `${format(anchor, 'EEEE, d MMM yyyy')}${isToday ? ' · Live' : ''}` : view === 'week' ? 'Weekly view' : 'Monthly view'

  return (
    <div className="space-y-5">
      <PageHeader display eyebrow={eyebrow} title="Team attendance" subtitle={subtitle} actions={<div className="hidden xl:block">{controls}</div>} />

      <div className="xl:hidden">{controls}</div>

      {view === 'day' && <StatStrip items={stats} columns={5} />}

      {weekSummaryMode && (
        <div className={tableFrameClass}>
          {toolbar}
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
        {toolbar}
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
            <table className={`${tableClass} min-w-[860px]`}>
              <thead className="border-b border-border-base bg-page/70 text-[11px] font-semibold uppercase tracking-wide text-on-surface-variant">
                <tr>
                  <th className={thClass}>Employee</th>
                  <th className={thClass}>Status</th>
                  {view !== 'day' && <th className={thClass}>Date</th>}
                  <th className={thClass}>Check in</th>
                  <th className={thClass}>Check out</th>
                  <th className={`${thClass} w-[22%]`}>
                    <span className="flex items-center justify-between">
                      Day <span className="font-medium normal-case tracking-normal text-outline">06 · 12 · 18 · 22</span>
                    </span>
                  </th>
                  <th className={`${thClass} text-right`}>Worked</th>
                  {canCorrect && <th className={`${thClass} text-right`}>
                    <span className="sr-only">Actions</span>
                  </th>}
                </tr>
              </thead>
              <tbody className={tbodyClass}>
                {[...data.items]
                  .sort((a, b) => (view === 'day' ? (ATTENTION_RANK[a.status] ?? 3) - (ATTENTION_RANK[b.status] ?? 3) : 0))
                  .map((record, index) => {
                    const pill = STATUS_VIEW[record.status]
                    const needsCheckout = Boolean(record.checkInAt && !record.checkOutAt)
                    const noCheckIn = !record.checkInAt
                    return (
                      <tr key={record.id} className={`${trClass} ${record.status === 'ABSENT' ? 'bg-danger/5' : ''}`}>
                        <td className={tdClass}>
                          {record.employee ? (
                            <PersonCell
                              name={employeeName(record.employee)}
                              src={employeePhotoSrc(record.employee.id, record.employee.profilePhotoUrl)}
                              seed={index}
                              secondary={[record.employee.employeeCode, departmentName(record.employee.departmentId)].filter(Boolean).join(' · ')}
                            />
                          ) : (
                            '—'
                          )}
                        </td>
                        <td className={tdClass}>
                          {pill ? (
                            <>
                              <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${pill.className}`}>
                                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: pill.dot }} aria-hidden="true" />
                                {pill.label}
                              </span>
                              {record.status === 'LATE' && record.lateMinutes > 0 && <p className="mt-0.5 text-xs text-on-surface-variant">Late by {formatMinutes(record.lateMinutes)}</p>}
                              {record.status === 'ABSENT' && <p className="mt-0.5 text-xs text-on-surface-variant">Marked absent</p>}
                            </>
                          ) : (
                            <Badge status={record.status} dot={false} />
                          )}
                        </td>
                        {view !== 'day' && <td className={`${tdClass} whitespace-nowrap tabular-nums text-on-surface-variant`}>{formatDate(record.attendanceDate)}</td>}
                        <td className={`${tdClass} whitespace-nowrap tabular-nums ${record.status === 'LATE' ? 'font-semibold text-warning-text' : record.checkInAt ? 'text-on-surface' : 'text-on-surface-variant'}`}>
                          {record.checkInAt ? formatTime(record.checkInAt) : '—'}
                        </td>
                        <td className={`${tdClass} whitespace-nowrap tabular-nums ${record.checkOutAt ? 'text-on-surface' : 'text-on-surface-variant'}`}>
                          {record.checkOutAt ? formatTime(record.checkOutAt) : '—'}
                        </td>
                        <td className={tdClass}>
                          <DayBar record={record} shift={shiftById(shiftIdOfRecord(record))} live={isToday} index={index} />
                        </td>
                        <td className={`${tdClass} whitespace-nowrap text-right tabular-nums ${record.checkInAt ? 'font-semibold text-on-surface' : 'text-on-surface-variant'}`}>
                          {record.checkInAt ? formatMinutes(record.totalWorkMinutes) : '—'}
                        </td>
                        {canCorrect && (
                          <td className={`${tdClass} text-right`}>
                            {noCheckIn || needsCheckout ? (
                              <button
                                type="button"
                                onClick={() => setManualTarget(record)}
                                title={needsCheckout ? 'Record the check-out time' : 'Mark check-in'}
                                className={`h-9 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition ${
                                  needsCheckout ? 'bg-accent text-on-accent hover:bg-accent-hover' : 'bg-accent-tint text-accent-on-tint hover:bg-accent-border'
                                }`}
                              >
                                {needsCheckout ? 'Check out' : 'Mark attendance'}
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setManualTarget(record)}
                                title="Edit attendance"
                                aria-label="Edit attendance"
                                className="inline-flex h-9 w-9 items-center justify-center rounded-control border border-border-base text-on-surface-variant transition hover:bg-page hover:text-on-surface"
                              >
                                <Pencil size={14} />
                              </button>
                            )}
                          </td>
                        )}
                      </tr>
                    )
                  })}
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
        {view === 'day' && data && data.items.length > 0 && (
          <div className="flex items-center justify-end gap-4 border-t border-border-base px-4 py-2 text-xs text-on-surface-variant">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-5 rounded-full bg-chart-2" /> Worked
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-5 rounded-full border border-border-base" /> Shift window
            </span>
          </div>
        )}
      </div>
      )}

      {notCheckedIn.length > 0 && (
        <section aria-label="Not checked in" className="overflow-hidden rounded-surface border border-warning-dot/40 bg-warning-bg">
          <div className="px-4 py-3">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-on-surface">
              Not checked in <span className="rounded-full bg-warning/20 px-2 py-0.5 text-xs font-semibold text-warning-text">{notCheckedIn.length}</span>
            </h2>
            <p className="mt-0.5 text-xs text-on-surface-variant">
              Active employees with no check-in and no attendance marked {isToday ? 'today' : 'on this day'}.
            </p>
          </div>
          <ul className="grid grid-cols-1 border-t border-warning-dot/70 sm:grid-cols-2 xl:grid-cols-3">
            {notCheckedIn.slice(0, notCheckedInShown).map((employee, index) => (
              <li key={employee.id} className="flex items-center gap-3 border-b border-warning-dot/50 px-4 py-2.5">
                <div className="min-w-0 flex-1">
                  <PersonCell
                    name={employeeName(employee)}
                    src={employeePhotoSrc(employee.id, employee.profilePhotoUrl)}
                    seed={index}
                    secondary={`${employee.employeeCode} · no check-in yet`}
                  />
                </div>
                {canCorrect && (
                  <button
                    type="button"
                    onClick={() => {
                      setMarkEmployeeId(employee.id)
                      setManualTarget('new')
                    }}
                    className="flex h-8 shrink-0 items-center gap-1 rounded-full bg-accent-tint px-3.5 text-xs font-semibold text-accent-on-tint transition hover:bg-accent-border"
                  >
                    <Plus size={13} />
                    Mark
                  </button>
                )}
              </li>
            ))}
          </ul>
          {notCheckedIn.length > notCheckedInShown && (
            <div className="px-4 py-3 text-center">
              <button
                type="button"
                onClick={() => setNotCheckedInShown((shown) => shown + NOT_CHECKED_IN_STEP)}
                className="text-sm font-semibold text-accent hover:underline"
              >
                Show {Math.min(NOT_CHECKED_IN_STEP, notCheckedIn.length - notCheckedInShown)} more
                {notCheckedIn.length - notCheckedInShown > NOT_CHECKED_IN_STEP ? ` (${notCheckedIn.length - notCheckedInShown} remaining)` : ''}
              </button>
            </div>
          )}
        </section>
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
