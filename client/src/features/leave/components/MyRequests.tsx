import { todayKeyInCompanyZone } from '@/features/attendance/api/attendanceQueries'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { format } from 'date-fns'
import { useState } from 'react'
import { toast } from 'sonner'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import { useAuth } from '@/shared/context/AuthContext'
import type { Holiday, LeaveRequest } from '@/shared/types/api'
import { ErrorState } from '@/shared/components/ui/States'
import { ListSkeleton } from '@/shared/components/ui/Skeleton'
import { formatDate } from '@/shared/utils/format'

type Filter = 'ALL' | 'PENDING' | 'APPROVED' | 'REJECTED'
const FILTERS: { value: Filter; label: string }[] = [
  { value: 'ALL', label: 'All' },
  { value: 'PENDING', label: 'Pending' },
  { value: 'APPROVED', label: 'Approved' },
  { value: 'REJECTED', label: 'Rejected' },
]

const STATUS_PILL: Record<string, { dot: string; className: string; label: string }> = {
  PENDING: { dot: 'bg-warning', className: 'bg-warning/10 text-warning-text', label: 'Pending' },
  APPROVED: { dot: 'bg-success', className: 'bg-success/10 text-success-text', label: 'Approved' },
  REJECTED: { dot: 'bg-danger', className: 'bg-danger/10 text-danger-text', label: 'Rejected' },
  CANCELLED: { dot: 'bg-outline', className: 'bg-surface-container text-on-surface-variant', label: 'Cancelled' },
}

const MyRequests = () => {
  const queryClient = useQueryClient()
  const { hasPermission } = useAuth()
  const [filter, setFilter] = useState<Filter>('ALL')

  const { data, isLoading, error } = useQuery({
    queryKey: ['leave-requests-mine'],
    queryFn: async () => (await api.get<LeaveRequest[]>('/leave-requests/me')).data,
  })
  const holidays = useQuery({
    queryKey: ['holidays'],
    queryFn: async () => (await api.get<Holiday[]>('/holidays')).data,
    enabled: hasPermission('holidays:read'),
  })

  const cancelMutation = useMutation({
    mutationFn: (id: string) => api.patch(`/leave-requests/${id}/cancel`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leave-requests-mine'] })
      toast.success('Leave request cancelled')
    },
    onError: (error) => toastApiError(error, 'Could not cancel leave request.'),
  })

  const all = data ?? []
  const countOf = (value: Filter) =>
    value === 'ALL' ? all.length : all.filter((request) => request.status === value).length
  const shown = filter === 'ALL' ? all : all.filter((request) => request.status === filter)
  const today = todayKeyInCompanyZone()
  const upcoming = (holidays.data ?? [])
    .filter((holiday) => holiday.isActive && holiday.holidayDate.slice(0, 10) >= today)
    .sort((a, b) => a.holidayDate.localeCompare(b.holidayDate))
    .slice(0, 3)

  return (
    <section className="overflow-hidden rounded-[20px] border border-border-soft bg-surface-container-lowest">
      <div className="p-5 pb-4">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-lg font-semibold text-on-surface">My requests</h2>
          <span className="text-sm text-ink-muted">{new Date().getFullYear()}</span>
        </div>
        <div role="tablist" className="ui-tabs mt-4 grid grid-cols-4 gap-1 rounded-[14px] bg-page p-1">
          {FILTERS.map((item) => {
            const active = filter === item.value
            return (
              <button
                key={item.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item.value)}
                className={`ui-segment flex flex-col items-center rounded-[10px] px-1 py-1.5 text-xs font-semibold leading-tight transition-colors ${
                  active
                    ? 'bg-surface-container-lowest text-on-surface shadow-[0_1px_2px_rgba(20,22,26,0.06)]'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {item.label}
                <span className="tabular-nums">{countOf(item.value)}</span>
              </button>
            )
          })}
        </div>
      </div>

      {isLoading ? (
        <ListSkeleton rows={3} variant="boxed" trailing label="Loading requests" />
      ) : error ? (
        <div className="p-5">
          <ErrorState message={getApiErrorMessage(error, 'Could not load your leave requests.')} />
        </div>
      ) : shown.length === 0 ? (
        <p className="border-t border-border-soft px-5 py-8 text-center text-sm text-ink-muted">
          {all.length === 0
            ? "You haven't requested any leave yet."
            : `No ${FILTERS.find((item) => item.value === filter)?.label.toLowerCase()} requests.`}
        </p>
      ) : (
        <ul className="max-h-[28rem] divide-y divide-border-soft overflow-y-auto border-t border-border-soft">
          {shown.map((request) => {
            const days = Number(request.durationDays)
            const start = new Date(request.startDate)
            const sameDay = request.startDate.slice(0, 10) === request.endDate.slice(0, 10)
            const status = STATUS_PILL[request.status] ?? STATUS_PILL.CANCELLED
            const canCancel = hasPermission('leave-requests:cancel') && ['PENDING', 'APPROVED'].includes(request.status)
            const halves = [
              request.isHalfDay && 'Half day',
              request.startHalfDay && 'First day half',
              request.endHalfDay && 'Last day half',
            ].filter(Boolean)
            return (
              <li key={request.id} className="flex items-start gap-3 px-5 py-4">
                <span className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-[12px] bg-page">
                  <span className="text-[10px] font-semibold uppercase leading-none tracking-wide text-ink-muted">
                    {format(start, 'MMM')}
                  </span>
                  <span className="mt-0.5 text-lg font-semibold leading-none text-on-surface">
                    {format(start, 'dd')}
                  </span>
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <p className="text-sm font-semibold text-on-surface">
                      {request.leaveType.name} leave · {days} {days === 1 ? 'day' : 'days'}
                    </p>
                    <span
                      className={`flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-semibold ${status.className}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} aria-hidden="true" />
                      {status.label}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[13px] text-ink-muted">
                    {sameDay
                      ? format(start, 'EEE, d MMM yyyy')
                      : `${formatDate(request.startDate)} → ${formatDate(request.endDate)}`}{' '}
                    · requested {formatDate(request.appliedAt)}
                  </p>
                  {halves.length > 0 && <p className="text-[13px] text-ink-muted">{halves.join(' · ')}</p>}
                  {canCancel && (
                    <button
                      type="button"
                      onClick={() => cancelMutation.mutate(request.id)}
                      disabled={cancelMutation.isPending}
                      className="mt-1.5 text-[13px] font-semibold text-danger-text hover:underline disabled:opacity-60"
                    >
                      Cancel request
                    </button>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      )}

      {upcoming.length > 0 && (
        <div className="bg-page px-5 py-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted">Upcoming holidays</p>
          <ul className="mt-2 space-y-1.5">
            {upcoming.map((holiday) => (
              <li key={holiday.id} className="flex items-center justify-between gap-3 text-sm">
                <span className="truncate text-on-surface">{holiday.name}</span>
                <span className="shrink-0 text-ink-muted">{format(new Date(holiday.holidayDate), 'EEE, d MMM')}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

export default MyRequests
