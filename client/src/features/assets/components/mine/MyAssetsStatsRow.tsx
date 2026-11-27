import StatStrip from '@/shared/components/ui/StatStrip'

interface MyAssetsStats {
  totalAssigned: number
  inUse: number
  underService: number
  returnPending: number
  /** Requests still waiting on the asset team. */
  openRequests: number
  /** Distinct category names of what is assigned, e.g. ["Laptop", "Monitor"]. */
  categories: string[]
}

const MyAssetsStatsRow = ({ stats }: { stats: MyAssetsStats }) => (
  <StatStrip
    items={[
      {
        label: 'Assigned',
        value: stats.totalAssigned,
        chip:
          stats.totalAssigned > 0 && stats.inUse === stats.totalAssigned
            ? { text: 'All in use', tone: 'good' }
            : undefined,
        note: stats.categories.length
          ? stats.categories.map((name) => name.toLowerCase()).join(' + ')
          : 'Nothing assigned to you',
      },
      {
        label: 'Under service',
        value: stats.underService,
        note: stats.underService ? 'being repaired' : 'nothing being repaired',
      },
      {
        label: 'Open requests',
        value: stats.openRequests,
        note: stats.openRequests ? 'waiting on the asset team' : 'no requests waiting',
      },
      {
        label: 'Return pending',
        value: stats.returnPending,
        chip: stats.returnPending > 0 ? { text: 'Action', tone: 'highlight' } : undefined,
        note: stats.returnPending ? 'to hand back' : 'nothing to hand back',
      },
    ]}
  />
)

export default MyAssetsStatsRow
