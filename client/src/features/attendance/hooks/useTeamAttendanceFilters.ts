import { todayKeyInCompanyZone } from '@/features/attendance/api/attendanceQueries'
import { STATUS_OPTIONS, type ViewMode } from '@/features/attendance/utils/teamAttendance'
import { useDebounced } from '@/features/payroll/utils/payrollHelpers'
import { addDays, addMonths, addWeeks, parseISO } from 'date-fns'
import { useSearchParams } from 'react-router-dom'
import { useState } from 'react'

/** The period, paging and filter state of the team attendance page. */
export const useTeamAttendanceFilters = () => {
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

  const step = (direction: -1 | 1) => {
    setAnchor((current) =>
      view === 'day'
        ? addDays(current, direction)
        : view === 'week'
          ? addWeeks(current, direction)
          : addMonths(current, direction),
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

  const resetFilters = () => {
    setStatus('')
    setDepartmentId('')
    setShiftId('')
    setEmployeeId('')
    setSearch('')
    setPage(1)
  }

  const hasFilters = Boolean(status || departmentId || shiftId || employeeId || search.trim())

  return {
    view,
    anchor,
    setAnchor,
    page,
    setPage,
    status,
    setStatus,
    departmentId,
    setDepartmentId,
    shiftId,
    setShiftId,
    search,
    setSearch,
    debouncedSearch,
    employeeId,
    setEmployeeId,
    step,
    changeView,
    resetFilters,
    hasFilters,
  }
}

export type TeamAttendanceFiltersState = ReturnType<typeof useTeamAttendanceFilters>
