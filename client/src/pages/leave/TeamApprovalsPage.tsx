import { useState } from 'react'
import AllLeaveRequests from '../../components/leave/AllLeaveRequests'
import PendingApprovals from '../../components/leave/PendingApprovals'
import RequirePermission from '../../components/layout/RequirePermission'
import PageHeader from '../../components/ui/PageHeader'
import Tabs from '../../components/ui/Tabs'
import { useAuth } from '../../context/AuthContext'

const TABS = [
  { id: 'pending', label: 'Pending' },
  { id: 'all', label: 'All requests' },
] as const

type TabId = (typeof TABS)[number]['id']

const TeamApprovalsPage = () => {
  const { hasPermission } = useAuth()
  const [tab, setTab] = useState<TabId>('pending')
  const canSeeAll = hasPermission('leave-requests:read')

  return (
    <RequirePermission permission="leave-requests:approve">
      <div className="flex flex-col gap-6">
        <PageHeader title="Leave Approvals" subtitle="Leave requests awaiting a decision, and the full request history." />
        {canSeeAll && <Tabs tabs={TABS} value={tab} onChange={setTab} />}
        {tab === 'all' && canSeeAll ? <AllLeaveRequests /> : <PendingApprovals />}
      </div>
    </RequirePermission>
  )
}

export default TeamApprovalsPage
