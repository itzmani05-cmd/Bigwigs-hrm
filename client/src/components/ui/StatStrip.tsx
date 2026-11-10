import type { ReactNode } from 'react'

const TONES = {
  neutral: 'text-on-surface',
  success: 'text-success-text',
  warning: 'text-warning-text',
  danger: 'text-danger-text',
  info: 'text-info-text',
} as const

export interface StatStripItem {
  label: string
  value: ReactNode
  /** Colors the figure; leave off for plain ink. */
  tone?: keyof typeof TONES
}

/**
 * A single bordered bar of figures separated by hairlines: for a handful of totals above a table, where
 * a row of separate cards would take more room than the numbers deserve. Use StatTile for dashboards.
 */
const StatStrip = ({ items, label = 'Summary' }: { items: StatStripItem[]; label?: string }) => (
  <dl
    aria-label={label}
    className="grid grid-cols-2 gap-px overflow-hidden rounded-surface border border-border-base bg-border-base sm:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))]"
  >
    {items.map((item) => (
      <div key={item.label} className="bg-surface-container-lowest px-4 py-2.5 max-sm:last:odd:col-span-2">
        <dt className="text-label-caps uppercase text-on-surface-variant">{item.label}</dt>
        <dd className={`mt-0.5 text-xl font-bold tabular-nums ${TONES[item.tone ?? 'neutral']}`}>{item.value}</dd>
      </div>
    ))}
  </dl>
)

export default StatStrip
