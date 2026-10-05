import { ArrowDown, ArrowRight, ArrowUp, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Skeleton } from './Skeleton'

export type StatTileTone = 'primary' | 'info' | 'success' | 'warning' | 'danger' | 'secondary' | 'neutral'
export type TrendDirection = 'up' | 'down' | 'flat'

const TONES: Record<StatTileTone, { card: string; icon: string }> = {
  primary: { card: 'border-primary/20 bg-primary/5', icon: 'bg-primary/15 text-primary' },
  info: { card: 'border-info/20 bg-info/5', icon: 'bg-info/15 text-info-text' },
  success: { card: 'border-success/20 bg-success/5', icon: 'bg-success/15 text-success-text' },
  warning: { card: 'border-warning/20 bg-warning/5', icon: 'bg-warning/15 text-warning-text' },
  danger: { card: 'border-danger/20 bg-danger/5', icon: 'bg-danger/15 text-danger-text' },
  secondary: { card: 'border-secondary/20 bg-secondary/5', icon: 'bg-secondary/15 text-secondary' },
  neutral: { card: 'border-outline/20 bg-outline/5', icon: 'bg-outline/15 text-on-surface-variant' },
}

const TREND_ICONS: Record<TrendDirection, LucideIcon> = { up: ArrowUp, down: ArrowDown, flat: ArrowRight }
const TREND_TEXT: Record<TrendDirection, string> = {
  up: 'text-success-text',
  down: 'text-danger-text',
  flat: 'text-on-surface-variant',
}

export interface StatTrend {
  direction: TrendDirection
  value: string
  /** Color as if this direction, e.g. 'down' when a rise is bad (overdue going up). */
  tone?: TrendDirection
}

interface StatTileProps {
  icon: LucideIcon
  tone: StatTileTone
  value: ReactNode
  label: string
  sublabel?: string
  trend?: StatTrend
  loading?: boolean
}

/** The app's one stat card: icon, big value, label, optional trend / sublabel line. */
const StatTile = ({ icon: Icon, tone, value, label, sublabel, trend, loading = false }: StatTileProps) => {
  const t = TONES[tone]
  const TrendIcon = trend ? TREND_ICONS[trend.direction] : null
  return (
    <div className={`flex min-w-0 items-start gap-3 rounded-xl border p-4 ${t.card}`} aria-busy={loading || undefined}>
      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${t.icon}`}>
        <Icon size={20} />
      </span>
      <div className="min-w-0">
        {loading ? (
          <span className="flex h-[30px] items-center">
            <Skeleton className="h-6 w-16" />
            <span className="sr-only">Loading {label}</span>
          </span>
        ) : (
          <p className="truncate text-2xl font-bold leading-tight text-on-surface">{value}</p>
        )}
        <p className="mt-0.5 truncate text-sm text-on-surface-variant">{label}</p>
        {loading && (trend || sublabel) ? (
          <Skeleton className="mt-1.5 h-3 w-28" />
        ) : (trend || sublabel) && (
          <p className="mt-1 flex items-center gap-1 truncate text-xs text-on-surface-variant">
            {trend && TrendIcon && (
              <span className={`inline-flex items-center gap-0.5 font-semibold ${TREND_TEXT[trend.tone ?? trend.direction]}`}>
                <TrendIcon size={11} />
                {trend.value}
              </span>
            )}
            {sublabel && <span className="truncate">{sublabel}</span>}
          </p>
        )}
      </div>
    </div>
  )
}

export default StatTile
