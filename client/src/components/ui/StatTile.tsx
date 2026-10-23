import { ArrowDown, ArrowRight, ArrowUp, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Skeleton } from './Skeleton'

export type TrendDirection = 'up' | 'down' | 'flat'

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
  value: ReactNode
  label: string
  sublabel?: string
  trend?: StatTrend
  /**
   * Something here needs attention (overdue invoices, a failed payment): the
   * figure is shown in red. Leave it off otherwise; colour means "look at this".
   */
  alert?: boolean
  loading?: boolean
  /** Makes the whole tile a link to the list behind the number. */
  to?: string
}

/**
 * The app's one stat card: a label and a figure on a plain card, with an
 * optional trend or note underneath. No icons or colour fills, so a row of
 * them reads as numbers rather than decoration.
 */
const StatTile = ({ value, label, sublabel, trend, alert = false, loading = false, to }: StatTileProps) => {
  const TrendIcon = trend ? TREND_ICONS[trend.direction] : null
  const className = `min-w-0 rounded-surface border border-border-base bg-surface-container-lowest p-4 ${
    to ? 'block transition hover:border-primary/40 hover:bg-surface-container-low' : ''
  }`
  const body = (
    <>
      <p className="truncate text-sm text-on-surface-variant">{label}</p>
      {loading ? (
        <span className="mt-1 flex h-[30px] items-center">
          <Skeleton className="h-6 w-16" />
          <span className="sr-only">Loading {label}</span>
        </span>
      ) : (
        <p
          className={`mt-1 truncate text-2xl font-semibold leading-tight tabular-nums ${alert ? 'text-danger-text' : 'text-on-surface'}`}
        >
          {value}
        </p>
      )}
      {loading && (trend || sublabel) ? (
        <Skeleton className="mt-1.5 h-3 w-28" />
      ) : (
        (trend || sublabel) && (
          <p className="mt-1 flex items-center gap-1 truncate text-xs text-on-surface-variant">
            {trend && TrendIcon && (
              <span className={`inline-flex items-center gap-0.5 font-semibold ${TREND_TEXT[trend.tone ?? trend.direction]}`}>
                <TrendIcon size={11} />
                {trend.value}
              </span>
            )}
            {sublabel && <span className="truncate">{sublabel}</span>}
          </p>
        )
      )}
    </>
  )
  return to ? (
    <Link to={to} className={className} aria-busy={loading || undefined}>
      {body}
    </Link>
  ) : (
    <div className={className} aria-busy={loading || undefined}>
      {body}
    </div>
  )
}

export default StatTile
