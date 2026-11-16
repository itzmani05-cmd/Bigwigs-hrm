import { ArrowDown, ArrowRight, ArrowUp, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import CountUp from './CountUp'
import { Skeleton } from './Skeleton'
import Sparkline from './Sparkline'

type TrendDirection = 'up' | 'down' | 'flat'

const TREND_ICONS: Record<TrendDirection, LucideIcon> = { up: ArrowUp, down: ArrowDown, flat: ArrowRight }
const TREND_TEXT: Record<TrendDirection, string> = {
  up: 'text-success-text',
  down: 'text-danger-text',
  flat: 'text-on-surface-variant',
}

type StatTone = 'primary' | 'success' | 'warning' | 'danger' | 'neutral'

const TONE_CHIP: Record<StatTone, string> = {
  primary: 'bg-primary/10 text-primary',
  success: 'bg-success/10 text-success-text',
  warning: 'bg-warning/10 text-warning-text',
  danger: 'bg-danger/10 text-danger-text',
  neutral: 'bg-tertiary-fixed text-on-surface-variant',
}

const TONE_COLOR: Record<StatTone, string> = {
  primary: 'var(--color-primary)',
  success: 'var(--color-success)',
  warning: 'var(--color-warning)',
  danger: 'var(--color-danger)',
  neutral: 'var(--color-outline)',
}

interface StatTrend {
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
  /** A glyph that says what the figure counts, shown in a tinted chip. Pair it with `tone`. */
  icon?: LucideIcon
  /** What the chip's colour means: success = good, warning = watch, danger = act. Defaults to primary. */
  tone?: StatTone
  /**
   * Something here needs attention (overdue invoices, a failed payment): the
   * figure is shown in red. Leave it off otherwise; colour means "look at this".
   */
  alert?: boolean
  loading?: boolean
  /** Makes the whole tile a link to the list behind the number. */
  to?: string
  /** `sm` for tiles that hold a word or two (a role, a shift) rather than a big number. */
  size?: 'md' | 'sm'
  /** Recent values, oldest first, drawn as a small self-drawing trend line under the figure. */
  spark?: number[]
}

/**
 * The app's one stat card: a label and a figure, with an optional trend or
 * note underneath. An icon chip is optional and its colour carries meaning
 * (see `tone`), so only add one where it tells the tiles in a row apart.
 */
const StatTile = ({ value, label, sublabel, trend, icon: Icon, tone = 'primary', alert = false, loading = false, to, size = 'md', spark }: StatTileProps) => {
  const TrendIcon = trend ? TREND_ICONS[trend.direction] : null
  const className = `relative flex min-w-0 items-start justify-between gap-2 rounded-surface border border-border-base bg-surface-container-lowest p-4 shadow-sm sm:gap-3 sm:p-5 ${
    to ? 'transition duration-150 hover:border-tertiary hover:shadow-md motion-safe:hover:-translate-y-0.5' : ''
  }`
  const text = (
    <div className="min-w-0 flex-1">
      <p className={`line-clamp-2 text-sm text-on-surface-variant sm:line-clamp-none sm:truncate ${Icon ? 'pr-9 sm:pr-0' : ''}`}>{label}</p>
      {loading ? (
        <span className="mt-1 flex h-[30px] items-center">
          <Skeleton className="h-6 w-16" />
          <span className="sr-only">Loading {label}</span>
        </span>
      ) : (
        <p
          className={`mt-1.5 truncate font-bold leading-tight tracking-tight tabular-nums ${size === 'sm' ? 'text-lg' : 'text-2xl sm:text-[1.75rem]'} ${alert ? 'text-danger-text' : 'text-on-surface'}`}
        >
          {typeof value === 'number' ? <CountUp value={value} /> : value}
        </p>
      )}
      {loading && (trend || sublabel) ? (
        <Skeleton className="mt-1.5 h-3 w-28" />
      ) : (
        (trend || sublabel) && (
          <p className="mt-1 flex flex-wrap items-center gap-x-1 text-xs text-on-surface-variant sm:flex-nowrap sm:truncate">
            {trend && TrendIcon && (
              <span className={`inline-flex items-center gap-0.5 font-semibold ${TREND_TEXT[trend.tone ?? trend.direction]}`}>
                <TrendIcon size={11} />
                {trend.value}
              </span>
            )}
            {sublabel && <span className="sm:truncate">{sublabel}</span>}
          </p>
        )
      )}
      {!loading && spark && spark.length > 1 && (
        <div className="mt-2.5 w-full max-w-36">
          <Sparkline data={spark} color={alert ? 'var(--color-danger)' : TONE_COLOR[tone]} />
        </div>
      )}
    </div>
  )
  const body = (
    <>
      {text}
      {Icon && (
        <span
          className={`absolute right-3 top-3 flex h-8 w-8 shrink-0 items-center justify-center rounded-surface sm:static sm:h-10 sm:w-10 ${TONE_CHIP[alert ? 'danger' : tone]}`}
          aria-hidden="true"
        >
          <Icon size={20} strokeWidth={1.75} />
        </span>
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
