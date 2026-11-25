import { lazy } from 'react'
import { hasRevenue } from '@/shared/utils/chartData'
import LazyChart from '@/shared/components/ui/LazyChart'
import { ChartEmpty } from '@/shared/components/ui/States'

const RevenueBarChart = lazy(() => import('./RevenueBarChart'))

interface RevenuePoint {
  label: string
  invoiced: number
  paid: number
}

interface RevenueTrendProps {
  title: string
  data: RevenuePoint[]
  heightClass?: string
  barSize?: number
}

/**
 * The invoiced-vs-received chart, or a plain "No revenue yet" when there is
 * nothing to draw. Deciding here means an empty chart never loads recharts.
 */
const RevenueTrend = ({ title, data, heightClass = 'h-72', barSize }: RevenueTrendProps) =>
  hasRevenue(data) ? (
    <LazyChart heightClass={heightClass}>
      <RevenueBarChart title={title} data={data} heightClass={heightClass} barSize={barSize} />
    </LazyChart>
  ) : (
    <>
      <h2 className="text-section-heading text-on-surface">{title}</h2>
      <div className="mt-4">
        <ChartEmpty
          message="No revenue yet"
          hint="Invoiced and received amounts show here once you send your first invoice."
          heightClass={heightClass}
        />
      </div>
    </>
  )

export default RevenueTrend
