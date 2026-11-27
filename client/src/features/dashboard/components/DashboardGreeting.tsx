import type { ReactNode } from 'react'
import { useAuth } from '@/shared/context/AuthContext'
import { useNowTick } from '@/shared/hooks/useNowTick'
import { formatHeaderStamp, greetingForHour } from '@/features/dashboard/utils/dashboardDate'
import { profileName } from '@/shared/utils/profileName'
import RefreshButton from './RefreshButton'

interface DashboardGreetingProps {
  /** Replaces "Good afternoon, Name" (e.g. "Organisation overview"). */
  title?: string
  /** One line under the title; defaults to the generic workforce sentence. */
  subtitle?: ReactNode
  /** Text added to the date stamp, e.g. "HR". */
  stamp?: string
  /** Buttons shown beside the refresh button. */
  actions?: ReactNode
}

const DashboardGreeting = ({ title, subtitle, stamp, actions }: DashboardGreetingProps = {}) => {
  const { profile } = useAuth()
  // Re-render every minute so the greeting and date roll over in a long-lived tab.
  useNowTick(60_000)
  const now = new Date()
  const firstName = profileName(profile).split(/\s+/)[0] || 'there'

  return (
    <div className="flex flex-wrap items-end justify-between gap-3 pt-2">
      <div>
        <p className="text-[11px] font-semibold uppercase leading-none tracking-[0.08em] tabular-nums text-ink-muted">
          {formatHeaderStamp(now)}
          {stamp ? ` · ${stamp.toUpperCase()}` : ''}
        </p>
        <h1 className="mt-1.5 text-[28px] font-medium leading-[1.1] tracking-[-0.025em] text-on-surface sm:text-[40px]">
          {title ?? `${greetingForHour(now.getHours())}, ${firstName}`}
        </h1>
        <p className="mt-1.5 text-sm text-ink-3">
          {subtitle ?? 'Here’s what needs your attention across today’s workforce.'}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {actions}
        <RefreshButton />
      </div>
    </div>
  )
}

export default DashboardGreeting
