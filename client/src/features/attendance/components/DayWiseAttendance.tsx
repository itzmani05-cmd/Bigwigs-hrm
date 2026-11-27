import { useQuery } from '@tanstack/react-query'
import { eachDayOfInterval, format, isAfter, parseISO } from 'date-fns'
import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '@/shared/context/AuthContext'
import { api, getApiErrorMessage } from '@/shared/api/client'
import { todayKeyInCompanyZone } from '@/features/attendance/api/attendanceQueries'
import { fetchCalendarYear } from '@/features/calendar/api/calendar'
import { formatMinutes } from '@/shared/utils/duration'
import { formatTime } from '@/shared/utils/format'
import type { Attendance, PaginatedResult } from '@/shared/types/api'
import Badge from '@/shared/components/ui/Badge'
import TableFooter from '@/shared/components/ui/TableFooter'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'
import { ErrorState } from '@/shared/components/ui/States'
import {
  tableClass,
  tableFrameClass,
  tbodyClass,
  tdClass,
  thClass,
  theadClass,
  trClass,
} from '@/shared/components/ui/tableStyles'

/** Every day of a weekly or monthly report period, with the signed-in employee's own attendance for each. */
const PAGE_SIZE = 10

const DayWiseAttendance = ({
  fromDate,
  toDate,
  paginate = false,
  employeeId: employeeIdProp,
  title = 'My day-wise attendance',
}: {
  fromDate: string
  toDate: string
  paginate?: boolean
  employeeId?: string
  title?: string
}) => {
  const { profile } = useAuth()
  const employeeId = employeeIdProp ?? profile?.employeeId
  const [page, setPage] = useState(1)
  // Back to the first page when the user moves to another month.
  useEffect(() => setPage(1), [fromDate, paginate])

  const { data, isLoading, error } = useQuery({
    queryKey: ['attendance', 'day-wise', employeeId, fromDate, toDate],
    queryFn: async () =>
      (
        await api.get<PaginatedResult<Attendance>>(`/employees/${employeeId}/attendance`, {
          params: { fromDate, toDate, limit: 62 },
        })
      ).data.items,
    enabled: Boolean(employeeId),
  })
  const { data: calendar } = useQuery({
    queryKey: ['calendar', 'year', parseISO(fromDate).getFullYear()],
    queryFn: () => fetchCalendarYear(parseISO(fromDate).getFullYear()),
    staleTime: 5 * 60_000,
  })

  const byDay = useMemo(
    () => new Map((data ?? []).map((record) => [record.attendanceDate.slice(0, 10), record])),
    [data],
  )
  const holidays = useMemo(
    () =>
      new Map((calendar?.holidays ?? []).filter((h) => h.isActive).map((h) => [h.holidayDate.slice(0, 10), h.name])),
    [calendar],
  )

  if (!employeeId) return null
  if (isLoading) return <TableSkeleton />
  if (error) return <ErrorState message={getApiErrorMessage(error, 'Could not load day-wise attendance.')} />

  const today = parseISO(todayKeyInCompanyZone())
  const allDays = eachDayOfInterval({ start: parseISO(fromDate), end: parseISO(toDate) })
  const totalPages = Math.max(1, Math.ceil(allDays.length / PAGE_SIZE))
  const days = paginate ? allDays.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE) : allDays

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-on-surface">{title}</h3>
      <div className={tableFrameClass}>
        <div className="overflow-x-auto table-scroll">
          <table className={tableClass}>
            <thead className={theadClass}>
              <tr>
                <th className={thClass}>Date</th>
                <th className={thClass}>Check in</th>
                <th className={thClass}>Check out</th>
                <th className={`${thClass} text-right`}>Worked</th>
                <th className={thClass}>Status</th>
              </tr>
            </thead>
            <tbody className={tbodyClass}>
              {days.map((day) => {
                const key = format(day, 'yyyy-MM-dd')
                const record = byDay.get(key)
                const holiday = holidays.get(key)
                const future = isAfter(day, today)
                return (
                  <tr key={key} className={`${trClass} ${future ? 'opacity-50' : ''}`}>
                    <td className={tdClass}>
                      <span className="font-semibold text-on-surface">{format(day, 'd MMM yyyy')}</span>
                      <span className="ml-2 text-xs text-on-surface-variant">{format(day, 'EEE')}</span>
                    </td>
                    <td className={`${tdClass} text-on-surface-variant`}>
                      {record ? formatTime(record.checkInAt) : '—'}
                    </td>
                    <td className={`${tdClass} text-on-surface-variant`}>
                      {record ? formatTime(record.checkOutAt) : '—'}
                    </td>
                    <td className={`${tdClass} text-right tabular-nums`}>
                      {record?.checkInAt ? formatMinutes(record.totalWorkMinutes) : '—'}
                    </td>
                    <td className={tdClass}>
                      {record ? (
                        <Badge status={record.status} />
                      ) : holiday ? (
                        <span className="text-xs font-medium text-on-surface-variant">Holiday · {holiday}</span>
                      ) : (
                        <span className="text-xs text-on-surface-variant">{future ? 'Upcoming' : 'No record'}</span>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        {paginate && (
          <TableFooter
            total={allDays.length}
            rangeStart={(page - 1) * PAGE_SIZE + 1}
            rangeEnd={Math.min(allDays.length, page * PAGE_SIZE)}
            noun="days"
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        )}
      </div>
    </div>
  )
}

export default DayWiseAttendance
