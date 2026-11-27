import type { ReactNode } from 'react'
import { Card } from '@/shared/components/ui/Card'
import { ChartEmpty } from '@/shared/components/ui/States'
import { ChartSkeleton } from '@/shared/components/ui/Skeleton'

/** Series colours, in the order charts should use them. */
export const SERIES = {
  primary: 'var(--chart-1)',
  secondary: 'var(--chart-2)',
  tertiary: 'var(--chart-5)',
  success: 'var(--chart-4)',
  warning: 'var(--chart-5)',
  danger: 'var(--chart-6)',
  info: 'var(--color-info)',
  muted: 'var(--chart-track)',
}

export const axisTick = { fontSize: 11, fill: 'var(--color-on-surface-variant)' }
export const gridStroke = 'var(--color-border-base)'
export const tooltipStyle = { borderRadius: 8, borderColor: 'var(--color-border-base)', fontSize: 12 }

/** Compact rupee amount for axes: ₹1.2L, ₹3.4Cr, ₹850. */
export const compactInr = (value: number) =>
  value >= 10_000_000
    ? `₹${(value / 10_000_000).toFixed(1)}Cr`
    : value >= 100_000
      ? `₹${(value / 100_000).toFixed(1)}L`
      : value >= 1000
        ? `₹${(value / 1000).toFixed(0)}k`
        : `₹${Math.round(value)}`

interface ChartCardProps {
  title: string
  /** One sentence that says what the chart shows right now, e.g. "LOP rose 18% vs last month". */
  insight?: ReactNode
  actions?: ReactNode
  loading?: boolean
  empty?: { message: string; hint?: string } | null
  heightClass?: string
  className?: string
  children: ReactNode
}

/** A titled card around one chart, with loading and empty states built in. */
const ChartCard = ({
  title,
  insight,
  actions,
  loading,
  empty,
  heightClass = 'h-72',
  className = '',
  children,
}: ChartCardProps) => (
  <Card className={className}>
    <div className="flex flex-wrap items-start justify-between gap-2">
      <div className="min-w-0">
        <h2 className="text-section-heading text-on-surface">{title}</h2>
        {insight && <p className="mt-0.5 text-xs text-on-surface-variant">{insight}</p>}
      </div>
      {actions}
    </div>
    <div className={`mt-4 ${heightClass}`}>
      {loading ? (
        <ChartSkeleton className={heightClass} />
      ) : empty ? (
        <ChartEmpty {...empty} heightClass={heightClass} />
      ) : (
        children
      )}
    </div>
  </Card>
)

export default ChartCard
