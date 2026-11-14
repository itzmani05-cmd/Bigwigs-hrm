import LeaveBalances from '../../components/leave/LeaveBalances'
import MyRequests from '../../components/leave/MyRequests'
import NewLeaveRequestForm from '../../components/leave/NewLeaveRequestForm'
import { useAuth } from '../../context/AuthContext'
import PageHeader from '../../components/ui/PageHeader'

const LeaveRequestPage = () => {
  const { profile, hasPermission } = useAuth()

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Leave" subtitle="Check your balances, request time off and track your requests." />

      {profile?.employeeId && (hasPermission('leave-balances:read') || hasPermission('leave-requests:apply')) && (
        <>
          {hasPermission('leave-balances:read') && <LeaveBalances employeeId={profile.employeeId} />}

          <div className="grid grid-cols-1 items-start gap-gutter lg:grid-cols-12">
            <div className="lg:col-span-5">
              {hasPermission('leave-requests:apply') && <NewLeaveRequestForm employeeId={profile.employeeId} />}
            </div>
            <div className="lg:col-span-7">
              {hasPermission('leave-requests:apply') && <MyRequests />}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default LeaveRequestPage
