import { createElement } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Calendar, FileClock, ListPlus, Plus } from 'lucide-react'
import { toast } from 'sonner'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import type { LeaveRequest } from '../../types/api'
import Badge from '../ui/Badge'
import { ErrorState } from '../ui/States'
import { ListSkeleton } from '../ui/Skeleton'
import { LEAVE_TYPE_ICONS } from './leaveTypeIcons'
import { NEW_LEAVE_REQUEST_FORM_ID } from './NewLeaveRequestForm'
import { formatDate } from '../../lib/format'

const MyRequests = () => {
  const queryClient = useQueryClient()
  const { hasPermission } = useAuth()

  const { data, isLoading, error } = useQuery({
    queryKey: ['leave-requests-mine'],
    queryFn: async () => {
      const { data } = await api.get<LeaveRequest[]>('/leave-requests/me')
      return data
    },
  })

  const cancelMutation = useMutation({
    mutationFn: (id: string) => api.patch(`/leave-requests/${id}/cancel`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leave-requests-mine'] })
      toast.success('Leave request cancelled')
    },
    onError: (error) => toastApiError(error, 'Could not cancel leave request.'),
  })

  const focusNewRequestForm = () => {
    document.getElementById(NEW_LEAVE_REQUEST_FORM_ID)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-surface border border-border-base bg-surface-container-lowest shadow-sm">
      <div className="flex flex-col gap-4 border-b border-border-base px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-primary/10 text-primary">
            <ListPlus size={18} />
          </span>
          <div>
            <h3 className="text-section-heading text-on-surface">My Requests</h3>
            <p className="text-caption text-on-surface-variant">View and track the status of your leave requests.</p>
          </div>
        </div>
        {data && data.length > 0 && (
          <span className="w-fit rounded-full bg-surface-container px-2.5 py-1 text-caption font-semibold text-on-surface-variant">
            {data.length} {data.length === 1 ? 'request' : 'requests'}
          </span>
        )}
      </div>
      {isLoading ? (
        <ListSkeleton rows={3} variant="boxed" trailing label="Loading requests" />
      ) : error ? (
        <div className="p-6">
          <ErrorState message={getApiErrorMessage(error, 'Could not load your leave requests.')} />
        </div>
      ) : !data || data.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 px-6 py-10 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <FileClock size={28} strokeWidth={1.5} />
          </span>
          <h4 className="mt-2 text-body-semibold text-on-surface">You haven't requested any leave yet.</h4>
          <p className="max-w-xs text-caption text-on-surface-variant">
            Your leave requests will appear here once you submit them.
          </p>
          <button
            type="button"
            onClick={focusNewRequestForm}
            className="mt-4 flex items-center gap-2 rounded-control bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container"
          >
            <Plus size={16} />
            New Leave Request
          </button>
        </div>
      ) : (
        <ul className="flex max-h-[34rem] flex-1 flex-col divide-y divide-border-base overflow-y-auto">
          {data.map((request) => {
            const days = Number(request.durationDays)
            const sameDay = request.startDate.slice(0, 10) === request.endDate.slice(0, 10)
            const canCancel =
              hasPermission('leave-requests:cancel') && ['PENDING', 'APPROVED'].includes(request.status)
            const halves = [
              request.isHalfDay && 'Half day',
              request.startHalfDay && 'First day half',
              request.endHalfDay && 'Last day half',
            ].filter(Boolean)
            return (
              <li key={request.id} className="flex items-start gap-3 px-5 py-4 transition-colors hover:bg-primary/5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-primary/10 text-primary">
                  {createElement(LEAVE_TYPE_ICONS[request.leaveType.code] ?? Calendar, { size: 18, strokeWidth: 1.75 })}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <p className="text-body-semibold text-on-surface">{request.leaveType.name}</p>
                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-caption font-semibold text-primary">
                      {days} {days === 1 ? 'day' : 'days'}
                    </span>
                    {halves.map((label) => (
                      <span key={String(label)} className="rounded-full bg-surface-container px-2 py-0.5 text-caption text-on-surface-variant">
                        {label}
                      </span>
                    ))}
                  </div>
                  <p className="mt-1 text-caption text-on-surface-variant">
                    {sameDay
                      ? formatDate(request.startDate)
                      : `${formatDate(request.startDate)} → ${formatDate(request.endDate)}`}
                  </p>
                  <p className="mt-0.5 text-caption text-on-surface-variant">Requested on {formatDate(request.appliedAt)}</p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-2">
                  <Badge status={request.status} />
                  {canCancel && (
                    <button
                      type="button"
                      onClick={() => cancelMutation.mutate(request.id)}
                      disabled={cancelMutation.isPending}
                      className="rounded-control border border-danger/30 px-2.5 py-1 text-caption font-semibold text-danger-text transition-colors hover:bg-danger/10 disabled:opacity-60"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export default MyRequests
