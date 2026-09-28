import PendingApprovals from '../../components/leave/PendingApprovals'
import RequirePermission from '../../components/layout/RequirePermission'
import PageHeader from '../../components/ui/PageHeader'

const TeamApprovalsPage = () => (
  <RequirePermission permission="leave-requests:approve">
    <div className="flex flex-col gap-6">
      <PageHeader title="Team Approvals" subtitle="Leave requests from your team awaiting a decision." />
      <PendingApprovals />
    </div>
  </RequirePermission>
)

export default TeamApprovalsPage
