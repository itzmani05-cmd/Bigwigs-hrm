import { useQuery } from '@tanstack/react-query'
import { subDays } from 'date-fns'
import { fetchDailyAttendanceSummary } from '@/features/attendance/api/attendanceQueries'

interface DayBucket {
  date: Date
  label: string
  fullLabel: string
  checkedIn: number
  late: number
  absent: number
}

const key = (d: Date) => d.toLocaleDateString('en-CA')

/** Last 7 days of company attendance bucketed by day (oldest first); exact server-side counts, one cached request shared by tiles and chart. */
export const useWeekAttendance = (enabled: boolean, shiftId?: string) => {
  const today = new Date()
  const fromDate = key(subDays(today, 6))
  const toDate = key(today)
  const query = useQuery({
    queryKey: ['attendance', 'dashboard-week', fromDate, toDate, shiftId ?? ''],
    queryFn: () => fetchDailyAttendanceSummary({ fromDate, toDate, shiftId }),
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
  for (const r of query.data ?? []) {
    const b = byKey.get(r.date)
    if (!b) continue
    b.checkedIn = r.checkedIn
    b.late = r.late
    b.absent = r.absent
  }
  return { days, isLoading: query.isLoading, error: query.error }
}
