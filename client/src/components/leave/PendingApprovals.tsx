import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { CalendarDays, Check, CornerUpLeft, X } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import type { LeaveRequest } from '../../types/api'
import Badge from '../ui/Badge'
import { EmptyState, ErrorState } from '../ui/States'
import { ListSkeleton, SkeletonRegion, SkeletonText } from '../ui/Skeleton'
import { leaveInputClass } from './leaveTypeIcons'
import { employeePhotoSrc } from '../../lib/employeePhoto'
import { formatDate } from '../../lib/format'
import { initialsOf } from '../../lib/profileName'
import AvatarPhoto from '../ui/AvatarPhoto'

const employeeLabel = (request: LeaveRequest) =>
  request.employee.displayName ||
  [request.employee.firstName, request.employee.lastName].filter(Boolean).join(' ')

const dateRange = (request: LeaveRequest) =>
  request.startDate.slice(0, 10) === request.endDate.slice(0, 10)
    ? formatDate(request.startDate)
    : `${formatDate(request.startDate)} – ${formatDate(request.endDate)}`

const PendingApprovals = () => {
  const queryClient = useQueryClient()
  const [comments, setComments] = useState<Record<string, string>>({})

  const { data, isLoading, error } = useQuery({
    queryKey: ['leave-requests-pending'],
    queryFn: async () => {
      const { data } = await api.get<LeaveRequest[]>('/leave-requests/pending-approvals')
      return data
    },
  })

  const decide = useMutation({
    mutationFn: ({ id, action }: { id: string; action: 'approve' | 'reject' | 'send-back' }) =>
      api.post(`/leave-requests/${id}/${action}`, { comments: comments[id] || undefined }),
    onSuccess: (_data, { action }) => {
      queryClient.invalidateQueries({ queryKey: ['leave-requests-pending'] })
      queryClient.invalidateQueries({ queryKey: ['leave-requests-all'] })
      const label = action === 'approve' ? 'approved' : action === 'reject' ? 'rejected' : 'sent back'
      toast.success(`Leave request ${label}`)
    },
    onError: (error) => toastApiError(error, 'Could not update leave request.'),
  })

  return (
    <div className="flex flex-col gap-4">
      {data && data.length > 0 && (
        <p className="text-sm text-on-surface-variant">
          <span className="font-semibold text-on-surface">{data.length}</span> request{data.length === 1 ? '' : 's'} waiting for your decision
        </p>
      )}
      {isLoading ? (
        <SkeletonRegion label="Loading approvals" className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {Array.from({ length: 2 }, (_, index) => (
            <div key={index} className="rounded-surface border border-border-base bg-surface-container-lowest p-5 shadow-sm">
              <ListSkeleton rows={1} trailing label="Loading approval" />
              <SkeletonText lines={2} className="mt-4" />
            </div>
          ))}
        </SkeletonRegion>
      ) : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load pending approvals.')} />
      ) : !data || data.length === 0 ? (
        <div className="rounded-surface border border-dashed border-border-base bg-surface-container-lowest">
          <EmptyState message="You're all caught up." hint="Leave requests from your team appear here for your decision." />
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {data.map((request) => {
            const name = employeeLabel(request)
            return (
              <li
                key={request.id}
                className="flex flex-col gap-4 rounded-surface border border-border-base bg-surface-container-lowest p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex items-start gap-3">
                  <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary/10 text-sm font-bold text-primary">
                    {initialsOf(name)}
                    <AvatarPhoto src={employeePhotoSrc(request.employeeId, request.employee.profilePhotoUrl)} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-body-semibold text-on-surface">{name}</p>
                    <p className="text-caption text-on-surface-variant font-mono">{request.employee.employeeCode}</p>
                  </div>
                  <Badge status={request.status} />
                </div>

                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                    {request.leaveType.name}
                  </span>
                  <span className="flex items-center gap-1.5 text-on-surface-variant">
                    <CalendarDays size={14} strokeWidth={1.75} aria-hidden="true" />
                    {dateRange(request)}
                  </span>
                  <span className="rounded-full bg-surface-container px-2.5 py-0.5 text-xs font-semibold tabular-nums text-on-surface">
                    {request.isHalfDay ? 'Half day' : `${Number(request.durationDays)} day${Number(request.durationDays) === 1 ? '' : 's'}`}
                  </span>
                </div>

                {request.reason && (
                  <p className="rounded-control border-l-2 border-primary/40 bg-surface-container-low px-3 py-2 text-sm text-on-surface-variant">
                    {request.reason}
                  </p>
                )}

                <input
                  className={leaveInputClass}
                  placeholder="Add a comment (optional)"
                  aria-label={`Comment for ${name}`}
                  value={comments[request.id] ?? ''}
                  onChange={(event) => setComments((prev) => ({ ...prev, [request.id]: event.target.value }))}
                />

                <div className="mt-auto flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => decide.mutate({ id: request.id, action: 'approve' })}
                    disabled={decide.isPending}
                    className="flex h-9 items-center gap-1.5 rounded-control bg-success-text px-4 text-sm font-semibold text-on-primary transition hover:opacity-90 active:scale-95 disabled:opacity-60"
                  >
                    <Check size={16} strokeWidth={2.25} aria-hidden="true" />
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => decide.mutate({ id: request.id, action: 'reject' })}
                    disabled={decide.isPending}
                    className="flex h-9 items-center gap-1.5 rounded-control border border-danger-text/40 px-4 text-sm font-semibold text-danger-text transition hover:bg-danger-text/10 active:scale-95 disabled:opacity-60"
                  >
                    <X size={16} strokeWidth={2.25} aria-hidden="true" />
                    Reject
                  </button>
                  <button
                    type="button"
                    onClick={() => decide.mutate({ id: request.id, action: 'send-back' })}
                    disabled={decide.isPending}
                    className="ml-auto flex h-9 items-center gap-1.5 rounded-control px-3 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container hover:text-on-surface disabled:opacity-60"
                  >
                    <CornerUpLeft size={16} strokeWidth={1.75} aria-hidden="true" />
                    Send back
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export default PendingApprovals
