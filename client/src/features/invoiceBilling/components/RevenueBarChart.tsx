import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { formatInr } from '@/features/invoiceBilling/api/billing'

const chartFormatter = (value: number) => `${(value / 100000).toFixed(1)}L`

interface RevenueBarChartProps {
  title: string
  data: { label: string; invoiced: number; paid: number }[]
  heightClass?: string
  barSize?: number
}

const RevenueBarChart = ({ title, data, heightClass = 'h-72', barSize = 14 }: RevenueBarChartProps) => (
  <>
    <div className="flex items-center justify-between">
      <h2 className="text-section-heading text-on-surface">{title}</h2>
      <div className="flex items-center gap-3 text-caption text-on-surface-variant">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-control bg-primary" />
          Invoiced
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-control bg-tertiary" />
          Paid
        </span>
      </div>
    </div>
    <div className={`mt-4 ${heightClass}`}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barGap={4} barSize={barSize}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-base)" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 11, fill: 'var(--color-on-surface-variant)' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={chartFormatter}
            tick={{ fontSize: 11, fill: 'var(--color-on-surface-variant)' }}
            axisLine={false}
            tickLine={false}
            width={40}
          />
          <Tooltip
            formatter={(value) => formatInr(Number(value))}
            contentStyle={{ borderRadius: 8, borderColor: 'var(--color-border-base)', fontSize: 12 }}
          />
          <Bar dataKey="invoiced" fill="var(--color-primary)" name="Invoiced" radius={[4, 4, 0, 0]} />
          <Bar dataKey="paid" fill="var(--color-tertiary)" name="Paid" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </>
)

export default RevenueBarChart
