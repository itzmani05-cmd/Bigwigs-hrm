import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { AttendanceTrendWeek } from '../../lib/teamApi'
import { Card, CardHeader } from '../ui/Card'

const axisTick = { fontSize: 11, fill: 'var(--color-on-surface-variant)' }

const AttendanceTrendCard = ({ trend }: { trend: AttendanceTrendWeek[] }) => {
  const latest = trend.at(-1)

  return (
    <Card>
      <CardHeader
        title="Team Attendance Trend"
        subtitle="Days attended vs expected working days, last 6 weeks."
        action={
          <div className="text-right">
            <p className="text-xl font-bold leading-tight text-on-surface">{latest?.rate != null ? `${latest.rate}%` : '—'}</p>
            <p className="text-xs text-on-surface-variant">this week</p>
          </div>
        }
      />
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={trend} barGap={2} barCategoryGap="28%">
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-base)" vertical={false} />
            <XAxis dataKey="label" tick={axisTick} axisLine={false} tickLine={false} />
            <YAxis tick={axisTick} axisLine={false} tickLine={false} width={32} allowDecimals={false} />
            <Tooltip
              cursor={{ fill: 'var(--color-surface-container-high)', opacity: 0.5 }}
              contentStyle={{ borderRadius: 8, borderColor: 'var(--color-border-base)', fontSize: 12 }}
            />
            <Legend wrapperStyle={{ fontSize: 12 }} iconType="circle" iconSize={8} />
            <Bar dataKey="expectedDays" name="Expected" fill="var(--color-outline)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="attendedDays" name="Attended" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}

export default AttendanceTrendCard
