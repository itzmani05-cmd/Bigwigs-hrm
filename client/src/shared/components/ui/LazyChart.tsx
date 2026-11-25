import { Suspense, type ReactNode } from 'react'
import { ChartSkeleton } from './Skeleton'

/**
 * Wraps a lazily imported chart so the page renders first and the charting
 * library (the largest dependency) downloads only when a chart is shown.
 */
const LazyChart = ({ children, heightClass = 'h-64' }: { children: ReactNode; heightClass?: string }) => (
  <Suspense fallback={<ChartSkeleton className={heightClass} />}>{children}</Suspense>
)

export default LazyChart
