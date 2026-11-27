import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { formatInr, type PayrollChartPoint } from '@/features/payroll/api/payroll'

const chartFormatter = (value: number) => `₹${(value / 100000).toFixed(1)}L`

const PayrollSummaryChart = ({ data }: { data: PayrollChartPoint[] }) => (
  <ResponsiveContainer width="100%" height="100%">
    <BarChart data={data} barSize={28}>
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
        width={48}
      />
      <Tooltip
        formatter={(value) => formatInr(Number(value))}
        contentStyle={{ borderRadius: 8, borderColor: 'var(--color-border-base)', fontSize: 12 }}
      />
      <Legend wrapperStyle={{ fontSize: 12 }} />
      <Bar dataKey="netSalary" stackId="a" fill="var(--color-primary)" name="Net Salary" />
      <Bar dataKey="deductions" stackId="a" fill="var(--color-tertiary)" name="Deductions" />
      <Bar
        dataKey="employerContribution"
        stackId="a"
        fill="var(--color-secondary)"
        name="Employer Contribution"
        radius={[4, 4, 0, 0]}
      />
    </BarChart>
  </ResponsiveContainer>
)

export default PayrollSummaryChart
