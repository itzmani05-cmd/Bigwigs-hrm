import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { FileClock, ListPlus, Plus } from 'lucide-react'
import { toast } from 'sonner'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import type { LeaveRequest } from '../../types/api'
import Badge from '../ui/Badge'
import { ErrorState } from '../ui/States'
import { TableSkeleton } from '../ui/Skeleton'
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
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-border-base bg-surface-container-lowest">
      <div className="flex flex-col gap-4 border-b border-border-base p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <ListPlus size={18} />
          </span>
          <div>
            <h3 className="text-section-heading text-on-surface">My Requests</h3>
            <p className="text-caption text-on-surface-variant">View and track the status of your leave requests.</p>
          </div>
        </div>
      </div>
      {isLoading ? (
        <TableSkeleton columns={5} rows={4} label="Loading requests" />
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
            className="mt-4 flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-body-semibold text-on-primary transition-colors hover:bg-primary/90"
          >
            <Plus size={16} />
            New Leave Request
          </button>
        </div>
      ) : (
        <div className="flex-1 overflow-x-auto table-scroll">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border-base bg-bg-subtle">
                <th className="text-label-caps px-6 py-3 uppercase tracking-widest text-outline-variant">Type</th>
                <th className="text-label-caps px-6 py-3 uppercase tracking-widest text-outline-variant">Duration</th>
                <th className="text-label-caps px-6 py-3 uppercase tracking-widest text-outline-variant">Req On</th>
                <th className="text-label-caps px-6 py-3 uppercase tracking-widest text-outline-variant">Status</th>
                <th className="text-label-caps px-6 py-3 text-right uppercase tracking-widest text-outline-variant">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {data.map((request) => (
                <tr
                  key={request.id}
                  className="group border-b border-border-base transition-colors hover:bg-surface-container-low"
                >
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-2 text-caption font-semibold text-on-surface">
                      <span className="material-symbols-outlined text-[16px] text-primary">
                        {LEAVE_TYPE_ICONS[request.leaveType.code] ?? 'event'}
                      </span>
                      {request.leaveType.name}
                    </div>
                  </td>
                  <td className="px-6 py-3 text-caption text-on-surface-variant">
                    {formatDate(request.startDate)} to{' '}
                    {formatDate(request.endDate)}
                    <div className="text-caption mt-0.5 text-outline-variant">
                      {Number(request.durationDays)} day(s)
                    </div>
                  </td>
                  <td className="px-6 py-3 text-caption text-on-surface-variant">
                    {formatDate(request.appliedAt)}
                  </td>
                  <td className="px-6 py-3">
                    <Badge status={request.status} />
                  </td>
                  <td className="px-6 py-3 text-right">
                    {hasPermission('leave-requests:cancel') &&
                      ['PENDING', 'APPROVED'].includes(request.status) && (
                        <button
                          type="button"
                          onClick={() => cancelMutation.mutate(request.id)}
                          disabled={cancelMutation.isPending}
                          className="rounded-md border border-danger/30 px-2.5 py-1 text-caption font-semibold text-danger-text transition-colors hover:bg-danger/10 disabled:opacity-60"
                        >
                          Cancel
                        </button>
                      )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default MyRequests
