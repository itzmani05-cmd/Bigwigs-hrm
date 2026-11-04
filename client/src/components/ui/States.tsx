import { AlertCircle, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

export const ErrorState = ({ message }: { message: string }) => (
  <div className="flex items-center gap-2 rounded-control border border-danger/20 bg-danger/5 px-4 py-3 text-sm text-danger-text">
    <AlertCircle size={16} />
    {message}
  </div>
)

/** Classes for the button or link passed as an empty state's `action`. */
export const emptyActionClass =
  'inline-flex items-center gap-1.5 rounded-control bg-gradient-to-b from-primary-container to-primary px-3.5 py-2 text-sm font-semibold text-on-primary shadow-sm transition duration-150 hover:brightness-110'
export const emptyLinkClass =
  'inline-flex items-center gap-1.5 rounded-control border border-border-base bg-surface-container-lowest px-3.5 py-2 text-sm font-semibold text-primary shadow-sm transition duration-150 hover:bg-primary/5'

interface EmptyStateProps {
  /** What is missing, short: "No payroll runs yet." */
  message: string
  /** What the person can do about it: "Create one for this month to calculate salaries." */
  hint?: string
  /** The button or link that does it (see emptyActionClass). */
  action?: ReactNode
  /** Only where a picture adds meaning; none by default. */
  icon?: LucideIcon
}

/**
 * Plain centered message — no box of its own, so it sits cleanly inside a
 * card or table card instead of drawing a second border inside the first.
 * Say what is missing, and, where there is something to do, what to do next.
 */
export const EmptyState = ({ message, hint, action, icon: Icon }: EmptyStateProps) => (
  <div className="flex flex-col items-center justify-center gap-1 px-4 py-12 text-center">
    {Icon && (
      <span className="mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary" aria-hidden="true">
        <Icon size={20} />
      </span>
    )}
    <p className={hint || action ? 'text-sm font-semibold text-on-surface' : 'text-sm text-on-surface-variant'}>{message}</p>
    {hint && <p className="max-w-md text-sm text-on-surface-variant">{hint}</p>}
    {action && <div className="mt-3">{action}</div>}
  </div>
)

/**
 * Stands in for a chart with nothing to draw, at the chart's own height so
 * the card doesn't jump when data arrives. Better than a grid of empty axes.
 */
export const ChartEmpty = ({
  message,
  hint,
  heightClass = 'h-64',
}: {
  message: string
  hint?: string
  heightClass?: string
}) => (
  <div
    className={`flex ${heightClass} flex-col items-center justify-center gap-1 rounded-control border border-dashed border-border-base px-4 text-center`}
  >
    <p className="text-sm font-semibold text-on-surface">{message}</p>
    {hint && <p className="max-w-xs text-sm text-on-surface-variant">{hint}</p>}
  </div>
)
