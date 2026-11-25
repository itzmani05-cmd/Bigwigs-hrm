import type { TeamAttendanceFiltersState } from './useTeamAttendanceFilters'
import { fetchTeamAttendance } from '@/features/attendance/api/attendanceQueries'
import { PAGE_SIZE } from '@/features/attendance/utils/teamAttendance'
import type { TeamPeriod } from '@/features/attendance/utils/teamPeriod'
import { keepPreviousData, useQuery } from '@tanstack/react-query'

/** The paged day-by-day records for the current filters. */
export const useTeamRecords = (filters: TeamAttendanceFiltersState, period: TeamPeriod) => {
  const { page, status, departmentId, shiftId, employeeId, debouncedSearch } = filters
  const { range, rangeKey } = period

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

  const totalPages = data ? Math.max(1, Math.ceil(data.total / PAGE_SIZE)) : 1
  const rangeStart = data && data.total > 0 ? (page - 1) * PAGE_SIZE + 1 : 0
  const rangeEnd = data ? Math.min(data.total, page * PAGE_SIZE) : 0
  return { data, isLoading, error, isPlaceholderData, totalPages, rangeStart, rangeEnd }
}

export type TeamRecords = ReturnType<typeof useTeamRecords>
