import type { TeamAttendanceFiltersState } from './useTeamAttendanceFilters'
import { fetchTeamAttendance } from '@/features/attendance/api/attendanceQueries'
import { employeesOnWholeDayLeave } from '@/features/attendance/utils/attendanceRules'
import { NOT_CHECKED_IN_STEP, employeeName } from '@/features/attendance/utils/teamAttendance'
import type { TeamPeriod } from '@/features/attendance/utils/teamPeriod'
import { fetchCalendarDay } from '@/features/calendar/api/calendar'
import { api } from '@/shared/api/client'
import type { Employee } from '@/shared/types/api'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'

/** Day view figures: how many are in, late or absent, and who has not checked in. */
export const useTeamDayOverview = (
  filters: TeamAttendanceFiltersState,
  period: TeamPeriod,
  employees: Employee[] | undefined,
) => {
  const { view, status, departmentId, shiftId, employeeId, debouncedSearch } = filters
  const { dayKey, rangeKey, range } = period

  const statQuery = (statStatus: string) => ({
    enabled: view === 'day',
    queryKey: ['attendance', 'team-stat', rangeKey, statStatus, debouncedSearch, departmentId, shiftId],
    queryFn: async () =>
      (
        await fetchTeamAttendance({
          range,
          page: 1,
          limit: 1,
          status: statStatus,
          search: debouncedSearch || undefined,
          departmentId: departmentId || undefined,
          shiftId: shiftId || undefined,
        })
      ).total,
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

  const counts = {
    present: presentQuery.data ?? 0,
    late: lateQuery.data ?? 0,
    early: earlyCheckoutQuery.data ?? 0,
    absent: absentQuery.data ?? 0,
  }
  const loading = {
    present: presentQuery.isLoading,
    late: lateQuery.isLoading,
    early: earlyCheckoutQuery.isLoading,
    absent: absentQuery.isLoading,
    records: dayRecords.isLoading,
  }
  return {
    counts,
    loading,
    dayItems: dayRecords.data?.items ?? [],
    notCheckedInAll,
    notCheckedIn,
    notCheckedInShown,
    setNotCheckedInShown,
  }
}

export type TeamDayOverview = ReturnType<typeof useTeamDayOverview>
