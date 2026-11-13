import { useAuth } from '../../context/AuthContext'
import { useNowTick } from '../../hooks/useNowTick'
import { formatHeaderDate, greetingForHour } from '../../lib/dashboardDate'
import { usePendingApprovals } from '../../lib/pendingApprovals'
import { profileName } from '../../lib/profileName'
import RefreshButton from './RefreshButton'

const DashboardGreeting = () => {
  const { profile } = useAuth()
  const pending = usePendingApprovals()
  // Re-render every minute so the greeting and date roll over in a long-lived tab.
  useNowTick(60_000)
  const now = new Date()
  const firstName = profileName(profile).split(/\s+/)[0] || 'there'
  const pendingCount = pending.data?.length ?? 0

  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <h1 className="text-page-title-mobile text-on-surface sm:text-page-title">
          {greetingForHour(now.getHours())}, {firstName}
        </h1>
        <p className="mt-1.5 text-sm text-on-surface-variant">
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
      <RefreshButton />
    </div>
  )
}

export default DashboardGreeting
