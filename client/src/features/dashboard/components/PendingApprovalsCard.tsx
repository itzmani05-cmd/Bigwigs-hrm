import { ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { formatDate } from '@/shared/utils/format'
import { useDecideLeave, usePendingApprovals } from '@/features/leave/api/pendingApprovals'
import { Card, CardHeader } from '@/shared/components/ui/Card'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { ListSkeleton } from '@/shared/components/ui/Skeleton'

const employeeLabel = (employee: { displayName: string | null; firstName: string; lastName: string | null }) =>
  employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' ')

const PendingApprovalsCard = () => {
  const { enabled, data, isLoading, error } = usePendingApprovals()
  const decide = useDecideLeave()
  // Deny is destructive for the requester, so it takes a second click.
  const [confirmingId, setConfirmingId] = useState<string | null>(null)

  if (!enabled) return null

  const act = (id: string, action: 'approve' | 'reject') => {
    setConfirmingId(null)
    decide.mutate({ id, action })
  }

  return (
    <Card>
      <CardHeader
        title="Pending Approvals"
        subtitle={data && data.length > 0 ? `${data.length} waiting for your decision` : undefined}
        action={
          <Link
            to="/leave/approvals"
            className="flex shrink-0 items-center gap-0.5 text-sm font-semibold text-primary hover:underline"
          >
            View all
            <ChevronRight size={14} />
          </Link>
        }
      />
      {isLoading ? (
        <ListSkeleton rows={3} trailing label="Loading pending approvals" />
      ) : error ? (
        <ErrorState message="Could not load pending approvals." />
      ) : !data || data.length === 0 ? (
        <EmptyState message="No approvals waiting." hint="Leave requests that need your decision appear here." />
      ) : (
        <ul className="flex flex-col gap-3">
          {data.slice(0, 4).map((request) => {
            const sameDay = request.startDate.slice(0, 10) === request.endDate.slice(0, 10)
            const days = request.isHalfDay
              ? 'Half day'
              : `${request.durationDays} day${request.durationDays === 1 ? '' : 's'}`
            return (
              <li
                key={request.id}
                className="rounded-control border border-border-base p-3 transition-colors hover:bg-bg-subtle"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-body-semibold text-on-surface">{employeeLabel(request.employee)}</p>
                    <p className="truncate text-caption text-on-surface-variant">{request.leaveType.name}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-surface-container-high px-2 py-0.5 text-xs font-semibold text-on-surface-variant">
                    {days}
                  </span>
                </div>
                <p className="mt-1 text-xs text-on-surface-variant">
                  {sameDay
                    ? formatDate(request.startDate)
                    : `${formatDate(request.startDate)} – ${formatDate(request.endDate)}`}
                </p>
                {request.reason && (
                  <p className="mt-1 line-clamp-2 text-xs italic text-on-surface-variant">“{request.reason}”</p>
                )}
                <div className="mt-3 flex gap-2">
                  {confirmingId === request.id ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setConfirmingId(null)}
                        className="text-caption flex-1 rounded-control border border-border-base bg-surface-container py-1 font-body-semibold text-on-surface hover:bg-surface-variant"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => act(request.id, 'reject')}
                        disabled={decide.isPending}
                        className="text-caption flex-1 rounded-control bg-danger py-1 font-body-semibold text-on-accent hover:opacity-90 disabled:opacity-50"
                      >
                        Confirm deny
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => setConfirmingId(request.id)}
                        disabled={decide.isPending}
                        className="text-caption flex-1 rounded-control border border-border-base bg-surface-container py-1 font-body-semibold text-on-surface transition-colors hover:bg-surface-variant disabled:opacity-60"
                      >
                        Deny
                      </button>
                      <button
                        type="button"
                        onClick={() => act(request.id, 'approve')}
                        disabled={decide.isPending}
                        className="text-caption flex-1 rounded-control bg-primary py-1 font-body-semibold text-on-primary transition-colors hover:bg-primary-container disabled:opacity-50"
                      >
                        Approve
                      </button>
                    </>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </Card>
  )
}

export default PendingApprovalsCard
