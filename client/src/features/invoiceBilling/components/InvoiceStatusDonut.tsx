import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts'

export interface InvoiceStatusEntry {
  label: string
  count: number
  pct: number
  colorVar: string
  badgeClass: string
}

interface InvoiceStatusDonutProps {
  data: InvoiceStatusEntry[]
  total: number
  heightClass?: string
  innerRadius?: number
  outerRadius?: number
}

const InvoiceStatusDonut = ({
  data,
  total,
  heightClass = 'h-44',
  innerRadius = 55,
  outerRadius = 78,
}: InvoiceStatusDonutProps) => (
  <>
    <h2 className="text-section-heading text-on-surface">Invoice Status</h2>
    <div className={`relative mt-2 ${heightClass}`}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="count"
            nameKey="label"
            innerRadius={innerRadius}
            outerRadius={outerRadius}
            paddingAngle={2}
            stroke="none"
          >
            {data.map((entry) => (
              <Cell key={entry.label} fill={entry.colorVar} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-on-surface">{total}</span>
        <span className="text-xs text-on-surface-variant">Invoices</span>
      </div>
    </div>
    <div className="mt-2 space-y-2">
      {data.map((entry) => (
        <div key={entry.label} className="flex items-center justify-between text-sm">
          <span className="flex items-center gap-2 text-on-surface-variant">
            <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${entry.badgeClass}`} />
            {entry.label}
          </span>
          <span className="font-semibold text-on-surface">
            {entry.count} <span className="font-normal text-on-surface-variant">({entry.pct}%)</span>
          </span>
        </div>
      ))}
    </div>
  </>
)

export default InvoiceStatusDonut
