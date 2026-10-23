import { AlertTriangle, Box, CheckCircle2, Clock } from 'lucide-react'
import type { AssetStatusCounts } from '../../lib/assetsApi'

const pct = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0)

const AssetStatsRow = ({ counts }: { counts: AssetStatusCounts | undefined }) => {
  const totalCount = counts?.ALL ?? 0
  const assigned = counts?.ASSIGNED ?? 0
  const inStock = counts?.IN_STOCK ?? 0
  const maintenance = counts?.UNDER_MAINTENANCE ?? 0
  const retired = counts?.RETIRED ?? 0
  const stats = {
    totalCount,
    assigned,
    inStock,
    maintenance,
    assignedPct: pct(assigned, totalCount),
    inStockPct: pct(inStock, totalCount),
    maintenancePct: pct(maintenance, totalCount),
  }

  return (
  <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
    <div className="rounded-surface border border-primary/20 bg-primary/5 p-4">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-control bg-primary/15 text-primary">
          <Box size={20} />
        </span>
        <div className="min-w-0">
          <p className="text-2xl font-bold leading-tight text-on-surface">{stats.totalCount}</p>
          <p className="mt-0.5 text-sm text-on-surface-variant">Total Assets</p>
        </div>
      </div>
      <p className="mt-3 text-xs text-on-surface-variant">
        {retired > 0 ? `Includes ${retired} retired` : 'Across all categories'}
      </p>
    </div>

    <div className="rounded-surface border border-success/20 bg-success/5 p-4">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-control bg-success/15 text-success-text">
          <CheckCircle2 size={20} />
        </span>
        <div className="min-w-0">
          <p className="text-2xl font-bold leading-tight text-on-surface">{stats.assigned}</p>
          <p className="mt-0.5 text-sm text-on-surface-variant">Assigned</p>
        </div>
      </div>
      <div className="mt-3">
        <p className="mb-1 text-xs text-on-surface-variant">{stats.assignedPct}% of total</p>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-container-high">
          <div className="h-full rounded-full bg-success" style={{ width: `${stats.assignedPct}%` }} />
        </div>
      </div>
    </div>

    <div className="rounded-surface border border-warning/20 bg-warning/5 p-4">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-control bg-warning/15 text-warning-text">
          <Clock size={20} />
        </span>
        <div className="min-w-0">
          <p className="text-2xl font-bold leading-tight text-on-surface">{stats.inStock}</p>
          <p className="mt-0.5 text-sm text-on-surface-variant">In Stock</p>
        </div>
      </div>
      <div className="mt-3">
        <p className="mb-1 text-xs text-on-surface-variant">{stats.inStockPct}% of total</p>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-container-high">
          <div className="h-full rounded-full bg-warning" style={{ width: `${stats.inStockPct}%` }} />
        </div>
      </div>
    </div>

    <div className="rounded-surface border border-danger/20 bg-danger/5 p-4">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-control bg-danger/15 text-danger-text">
          <AlertTriangle size={20} />
        </span>
        <div className="min-w-0">
          <p className="text-2xl font-bold leading-tight text-on-surface">{stats.maintenance}</p>
          <p className="mt-0.5 text-sm text-on-surface-variant">Under Maintenance</p>
        </div>
      </div>
      <div className="mt-3">
        <p className="mb-1 text-xs text-on-surface-variant">{stats.maintenancePct}% of total</p>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-container-high">
          <div className="h-full rounded-full bg-danger" style={{ width: `${stats.maintenancePct}%` }} />
        </div>
      </div>
    </div>
  </div>
  )
}

export default AssetStatsRow
