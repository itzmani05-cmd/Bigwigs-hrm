import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../../context/AuthContext'
import { api } from '../../lib/api'
import { formatHeaderDate, greetingForHour } from '../../lib/dashboardDate'
import { profileName } from '../../lib/profileName'
import type { LeaveRequest } from '../../types/api'

const DashboardGreeting = () => {
  const { profile, hasPermission } = useAuth()
  const canApprove = hasPermission('leave-requests:approve')
  const now = new Date()
  const firstName = profileName(profile).split(/\s+/)[0] || 'there'

  const pending = useQuery({
    queryKey: ['leave-requests-pending'],
    queryFn: async () => (await api.get<LeaveRequest[]>('/leave-requests/pending-approvals')).data,
    enabled: canApprove,
  })
  const pendingCount = pending.data?.length ?? 0

  return (
    <div>
      <h1 className="text-page-title text-on-surface">
        {greetingForHour(now.getHours())}, {firstName}
      </h1>
      <p className="mt-1 text-sm text-on-surface-variant">
        {formatHeaderDate(now)}
        {pendingCount > 0 && (
          <>
            {' · '}
            <span className="font-semibold text-on-surface">
              {pendingCount} leave {pendingCount === 1 ? 'request' : 'requests'} to review
            </span>
          </>
        )}
      </p>
    </div>
  )
}

export default DashboardGreeting
