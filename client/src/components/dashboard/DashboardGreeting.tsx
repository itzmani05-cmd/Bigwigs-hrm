import { useAuth } from '../../context/AuthContext'
import { formatHeaderDate, greetingForHour } from '../../lib/dashboardDate'
import { profileName } from '../../lib/profileName'

const DashboardGreeting = () => {
  const { profile } = useAuth()
  const now = new Date()
  const firstName = profileName(profile).split(/\s+/)[0] || 'there'

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h1 className="text-page-title text-on-surface">
          {greetingForHour(now.getHours())}, {firstName}! 👋
        </h1>
        <p className="mt-1 text-sm text-on-surface-variant">Here&apos;s what&apos;s happening in your workspace today.</p>
      </div>
      <div className="text-left sm:text-right">
        <p className="text-body-semibold text-on-surface">{formatHeaderDate(now)}</p>
        <p className="text-sm text-on-surface-variant">Stay productive, keep growing.</p>
      </div>
    </div>
  )
}

export default DashboardGreeting
