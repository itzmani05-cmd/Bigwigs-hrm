import { fetchTeamAttendance, todayKeyInCompanyZone } from '@/features/attendance/api/attendanceQueries'
import { api } from '@/shared/api/client'
import type { Employee, PaginatedResult } from '@/shared/types/api'
import { useQuery } from '@tanstack/react-query'

/** Today's attendance records, one cached request shared with the dashboard. */
export const useTodayRecords = (enabled: boolean) => {
  const todayKey = todayKeyInCompanyZone()
  return useQuery({
    queryKey: ['attendance', 'dashboard-today', todayKey],
    queryFn: () => fetchTeamAttendance({ range: { fromDate: todayKey, toDate: todayKey }, page: 1, limit: 500 }),
    enabled,
  })
}

/** Only the headcount is needed, so ask for one row and read the total. */
export const useEmployeeCount = (employmentStatus?: string) =>
  useQuery({
    queryKey: ['employees', 'count', employmentStatus ?? 'all'],
    queryFn: async () =>
      (await api.get<PaginatedResult<Employee>>('/employees', { params: { limit: 1, employmentStatus } })).data.total,
    staleTime: 60_000,
  })
