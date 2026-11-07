import { AlertTriangle, Box, CheckCircle2, Clock } from 'lucide-react'
import type { AssetStatusCounts } from '../../lib/assetsApi'
import StatTile from '../ui/StatTile'

const pct = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0)

const AssetStatsRow = ({ counts }: { counts: AssetStatusCounts | undefined }) => {
  const total = counts?.ALL ?? 0
  const assigned = counts?.ASSIGNED ?? 0
  const inStock = counts?.IN_STOCK ?? 0
  const maintenance = counts?.UNDER_MAINTENANCE ?? 0
  const retired = counts?.RETIRED ?? 0

  return (
    <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
      <StatTile
        label="Total Assets"
        icon={Box}
        value={total}
        sublabel={retired > 0 ? `Includes ${retired} retired` : 'Across all categories'}
      />
      <StatTile label="Assigned" icon={CheckCircle2} tone="success" value={assigned} sublabel={`${pct(assigned, total)}% of total`} />
      <StatTile label="In Stock" icon={Clock} tone="warning" value={inStock} sublabel={`${pct(inStock, total)}% of total`} />
      <StatTile
        label="Under Maintenance"
        icon={AlertTriangle}
        tone="danger"
        value={maintenance}
        sublabel={`${pct(maintenance, total)}% of total`}
      />
    </div>
  )
}

export default AssetStatsRow
