import { useQuery } from '@tanstack/react-query'
import { addMonths, format, subMonths } from 'date-fns'
import { ChevronLeft, ChevronRight, History } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { getApiErrorMessage } from '@/shared/api/client'
import { fetchAttendanceHistory } from '@/features/attendance/api/attendanceQueries'
import { formatMinutes } from '@/shared/utils/duration'
import { useAuth } from '@/shared/context/AuthContext'
import Badge from '@/shared/components/ui/Badge'
import { Card } from '@/shared/components/ui/Card'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'
import TableFooter from '@/shared/components/ui/TableFooter'
import { formatDate, formatTime } from '@/shared/utils/format'

const PAGE_SIZE = 10

const STATUS_OPTIONS = [
  { value: '', label: 'All statuses' },
  { value: 'PRESENT', label: 'Present' },
  { value: 'LATE', label: 'Late' },
  { value: 'EARLY_CHECKOUT', label: 'Early checkout' },
  { value: 'ABSENT', label: 'Absent' },
]

const selectClass =
  'h-9 rounded-control border border-border-base bg-surface-container-lowest px-3 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

/** `children` renders inside the same card, under the history table (used for the period report). */
const AttendanceHistoryCard = ({ children }: { children?: ReactNode }) => {
  const { profile } = useAuth()
  const employeeId = profile?.employeeId
  const [month, setMonth] = useState(() => new Date())
  const [page, setPage] = useState(1)
  const [status, setStatus] = useState('')

  const { data, isLoading, error } = useQuery({
    queryKey: ['attendance', 'history', employeeId, format(month, 'yyyy-MM'), page, status],
    queryFn: () =>
      fetchAttendanceHistory({ employeeId: employeeId!, month, page, limit: PAGE_SIZE, status: status || undefined }),
    enabled: Boolean(employeeId),
  })

  const totalPages = data ? Math.max(1, Math.ceil(data.total / PAGE_SIZE)) : 1
  const rangeStart = data && data.total > 0 ? (page - 1) * PAGE_SIZE + 1 : 0
  const rangeEnd = data ? Math.min(data.total, page * PAGE_SIZE) : 0

  const changeMonth = (direction: -1 | 1) => {
    setMonth((current) => (direction === 1 ? addMonths(current, 1) : subMonths(current, 1)))
    setPage(1)
  }

  return (
    <Card className="p-0">
      <div className="flex flex-col gap-3 border-b border-border-base px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-primary/10 text-primary">
            <History size={18} />
          </span>
          <div>
            <h2 className="text-base font-bold text-on-surface">Attendance History</h2>
            <p className="text-sm text-on-surface-variant">Your check-ins for {format(month, 'MMMM yyyy')}.</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={status}
            onChange={(event) => {
              setStatus(event.target.value)
              setPage(1)
            }}
            aria-label="Filter by status"
            className={selectClass}
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option.label} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <div className="flex items-center rounded-control border border-border-base bg-surface-container-lowest">
            <button
              type="button"
              onClick={() => changeMonth(-1)}
              aria-label="Previous month"
              className="flex h-9 w-9 items-center justify-center text-on-surface-variant transition-colors hover:bg-surface-container-low"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="min-w-20 px-2 text-center text-sm font-semibold text-on-surface">
              {format(month, 'MMM yyyy')}
            </span>
            <button
              type="button"
              onClick={() => changeMonth(1)}
              aria-label="Next month"
              className="flex h-9 w-9 items-center justify-center text-on-surface-variant transition-colors hover:bg-surface-container-low"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {isLoading ? (
        <TableSkeleton columns={5} rows={8} label="Loading history" />
      ) : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load attendance history.')} />
      ) : !data || data.items.length === 0 ? (
        <EmptyState message="No attendance records for this period." hint="Pick a different month or date range." />
      ) : (
        <div className="overflow-x-auto table-scroll">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="border-b border-border-base bg-surface-container-low text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
              <tr>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Check In</th>
                <th className="px-5 py-3">Check Out</th>
                <th className="px-5 py-3">Worked</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-base">
              {data.items.map((record) => {
                const date = new Date(record.attendanceDate)
                return (
                  <tr key={record.id} className="hover:bg-primary/5">
                    <td className="px-5 py-3">
                      <p className="font-semibold text-on-surface">
                        {formatDate(date)}
                      </p>
                      <p className="text-xs text-on-surface-variant">
                        {date.toLocaleDateString(undefined, { weekday: 'long' })}
                      </p>
                    </td>
                    <td className="px-5 py-3 text-on-surface-variant">{formatTime(record.checkInAt)}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{formatTime(record.checkOutAt)}</td>
                    <td className="px-5 py-3 font-medium text-on-surface">
                      {record.checkInAt ? formatMinutes(record.totalWorkMinutes) : '—'}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Badge status={record.status} />
                        {record.correctedAt && (
                          <span
                            title={record.correctionReason ?? undefined}
                            className="rounded-full bg-surface-container-high px-2 py-0.5 text-xs font-medium text-on-surface-variant"
                          >
                            Edited by HR
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      <TableFooter
        total={data?.total ?? 0}
        rangeStart={rangeStart}
        rangeEnd={rangeEnd}
        noun="records"
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />

      {children && <div className="border-t border-border-base p-5">{children}</div>}
    </Card>
  )
}

export default AttendanceHistoryCard
