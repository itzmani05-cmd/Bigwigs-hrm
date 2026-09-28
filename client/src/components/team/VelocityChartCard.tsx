import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { mockVelocity } from '../../lib/teamMockData'
import { Card, CardHeader } from '../ui/Card'

const axisTick = { fontSize: 11, fill: 'var(--color-on-surface-variant)' }

/**
 * Planned vs completed tasks per week. Single y-axis (both are task counts);
 * "planned" is a neutral target and "completed" carries the brand color.
 */
const VelocityChartCard = () => {
  const latest = mockVelocity[mockVelocity.length - 1]
  const rate = Math.round((latest.completed / latest.planned) * 100)

  return (
    <Card>
      <CardHeader
        title="Team Velocity"
        subtitle="Tasks completed vs planned, last 6 weeks."
        action={
          <div className="text-right">
            <p className="text-xl font-bold leading-tight text-on-surface">{rate}%</p>
            <p className="text-xs text-on-surface-variant">this week</p>
          </div>
        }
      />
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={mockVelocity} barGap={2} barCategoryGap="28%">
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-base)" vertical={false} />
            <XAxis dataKey="week" tick={axisTick} axisLine={false} tickLine={false} />
            <YAxis tick={axisTick} axisLine={false} tickLine={false} width={32} allowDecimals={false} />
            <Tooltip
              cursor={{ fill: 'var(--color-surface-container-high)', opacity: 0.5 }}
              contentStyle={{ borderRadius: 8, borderColor: 'var(--color-border-base)', fontSize: 12 }}
            />
            <Legend wrapperStyle={{ fontSize: 12 }} iconType="circle" iconSize={8} />
            <Bar dataKey="planned" name="Planned" fill="var(--color-outline)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="completed" name="Completed" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}

export default VelocityChartCard
