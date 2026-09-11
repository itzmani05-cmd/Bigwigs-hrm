import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import type { LeaveRequest } from '../../types/api'
import Badge from '../ui/Badge'
import { EmptyState, ErrorState, Spinner } from '../ui/States'
import { LEAVE_TYPE_ICONS } from './leaveTypeIcons'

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

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-border-base bg-surface-container-lowest">
      <div className="flex items-center justify-between border-b border-border-base p-6">
        <h3 className="text-section-heading text-on-surface">My Requests</h3>
      </div>
      {isLoading ? (
        <Spinner label="Loading requests..." />
      ) : error ? (
        <div className="p-6">
          <ErrorState message={getApiErrorMessage(error, 'Could not load your leave requests.')} />
        </div>
      ) : !data || data.length === 0 ? (
        <div className="p-6">
          <EmptyState message="You haven't requested any leave yet." />
        </div>
      ) : (
        <div className="flex-1 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border-base bg-bg-subtle">
                <th className="text-label-caps px-6 py-3 uppercase tracking-widest text-outline-variant">Type</th>
                <th className="text-label-caps px-6 py-3 uppercase tracking-widest text-outline-variant">Duration</th>
                <th className="text-label-caps px-6 py-3 uppercase tracking-widest text-outline-variant">Requested On</th>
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
                    <div className="text-body-semibold flex items-center gap-2 text-on-surface">
                      <span className="material-symbols-outlined text-[16px] text-primary">
                        {LEAVE_TYPE_ICONS[request.leaveType.code] ?? 'event'}
                      </span>
                      {request.leaveType.name}
                    </div>
                  </td>
                  <td className="px-6 py-3 text-body text-on-surface-variant">
                    {new Date(request.startDate).toLocaleDateString()} –{' '}
                    {new Date(request.endDate).toLocaleDateString()}
                    <div className="text-caption mt-0.5 text-outline-variant">
                      {Number(request.durationDays)} day(s)
                    </div>
                  </td>
                  <td className="px-6 py-3 text-body text-on-surface-variant">
                    {new Date(request.appliedAt).toLocaleDateString()}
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
                          className="text-body-semibold text-danger opacity-0 transition-opacity hover:underline disabled:opacity-60 group-hover:opacity-100"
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
