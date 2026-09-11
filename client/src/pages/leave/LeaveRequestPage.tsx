import LeaveBalances from '../../components/leave/LeaveBalances'
import MyRequests from '../../components/leave/MyRequests'
import NewLeaveRequestForm from '../../components/leave/NewLeaveRequestForm'
import PendingApprovals from '../../components/leave/PendingApprovals'
import { useAuth } from '../../context/AuthContext'

const LeaveRequestPage = () => {
  const { profile, hasPermission } = useAuth()

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h2 className="text-page-title text-on-surface">Leave Request</h2>
        <p className="mt-1 text-body text-on-surface-variant">Manage your time off and view pending requests.</p>
      </header>

      {profile?.employeeId && (hasPermission('leave-balances:read') || hasPermission('leave-requests:apply')) && (
        <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
          <div className="flex flex-col gap-gutter lg:col-span-4">
            {hasPermission('leave-balances:read') && <LeaveBalances employeeId={profile.employeeId} />}
            {hasPermission('leave-requests:apply') && <NewLeaveRequestForm employeeId={profile.employeeId} />}
          </div>
          <div className="lg:col-span-8">
            {hasPermission('leave-requests:apply') && <MyRequests />}
          </div>
        </div>
      )}

      {hasPermission('leave-requests:approve') && <PendingApprovals />}
    </div>
  )
}

export default LeaveRequestPage
