import { useQuery } from '@tanstack/react-query'
import { addMonths, format, subMonths } from 'date-fns'
import { useEffect, useRef, useState } from 'react'
import { getApiErrorMessage } from '../../lib/api'
import { fetchAttendanceHistory } from '../../lib/attendanceQueries'
import { formatMinutes } from '../../lib/duration'
import { useAuth } from '../../context/AuthContext'
import Badge from '../ui/Badge'
import { Card } from '../ui/Card'
import { EmptyState, ErrorState, Spinner } from '../ui/States'

const PAGE_SIZE = 5

const STATUS_OPTIONS = [
  { value: undefined, label: 'All statuses' },
  { value: 'PRESENT', label: 'Present' },
  { value: 'LATE', label: 'Late' },
  { value: 'EARLY_CHECKOUT', label: 'Early checkout' },
  { value: 'ABSENT', label: 'Absent' },
] as const

const AttendanceHistoryCard = () => {
  const { profile } = useAuth()
  const employeeId = profile?.employeeId
  const [month, setMonth] = useState(() => new Date())
  const [page, setPage] = useState(1)
  const [status, setStatus] = useState<string | undefined>(undefined)
  const [filterOpen, setFilterOpen] = useState(false)
  const filterRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!filterOpen) return
    const onClickOutside = (event: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        setFilterOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [filterOpen])

  const { data, isLoading, error } = useQuery({
    queryKey: ['attendance', 'history', employeeId, format(month, 'yyyy-MM'), page, status],
    queryFn: () => fetchAttendanceHistory({ employeeId: employeeId!, month, page, limit: PAGE_SIZE, status }),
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
    <Card className="relative">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-bold text-on-surface">Attendance History</h2>
        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg border border-border-base">
            <button
              type="button"
              onClick={() => changeMonth(-1)}
              aria-label="Previous month"
              className="flex h-8 w-8 items-center justify-center text-on-surface-variant transition-colors hover:bg-surface-container-low"
            >
              <span className="material-symbols-outlined text-[18px]">chevron_left</span>
            </button>
            <span className="flex items-center gap-1.5 px-2 text-caption font-semibold text-on-surface">
              <span className="material-symbols-outlined text-[16px] text-on-surface-variant">calendar_month</span>
              {format(month, 'MMM yyyy')}
            </span>
            <button
              type="button"
              onClick={() => changeMonth(1)}
              aria-label="Next month"
              className="flex h-8 w-8 items-center justify-center text-on-surface-variant transition-colors hover:bg-surface-container-low"
            >
              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </button>
          </div>
          <div className="relative" ref={filterRef}>
            <button
              type="button"
              onClick={() => setFilterOpen((open) => !open)}
              className={`flex items-center gap-1.5 rounded-lg border px-2 py-1 text-caption font-semibold transition-colors ${
                filterOpen || status
                  ? 'border-primary/30 bg-primary/5 text-primary'
                  : 'border-border-base text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">filter_list</span>
            </button>
            {filterOpen && (
              <div className="absolute right-0 top-full z-20 mt-1 w-44 rounded-lg border border-border-base bg-surface py-1 shadow-lg">
                {STATUS_OPTIONS.map((option) => (
                  <button
                    key={option.label}
                    type="button"
                    onClick={() => {
                      setStatus(option.value)
                      setPage(1)
                      setFilterOpen(false)
                    }}
                    className={`flex w-full items-center justify-between px-3 py-1.5 text-left text-caption transition-colors hover:bg-surface-container-high ${
                      status === option.value ? 'font-semibold text-primary' : 'text-on-surface-variant'
                    }`}
                  >
                    {option.label}
                    {status === option.value && <span className="material-symbols-outlined text-[16px]">check</span>}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {isLoading ? (
        <Spinner label="Loading history..." />
      ) : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load attendance history.')} />
      ) : !data || data.items.length === 0 ? (
        <EmptyState message="No attendance records for this period." />
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border-base">
                  <th className="text-label-caps px-3 py-1.5 uppercase tracking-widest text-outline-variant">Date</th>
                  <th className="text-label-caps px-3 py-1.5 uppercase tracking-widest text-outline-variant">Check In</th>
                  <th className="text-label-caps px-3 py-1.5 uppercase tracking-widest text-outline-variant">Check Out</th>
                  <th className="text-label-caps px-3 py-1.5 uppercase tracking-widest text-outline-variant">Worked</th>
                  <th className="text-label-caps px-3 py-1.5 uppercase tracking-widest text-outline-variant">Status</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((record) => (
                  <tr key={record.id} className="border-b border-border-base last:border-0">
                    <td className="px-3 py-1">
                      <span className="flex items-center gap-1 text-caption text-on-surface">
                        {new Date(record.attendanceDate).toLocaleDateString(undefined, {
                          day: 'numeric',
                          month: 'short',
                        })}
                        <span className="rounded text-caption text-on-surface-variant">
                          {new Date(record.attendanceDate).toLocaleDateString(undefined, { weekday: 'short' })}
                        </span>
                      </span>
                    </td>
                    <td className="px-3 py-1.5 text-caption text-on-surface-variant">
                      {record.checkInAt
                        ? new Date(record.checkInAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                        : '—'}
                    </td>
                    <td className="px-3 py-1.5 text-caption text-on-surface-variant">
                      {record.checkOutAt
                        ? new Date(record.checkOutAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                        : '—'}
                    </td>
                    <td className="px-3 py-1.5 text-caption text-on-surface-variant">
                      {record.checkInAt ? formatMinutes(record.totalWorkMinutes) : '—'}
                    </td>
                    <td className="px-2.5 py-1.5">
                      <Badge status={record.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Pagination */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-caption text-on-surface-variant">
            <span>
              Showing {rangeStart} to {rangeEnd} of {data.total} records
            </span>
            {totalPages > 1 && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page <= 1}
                  aria-label="Previous page"
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-border-base disabled:opacity-40"
                >
                  <span className="material-symbols-outlined text-[16px]">chevron_left</span>
                </button>
                {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
                  <button
                    key={pageNumber}
                    type="button"
                    onClick={() => setPage(pageNumber)}
                    className={`flex h-7 w-7 items-center justify-center rounded-lg text-caption font-semibold transition-colors ${
                      pageNumber === page
                        ? 'bg-primary text-on-primary'
                        : 'border border-border-base text-on-surface-variant hover:bg-surface-container-low'
                    }`}
                  >
                    {pageNumber}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page >= totalPages}
                  aria-label="Next page"
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-border-base disabled:opacity-40"
                >
                  <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </Card>
  )
}

export default AttendanceHistoryCard
