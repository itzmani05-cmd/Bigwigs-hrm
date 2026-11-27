import type { TeamAttendanceFiltersState } from './useTeamAttendanceFilters'
import { fetchAttendanceReport } from '@/features/attendance/api/attendanceReport'
import { PAGE_SIZE, WEEK_STATUS_COUNT } from '@/features/attendance/utils/teamAttendance'
import type { TeamPeriod } from '@/features/attendance/utils/teamPeriod'
import { keepPreviousData, useQuery } from '@tanstack/react-query'

/**
 * Week and Month views list one row per employee (days present / absent, hours worked).
 * Picking an employee's "View" switches to their day-by-day records.
 */
export const useTeamPeriodSummary = (filters: TeamAttendanceFiltersState, period: TeamPeriod) => {
  const { view, page, status, departmentId, shiftId, employeeId, debouncedSearch } = filters
  const { range } = period

  const weekSummaryMode = view !== 'day' && !employeeId
  const weekReport = useQuery({
    queryKey: ['attendance', 'period-report', view, range.fromDate, departmentId, shiftId],
    enabled: weekSummaryMode,
    placeholderData: keepPreviousData,
    queryFn: () =>
      fetchAttendanceReport({
        period: view === 'month' ? 'monthly' : 'weekly',
        date: range.fromDate,
        departmentId: departmentId || undefined,
        shiftId: shiftId || undefined,
      }),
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

  return { weekSummaryMode, weekReport, weekRows, weekPages, weekPageRows }
}

export type TeamPeriodSummary = ReturnType<typeof useTeamPeriodSummary>
