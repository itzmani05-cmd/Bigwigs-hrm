import { useQuery } from '@tanstack/react-query'
import { api } from '../lib/api'
import type { CompanyEvent, Holiday } from '../types/api'

export interface CalendarYearData {
  holidays: Holiday[]
  events: CompanyEvent[]
}

export const calendarYearQueryKey = (year: number) => ['calendar', year] as const

/**
 * Fetches a whole year of combined calendar data in one request and caches it
 * per year, so navigating months (or revisiting a previously loaded year)
 * within the staleTime window never triggers another request.
 */
export const useCalendarYear = (year: number) =>
  useQuery({
    queryKey: calendarYearQueryKey(year),
    queryFn: async () => (await api.get<CalendarYearData>(`/calendar?year=${year}`)).data,
    staleTime: 10 * 60 * 1000,
  })
