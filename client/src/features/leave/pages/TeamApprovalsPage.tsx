import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import AllLeaveRequests from '@/features/leave/components/AllLeaveRequests'
import PendingApprovals from '@/features/leave/components/PendingApprovals'
import RequirePermission from '@/features/layout/components/RequirePermission'
import PageHeader from '@/shared/components/ui/PageHeader'
import { useAuth } from '@/shared/context/AuthContext'
import { api } from '@/shared/api/client'
import type { LeaveRequest } from '@/shared/types/api'
import SegmentedControl from '@/shared/components/anim/SegmentedControl'

type TabId = 'pending' | 'all'

const TeamApprovalsPage = () => {
  const { hasPermission } = useAuth()
  const [tab, setTab] = useState<TabId>('pending')
  const canSeeAll = hasPermission('leave-requests:read')

  // Same query as the pending list, so the badge never costs another request.
  const { data: pending } = useQuery({
    queryKey: ['leave-requests-pending'],
    queryFn: async () => (await api.get<LeaveRequest[]>('/leave-requests/pending-approvals')).data,
  })

  return (
    <RequirePermission permission="leave-requests:approve">
      <div className="flex flex-col gap-6">
        <PageHeader
          display
          eyebrow="Leave · Approvals"
          title="Leave approvals"
          subtitle="Requests waiting for your decision, soonest first."
          actions={
            canSeeAll && (
              <SegmentedControl
                ariaLabel="Leave approvals views"
                value={tab}
                onChange={setTab}
                options={[
                  { id: 'pending', label: 'Pending', count: pending?.length, accentCount: true },
                  { id: 'all', label: 'All requests' },
                ]}
              />
            )
          }
        />
        {tab === 'all' && canSeeAll ? <AllLeaveRequests /> : <PendingApprovals />}
      </div>
    </RequirePermission>
  )
}

export default TeamApprovalsPage
