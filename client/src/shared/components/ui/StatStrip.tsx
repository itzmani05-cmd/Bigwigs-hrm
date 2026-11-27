import { Link } from 'react-router-dom'
import { formatFinal, type StatFormat } from '@/shared/utils/formatStat'
import CountUp from '@/shared/components/anim/CountUp'

export type StatChipTone = 'good' | 'bad' | 'neutral' | 'highlight' | 'warn'
export type { StatFormat }

export interface StatItem {
  label: string
  value: number | string
  /** How a numeric `value` is written. A string value is shown exactly as given. */
  format?: StatFormat
  /** Leave out when there is nothing to say (no change, nothing pending): an empty chip is never drawn. */
  chip?: { text: string; tone: StatChipTone }
  /** One short line under the figure; use it for friendly zero states ("No one on leave"). */
  note?: string
  /** A small colour square before the label, matching a segment of a bar drawn under the strip. */
  dot?: string
  /** Makes the tile a link to the list behind the number. */
  href?: string
  ariaLabel?: string
  /** This one figure is still loading (the strip's own `loading` covers all of them). */
  loading?: boolean
  /** This one figure failed to load: shows "—" and "Couldn't load". */
  error?: boolean
  onRetry?: () => void
}

const CHIP_STYLE: Record<StatChipTone, { background: string; color: string }> = {
  good: { background: 'var(--stat-good-bg)', color: 'var(--stat-good-fg)' },
  bad: { background: 'var(--stat-bad-bg)', color: 'var(--stat-bad-fg)' },
  neutral: { background: 'var(--stat-neutral-bg)', color: 'var(--stat-neutral-fg)' },
  highlight: { background: 'var(--stat-highlight-bg)', color: 'var(--stat-highlight-fg)' },
  warn: { background: 'var(--stat-warn-bg)', color: 'var(--stat-warn-fg)' },
}

const MAX_ITEMS = 6

/**
 * A "+12%" / "−3%" chip for a change figure. No chip when there is no change or
 * no comparison. `goodWhenUp` says whether a rise is good news (revenue) or bad (costs).
 */
export const changeChip = (change: number | null | undefined, goodWhenUp = true): StatItem['chip'] => {
  if (change === null || change === undefined || change === 0) return undefined
  return { text: `${change > 0 ? '+' : '−'}${Math.abs(change)}%`, tone: change > 0 === goodWhenUp ? 'good' : 'bad' }
}

export const formatStatValue = (value: number | string, format: StatFormat = 'number') =>
  typeof value === 'string' ? value : formatFinal(value, format)

const Bar = ({ className }: { className: string }) => (
  <span className={`block rounded-[6px] bg-[var(--stat-divider)] motion-safe:animate-pulse ${className}`} />
)

const Tile = ({ item, loading }: { item: StatItem; loading: boolean }) => {
  const isLoading = loading || item.loading
  const shown = item.error ? '—' : formatStatValue(item.value, item.format)

  if (isLoading) {
    return (
      <div className="stat-tile" aria-busy="true">
        <Bar className="h-3 w-20" />
        <Bar className="h-8 w-16" />
        <Bar className="h-3 w-[120px] max-w-full" />
        <span className="sr-only">Loading {item.label}</span>
      </div>
    )
  }

  const chip = !item.error && item.chip?.text ? item.chip : undefined
  const label = item.ariaLabel ?? `${item.label}: ${shown}${chip ? `, ${chip.text}` : ''}`

  const body = (
    <>
      <span className="stat-label">
        {item.dot && (
          <span
            aria-hidden="true"
            className="mr-1.5 inline-block h-2 w-2 rounded-[2px] align-baseline"
            style={{ backgroundColor: item.dot }}
          />
        )}
        {item.label}
      </span>
      <span className="flex items-center gap-2.5">
        <span className="stat-value">
          {typeof item.value === 'number' && !item.error ? <CountUp value={item.value} format={item.format} /> : shown}
        </span>
        {chip && (
          <span className="stat-chip" style={CHIP_STYLE[chip.tone]}>
            {chip.text}
          </span>
        )}
      </span>
      {item.error ? (
        <span className="stat-note" style={{ color: 'var(--stat-error)' }}>
          Couldn&rsquo;t load
          {item.onRetry && (
            <>
              {' · '}
              <button type="button" onClick={item.onRetry} className="font-semibold underline">
                Retry
              </button>
            </>
          )}
        </span>
      ) : (
        item.note && <span className="stat-note">{item.note}</span>
      )}
    </>
  )

  return item.href && !item.error ? (
    <Link to={item.href} className="stat-tile anim-fade" aria-label={label}>
      {body}
    </Link>
  ) : (
    <div className="stat-tile anim-fade" role="group" aria-label={label}>
      {body}
    </div>
  )
}

/**
 * The app's one summary-number row: 2–6 figures in a flat strip under the page
 * header. No cards, icons or sparklines; a chip carries a change or a flag.
 */
const StatStrip = ({
  items,
  columns,
  loading = false,
  className = '',
}: {
  items: StatItem[]
  columns?: number
  loading?: boolean
  className?: string
}) => {
  const shown = items.slice(0, MAX_ITEMS)
  if (shown.length === 0) return null
  const cols = Math.min(Math.max(columns ?? shown.length, 1), MAX_ITEMS)
  return (
    <section aria-label="Summary" className={`stat-strip ${className}`} aria-busy={loading || undefined}>
      <div
        className="stat-strip-grid"
        style={{ '--cols': cols, '--cols-md': Math.min(cols, 3) } as React.CSSProperties}
      >
        {shown.map((item) => (
          <Tile key={item.label} item={item} loading={loading} />
        ))}
      </div>
    </section>
  )
}

/** Placeholder strip for a page whose figures have not started loading (no items to label yet). */
export const StatStripSkeleton = ({ count = 4, className = '' }: { count?: number; className?: string }) => (
  <StatStrip
    loading
    className={className}
    items={Array.from({ length: Math.min(Math.max(count, 2), MAX_ITEMS) }, (_, index) => ({
      label: `Figure ${index + 1}`,
      value: 0,
    }))}
  />
)

export default StatStrip
