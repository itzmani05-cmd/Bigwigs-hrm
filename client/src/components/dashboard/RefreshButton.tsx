import { useIsFetching, useQueryClient } from '@tanstack/react-query'
import { RefreshCw } from 'lucide-react'
import { useNowTick } from '../../hooks/useNowTick'

/** Query roots that feed the dashboards; refreshed together by the button. */
const DASHBOARD_KEYS = ['attendance', 'employees', 'leave-requests-pending', 'audit-logs-recent', 'my-team', 'holidays']

const isDashboardQuery = (query: { queryKey: readonly unknown[] }) => DASHBOARD_KEYS.includes(String(query.queryKey[0]))

const ago = (since: number) => {
  const minutes = Math.floor((Date.now() - since) / 60_000)
  if (minutes < 1) return 'Updated just now'
  if (minutes < 60) return `Updated ${minutes}m ago`
  return `Updated ${Math.floor(minutes / 60)}h ago`
}

const RefreshButton = () => {
  const queryClient = useQueryClient()
  const fetching = useIsFetching() > 0
  useNowTick(30_000)

  // Most recent successful fetch among the dashboard's queries; re-read on every fetch change and tick.
  const updatedAt = Math.max(
    0,
    ...queryClient
      .getQueryCache()
      .findAll({ predicate: isDashboardQuery })
      .map((query) => query.state.dataUpdatedAt),
  )

  const refresh = () =>
    queryClient.invalidateQueries({ predicate: isDashboardQuery })

  return (
    <button
      type="button"
      onClick={refresh}
      disabled={fetching}
      className="flex shrink-0 items-center gap-1.5 rounded-control border border-border-base bg-surface-container-lowest px-3 py-1.5 text-xs font-semibold text-on-surface-variant shadow-sm transition hover:bg-surface-container-low hover:text-on-surface disabled:opacity-70"
      aria-label="Refresh dashboard"
    >
      <RefreshCw size={13} className={fetching ? 'animate-spin' : ''} />
      <span className="hidden sm:inline">{fetching ? 'Refreshing…' : updatedAt ? ago(updatedAt) : 'Refresh'}</span>
    </button>
  )
}

export default RefreshButton
