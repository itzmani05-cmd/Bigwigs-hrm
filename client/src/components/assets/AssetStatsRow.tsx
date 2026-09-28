import { AlertTriangle, Box, CheckCircle2, Clock, TrendingUp } from 'lucide-react'

interface AssetStats {
  totalCount: number
  assigned: number
  inStock: number
  maintenance: number
  assignedPct: number
  inStockPct: number
  maintenancePct: number
}

const AssetStatsRow = ({ stats }: { stats: AssetStats }) => (
  <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
    <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
          <Box size={20} />
        </span>
        <div className="min-w-0">
          <p className="text-2xl font-bold leading-tight text-on-surface">{stats.totalCount}</p>
          <p className="mt-0.5 text-sm text-on-surface-variant">Total Assets</p>
        </div>
      </div>
      <p className="mt-3 flex items-center gap-1 text-xs font-semibold text-success-text">
        <TrendingUp size={12} /> 12% from last month
      </p>
    </div>

    <div className="rounded-xl border border-success/20 bg-success/5 p-4">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-success/15 text-success-text">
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

    <div className="rounded-xl border border-warning/20 bg-warning/5 p-4">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-warning/15 text-warning-text">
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

    <div className="rounded-xl border border-danger/20 bg-danger/5 p-4">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-danger/15 text-danger-text">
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

export default AssetStatsRow
