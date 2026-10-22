import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

export interface DonutSlice {
  name: string
  value: number
  color: string
}

/** The ring only; DepartmentHeadcountCard owns the legend so it stays readable without colour. */
const DepartmentDonut = ({ slices, total }: { slices: DonutSlice[]; total: number }) => (
  <div className="relative h-44 w-44 shrink-0">
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={slices} dataKey="value" nameKey="name" innerRadius="64%" outerRadius="100%" paddingAngle={2} stroke="none">
          {slices.map((slice) => (
            <Cell key={slice.name} fill={slice.color} />
          ))}
        </Pie>
        <Tooltip contentStyle={{ borderRadius: 8, borderColor: 'var(--color-border-base)', fontSize: 12 }} />
      </PieChart>
    </ResponsiveContainer>
    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
      <span className="text-2xl font-bold leading-none text-on-surface">{total}</span>
      <span className="mt-1 text-xs text-on-surface-variant">active</span>
    </div>
  </div>
)

export default DepartmentDonut
