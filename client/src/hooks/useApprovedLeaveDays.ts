import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { approvedLeaveDays } from '../lib/attendanceRules'
import { fetchCalendarYear } from '../lib/calendarApi'

/** A year of holidays, events and approved leave, plus the days this employee is on leave. */
export const useApprovedLeaveDays = (employeeId: string | null | undefined, year: number, enabled = true) => {
  const { data: calendar } = useQuery({
    queryKey: ['calendar', 'year', year],
    queryFn: () => fetchCalendarYear(year),
    staleTime: 5 * 60_000,
    enabled,
  })
  const leaveDays = useMemo(() => approvedLeaveDays(calendar?.leaves ?? [], employeeId), [calendar, employeeId])
  return { calendar, leaveDays }
}
