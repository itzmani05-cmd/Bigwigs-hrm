import { Box, CheckCircle2, Clock, Wrench } from 'lucide-react'

interface MyAssetsStats {
  totalAssigned: number
  inUse: number
  underService: number
  returnPending: number
}

const StatCard = ({
  icon: Icon,
  tone,
  value,
  label,
}: {
  icon: typeof Box
  tone: 'primary' | 'success' | 'neutral' | 'warning'
  value: number
  label: string
}) => {
  const TONES: Record<typeof tone, { card: string; icon: string }> = {
    primary: { card: 'border-primary/20 bg-primary/5', icon: 'bg-primary/15 text-primary' },
    success: { card: 'border-success/20 bg-success/5', icon: 'bg-success/15 text-success-text' },
    neutral: { card: 'border-outline/20 bg-outline/5', icon: 'bg-outline/15 text-outline' },
    warning: { card: 'border-warning/20 bg-warning/5', icon: 'bg-warning/15 text-warning-text' },
  }
  const t = TONES[tone]
  return (
    <div className={`flex items-center gap-3 rounded-surface border p-4 ${t.card}`}>
      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-control ${t.icon}`}>
        <Icon size={20} />
      </span>
      <div className="min-w-0">
        <p className="text-sm text-on-surface-variant">{label}</p>
        <p className="text-2xl font-bold leading-tight text-on-surface">{value}</p>
      </div>
    </div>
  )
}

const MyAssetsStatsRow = ({ stats }: { stats: MyAssetsStats }) => (
  <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
    <StatCard icon={Box} tone="primary" value={stats.totalAssigned} label="Total Assigned" />
    <StatCard icon={CheckCircle2} tone="success" value={stats.inUse} label="In Use" />
    <StatCard icon={Wrench} tone="neutral" value={stats.underService} label="Under Service" />
    <StatCard icon={Clock} tone="warning" value={stats.returnPending} label="Return Pending" />
  </div>
)

export default MyAssetsStatsRow
