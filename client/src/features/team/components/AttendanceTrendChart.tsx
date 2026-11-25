import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { AttendanceTrendWeek } from '@/features/team/api/team'

const axisTick = { fontSize: 11, fill: 'var(--color-on-surface-variant)' }

/** The bars only; AttendanceTrendCard decides whether there is anything to draw. */
const AttendanceTrendChart = ({ trend }: { trend: AttendanceTrendWeek[] }) => (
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
)

export default AttendanceTrendChart
