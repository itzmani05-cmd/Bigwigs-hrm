import { FileText } from 'lucide-react'
import { Link } from 'react-router-dom'
import LeaveBalances from '@/features/leave/components/LeaveBalances'
import MyRequests from '@/features/leave/components/MyRequests'
import NewLeaveRequestForm from '@/features/leave/components/NewLeaveRequestForm'
import { useAuth } from '@/shared/context/AuthContext'
import PageHeader from '@/shared/components/ui/PageHeader'

const LeaveRequestPage = () => {
  const { profile, hasPermission } = useAuth()

  return (
    <div className="profile-soft flex flex-col gap-6">
      <PageHeader
        display
        eyebrow={`Leave year ${new Date().getFullYear()} · Resets 1 Jan`}
        title="Leave"
        subtitle="Check your balance, request time off and track your requests."
        actions={
          hasPermission('policies:read') && (
            <Link
              to="/policies"
              className="flex h-10 items-center gap-2 rounded-full border border-border-base bg-header px-4 text-sm font-semibold text-on-surface transition-colors hover:bg-page"
            >
              <FileText size={16} strokeWidth={1.8} />
              Leave policy
            </Link>
          )
        }
      />

      {profile?.employeeId && (hasPermission('leave-balances:read') || hasPermission('leave-requests:apply')) && (
        <>
          {hasPermission('leave-balances:read') && <LeaveBalances employeeId={profile.employeeId} />}

          <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
            <div>
              {hasPermission('leave-requests:apply') && <NewLeaveRequestForm employeeId={profile.employeeId} />}
            </div>
            <div>{hasPermission('leave-requests:apply') && <MyRequests />}</div>
          </div>
        </>
      )}
    </div>
  )
}

export default LeaveRequestPage
