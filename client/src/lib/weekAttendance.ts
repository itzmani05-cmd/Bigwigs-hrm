import { useQuery } from '@tanstack/react-query'
import { subDays } from 'date-fns'
import { fetchTeamAttendance } from './attendanceQueries'

export interface DayBucket {
  date: Date
  label: string
  fullLabel: string
  checkedIn: number
  late: number
  absent: number
}

const key = (d: Date) => d.toLocaleDateString('en-CA')

/** Last 7 days of company attendance bucketed by day (oldest first); one cached request shared by tiles and chart. */
export const useWeekAttendance = (enabled: boolean) => {
  const today = new Date()
  const fromDate = key(subDays(today, 6))
  const toDate = key(today)
  const query = useQuery({
    queryKey: ['attendance', 'dashboard-week', fromDate, toDate],
    queryFn: () => fetchTeamAttendance({ range: { fromDate, toDate }, page: 1, limit: 500 }),
    enabled,
    staleTime: 60 * 1000,
  })

  const days: DayBucket[] = Array.from({ length: 7 }, (_, i) => {
    const date = subDays(today, 6 - i)
    return {
      date,
      label: date.toLocaleDateString(undefined, { weekday: 'short' }),
      fullLabel: date.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'short' }),
      checkedIn: 0,
      late: 0,
      absent: 0,
    }
  })
  const byKey = new Map(days.map((d) => [key(d.date), d]))
  for (const r of query.data?.items ?? []) {
    const b = byKey.get(r.attendanceDate.slice(0, 10))
    if (!b) continue
    if (r.checkInAt) b.checkedIn += 1
    if (r.status === 'LATE') b.late += 1
    if (r.status === 'ABSENT') b.absent += 1
  }
  return { days, isLoading: query.isLoading, error: query.error }
}
