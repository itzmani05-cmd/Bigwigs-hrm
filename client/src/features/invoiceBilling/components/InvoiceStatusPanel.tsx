import { lazy } from 'react'
import LazyChart from '@/shared/components/ui/LazyChart'
import { ChartEmpty } from '@/shared/components/ui/States'
import type { InvoiceStatusEntry } from './InvoiceStatusDonut'

const InvoiceStatusDonut = lazy(() => import('./InvoiceStatusDonut'))

interface InvoiceStatusPanelProps {
  data: InvoiceStatusEntry[]
  total: number
  heightClass?: string
  innerRadius?: number
  outerRadius?: number
}

/** The invoice-status donut, or "No invoices yet" when there are none to count. */
const InvoiceStatusPanel = ({
  data,
  total,
  heightClass = 'h-44',
  innerRadius,
  outerRadius,
}: InvoiceStatusPanelProps) =>
  total > 0 ? (
    <LazyChart heightClass={heightClass}>
      <InvoiceStatusDonut
        data={data}
        total={total}
        heightClass={heightClass}
        innerRadius={innerRadius}
        outerRadius={outerRadius}
      />
    </LazyChart>
  ) : (
    <>
      <h2 className="text-section-heading text-on-surface">Invoice Status</h2>
      <div className="mt-3">
        <ChartEmpty
          message="No invoices yet"
          hint="You'll see how many are paid, overdue or still draft."
          heightClass={heightClass === 'h-44' ? 'h-52' : heightClass}
        />
      </div>
    </>
  )

export default InvoiceStatusPanel
