import { Fragment, type ReactNode } from 'react'

interface SummaryItem {
  label: string
  value: ReactNode
  /** Needs attention: shown in red. */
  alert?: boolean
}

/**
 * A single quiet line under a page title ("3 awaiting review · 12 not
 * submitted") for the figures that matter, instead of a row of stat cards.
 * Zero-value items are skipped unless they are the only thing to say, so
 * the line only appears when there is something worth reading.
 */
const PageSummary = ({ items, className = '' }: { items: SummaryItem[]; className?: string }) => {
  const shown = items.filter(
    (item) => item.value !== 0 && item.value !== '0' && item.value !== undefined && item.value !== null,
  )
  if (shown.length === 0) return null
  return (
    <p className={`text-sm text-on-surface-variant ${className}`}>
      {shown.map((item, index) => (
        <Fragment key={item.label}>
          {index > 0 && (
            <span className="mx-1.5" aria-hidden="true">
              &middot;
            </span>
          )}
          <span className={item.alert ? 'font-semibold text-danger-text' : undefined}>
            <span className={item.alert ? undefined : 'font-semibold text-on-surface'}>{item.value}</span> {item.label}
          </span>
        </Fragment>
      ))}
    </p>
  )
}

export default PageSummary
