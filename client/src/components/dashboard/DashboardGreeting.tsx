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
    <div
      className="relative flex items-start justify-between gap-3 overflow-hidden rounded-surface border border-sidebar-border bg-sidebar px-5 py-6 shadow-md sm:px-7"
      style={{
        backgroundImage:
          'radial-gradient(circle at 92% 0%, color-mix(in srgb, var(--color-primary-container) 35%, transparent), transparent 45%), linear-gradient(110deg, var(--color-sidebar), var(--color-sidebar-border))',
      }}
    >
      <span className="absolute inset-y-0 left-0 w-1 bg-sidebar-accent" aria-hidden="true" />
      <div>
        <h1 className="text-page-title-mobile text-sidebar-text-strong sm:text-page-title">
          {greetingForHour(now.getHours())}, {firstName}
        </h1>
        <p className="mt-1 text-sm text-sidebar-text">
          {formatHeaderDate(now)}
          {pendingCount > 0 && (
            <>
              {' · '}
              <span className="font-semibold text-sidebar-text-strong">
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
