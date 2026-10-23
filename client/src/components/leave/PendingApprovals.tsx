import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { toast } from 'sonner'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import type { LeaveRequest } from '../../types/api'
import Badge from '../ui/Badge'
import { EmptyState, ErrorState } from '../ui/States'
import { ListSkeleton, SkeletonRegion, SkeletonText } from '../ui/Skeleton'
import { leaveInputClass } from './leaveTypeIcons'
import { formatDate } from '../../lib/format'

const employeeLabel = (request: LeaveRequest) =>
  request.employee.displayName ||
  [request.employee.firstName, request.employee.lastName].filter(Boolean).join(' ')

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
    <div className="rounded-surface border border-border-base bg-surface-container-lowest p-5 shadow-sm">
      {isLoading ? (
        <SkeletonRegion label="Loading approvals" className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {Array.from({ length: 2 }, (_, index) => (
            <div key={index} className="rounded-control border border-border-base p-4">
              <ListSkeleton rows={1} trailing label="Loading approval" />
              <SkeletonText lines={2} className="mt-4" />
            </div>
          ))}
        </SkeletonRegion>
      ) : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load pending approvals.')} />
      ) : !data || data.length === 0 ? (
        <EmptyState message="No approvals waiting." hint="Leave requests from your team appear here for your decision." />
      ) : (
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {data.map((request) => (
            <li key={request.id} className="rounded-control border border-border-base p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-body-semibold text-on-surface">
                    {employeeLabel(request)} · {request.leaveType.name}
                  </p>
                  <p className="text-caption text-on-surface-variant">
                    {formatDate(request.startDate)} –{' '}
                    {formatDate(request.endDate)} · {Number(request.durationDays)} day(s)
                  </p>
                  {request.reason && <p className="mt-1 text-sm text-on-surface-variant">"{request.reason}"</p>}
                </div>
                <Badge status={request.status} />
              </div>
              <input
                className={`${leaveInputClass} mt-3`}
                placeholder="Optional comments"
                value={comments[request.id] ?? ''}
                onChange={(event) => setComments((prev) => ({ ...prev, [request.id]: event.target.value }))}
              />
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => decide.mutate({ id: request.id, action: 'approve' })}
                  disabled={decide.isPending}
                  className="rounded-control bg-success-text px-3 py-1.5 text-xs font-bold text-on-primary hover:opacity-90 disabled:opacity-60"
                >
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => decide.mutate({ id: request.id, action: 'reject' })}
                  disabled={decide.isPending}
                  className="rounded-control bg-danger-text px-3 py-1.5 text-xs font-bold text-on-primary hover:opacity-90 disabled:opacity-60"
                >
                  Reject
                </button>
                <button
                  type="button"
                  onClick={() => decide.mutate({ id: request.id, action: 'send-back' })}
                  disabled={decide.isPending}
                  className="rounded-control border border-border-base px-3 py-1.5 text-xs font-semibold text-on-surface hover:bg-surface-container-low disabled:opacity-60"
                >
                  Send Back
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default PendingApprovals
