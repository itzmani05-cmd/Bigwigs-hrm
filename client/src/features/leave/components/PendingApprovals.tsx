import { useQuery } from '@tanstack/react-query'
import { CheckCircle2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useAuth } from '@/shared/context/AuthContext'
import { api, getApiErrorMessage } from '@/shared/api/client'
import type { LeaveBalance } from '@/shared/types/api'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { SkeletonRegion, SkeletonText } from '@/shared/components/ui/Skeleton'
import StatStrip from '@/shared/components/ui/StatStrip'
import PendingRequestList from './PendingRequestList'
import RequestDetail from './RequestDetail'
import { useLeaveDecisions } from '@/features/leave/hooks/useLeaveDecisions'
import { usePendingRequests } from '@/features/leave/hooks/usePendingRequests'
import { useRequestFilters } from '@/features/leave/hooks/useRequestFilters'
import { startOf } from '@/features/leave/utils/pendingRequests'
import { buildPendingStats } from '@/features/leave/utils/pendingStats'

const PendingApprovals = () => {
  const { hasPermission } = useAuth()
  const canReadAll = hasPermission('leave-requests:read')
  const canReadPeople = hasPermission('employees:read')
  const canReadBalances = hasPermission('leave-balances:read')

  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [checked, setChecked] = useState<Set<string>>(new Set())
  const [comments, setComments] = useState<Record<string, string>>({})

  const { pending, all, directory, today, clashesWith, isLoading, error } = usePendingRequests({
    canReadAll,
    canReadPeople,
  })
  const filters = useRequestFilters(pending)
  const { visible } = filters
  const selected = visible.find((request) => request.id === selectedId) ?? visible[0] ?? null

  // Keep a valid request in the detail pane as the list changes.
  useEffect(() => {
    if (selected && selected.id !== selectedId) setSelectedId(selected.id)
  }, [selected, selectedId])

  const { decided, decide, approveSelected } = useLeaveDecisions({ comments, visible, setChecked, setSelectedId })

  const balances = useQuery({
    queryKey: ['leave-balances', selected?.employeeId],
    queryFn: async () => (await api.get<LeaveBalance[]>(`/employees/${selected!.employeeId}/leave-balances`)).data,
    enabled: canReadBalances && Boolean(selected),
  })

  const stats = buildPendingStats({ pending, today, clashesWith, all, canReadAll })

  if (isLoading) {
    return (
      <SkeletonRegion
        label="Loading approvals"
        className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
      >
        <div className="rounded-surface border border-border-base bg-surface-container-lowest p-5">
          <SkeletonText lines={6} />
        </div>
        <div className="rounded-surface border border-border-base bg-surface-container-lowest p-5">
          <SkeletonText lines={8} />
        </div>
      </SkeletonRegion>
    )
  }
  if (error) return <ErrorState message={getApiErrorMessage(error, 'Could not load pending approvals.')} />
  if (pending.length === 0) {
    return (
      <div className="space-y-5">
        <StatStrip items={stats} />
        <div className="rounded-surface border border-dashed border-border-base bg-surface-container-lowest">
          <EmptyState
            icon={CheckCircle2}
            message="You're all caught up."
            hint="Leave requests from your team appear here for your decision."
          />
        </div>
      </div>
    )
  }

  const selectedBalance = selected
    ? (balances.data?.find(
        (balance) => balance.leaveTypeId === selected.leaveTypeId && balance.year === startOf(selected).getFullYear(),
      ) ?? balances.data?.find((balance) => balance.leaveTypeId === selected.leaveTypeId))
    : undefined
  const clashes = selected ? clashesWith(selected) : []
  const teamSize = selected?.employee.departmentId
    ? (directory.data ?? []).filter(
        (person) => person.departmentId === selected.employee.departmentId && person.employmentStatus === 'ACTIVE',
      ).length
    : 0

  return (
    <div className="space-y-5">
      <StatStrip items={stats} />

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <PendingRequestList
          filters={filters}
          today={today}
          selectedId={selected?.id}
          onSelect={setSelectedId}
          checked={checked}
          setChecked={setChecked}
          decided={decided}
          hasClash={(request) => clashesWith(request).length > 0}
          approving={approveSelected.isPending}
          onApproveChecked={() => approveSelected.mutate([...checked])}
        />

        {selected && (
          <RequestDetail
            request={selected}
            canReadPeople={canReadPeople}
            balance={selectedBalance}
            clashes={clashes}
            teamSize={teamSize}
            comment={comments[selected.id] ?? ''}
            onCommentChange={(value) => setComments((previous) => ({ ...previous, [selected.id]: value }))}
            busy={decide.isPending}
            onDecide={(action) => decide.mutate({ id: selected.id, action })}
          />
        )}
      </div>
    </div>
  )
}

export default PendingApprovals
