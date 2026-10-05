import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ChevronRight, FileCheck2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { useAuth } from '../../context/AuthContext'
import { api, toastApiError } from '../../lib/api'
import type { LeaveRequest } from '../../types/api'
import { ErrorState } from '../ui/States'
import { ListSkeleton } from '../ui/Skeleton'

const employeeLabel = (employee: { displayName: string | null; firstName: string; lastName: string | null }) =>
  employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' ')

const PendingApprovalsCard = () => {
  const queryClient = useQueryClient()
  const { hasPermission } = useAuth()
  const canApprove = hasPermission('leave-requests:approve')

  const pendingApprovals = useQuery({
    queryKey: ['leave-requests-pending'],
    queryFn: async () => (await api.get<LeaveRequest[]>('/leave-requests/pending-approvals')).data,
    enabled: canApprove,
  })

  const decide = useMutation({
    mutationFn: ({ id, action }: { id: string; action: 'approve' | 'reject' }) =>
      api.post(`/leave-requests/${id}/${action}`),
    onSuccess: (_data, { action }) => {
      queryClient.invalidateQueries({ queryKey: ['leave-requests-pending'] })
      toast.success(`Leave request ${action === 'approve' ? 'approved' : 'rejected'}`)
    },
    onError: (error) => toastApiError(error, 'Could not update leave request.'),
  })

  if (!canApprove) return null

  return (
    <div className="rounded-xl border border-border-base bg-surface-container-lowest p-5 shadow-sm">
      <Link to="/leave/approvals" className="mb-4 flex items-center justify-between text-on-surface">
        <h3 className="text-section-heading">Pending Approvals</h3>
        <ChevronRight size={16} className="text-on-surface-variant" />
      </Link>
      {pendingApprovals.isLoading ? (
        <ListSkeleton rows={3} trailing label="Loading pending approvals" />
      ) : pendingApprovals.error ? (
        <ErrorState message="Could not load pending approvals." />
      ) : !pendingApprovals.data || pendingApprovals.data.length === 0 ? (
        <div className="flex items-center justify-between gap-3 rounded-lg bg-danger/5 p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-danger/10 text-danger-text">
              <FileCheck2 size={20} />
            </span>
            <div>
              <p className="text-body-semibold text-on-surface">Nothing pending</p>
              <p className="text-caption text-on-surface-variant">You&apos;re all caught up!</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {pendingApprovals.data.slice(0, 4).map((request) => (
            <div key={request.id} className="rounded-md border border-border-base p-3 transition-colors hover:bg-bg-subtle">
              <div className="mb-2 flex items-start justify-between">
                <div>
                  <p className="text-body-semibold text-on-surface">{request.leaveType.name}</p>
                  <p className="text-caption text-on-surface-variant">{employeeLabel(request.employee)}</p>
                </div>
              </div>
              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => decide.mutate({ id: request.id, action: 'reject' })}
                  disabled={decide.isPending}
                  className="text-caption flex-1 rounded border border-border-base bg-surface-container py-1 font-body-semibold text-on-surface transition-colors hover:bg-surface-variant disabled:opacity-60"
                >
                  Deny
                </button>
                <button
                  type="button"
                  onClick={() => decide.mutate({ id: request.id, action: 'approve' })}
                  disabled={decide.isPending}
                  className="text-caption flex-1 rounded bg-primary py-1 font-body-semibold text-on-primary transition-colors hover:bg-primary-container disabled:opacity-60"
                >
                  Approve
                </button>
              </div>
            </div>
          ))}
          <Link
            to="/leave/approvals"
            className="mt-1 block w-full rounded py-2 text-center text-caption font-body-semibold text-primary transition-colors hover:bg-surface-container"
          >
            View All ({pendingApprovals.data.length})
          </Link>
        </div>
      )}
    </div>
  )
}

export default PendingApprovalsCard
