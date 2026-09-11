import { useQuery } from '@tanstack/react-query'
import { formatMinutes } from '../../lib/duration'
import { fetchAttendanceForMonth } from '../../lib/attendanceQueries'
import { useAuth } from '../../context/AuthContext'
import { Card } from '../ui/Card'

interface Stat {
  icon: string
  iconClass: string
  label: string
  value: string
}

const StatSegment = ({ icon, iconClass, label, value }: Stat) => (
  <div className="group  flex min-h-[120px] flex-col justify-center items-center gap-2 bg-surface-container-lowest py-2 transition-colors hover:bg-bg-subtle">
    <span
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${iconClass}`}
    >
      <span className="material-symbols-outlined text-[20px]">{icon}</span>
    </span>
    <div className="w-full text-center min-w-0">
      <p className="text-caption text-on-surface-variant">{label}</p>
      <p className="text-base font-bold leading-tight text-on-surface">{value}</p>
      <p className="text-caption text-outline">this month</p>
    </div>
  </div>
)

const AttendanceStatsRow = () => {
  const { profile } = useAuth()
  const employeeId = profile?.employeeId

  const { data } = useQuery({
    queryKey: ['attendance', 'stats', 'this-month', employeeId],
    queryFn: () => fetchAttendanceForMonth(employeeId!, new Date()),
    enabled: Boolean(employeeId),
  })

  const records = data ?? []
  const presentDays = records.filter((record) => Boolean(record.checkInAt)).length
  const absentDays = records.filter((record) => record.status === 'ABSENT').length
  const lateArrivals = records.filter((record) => record.status === 'LATE').length
  const totalWorkedMinutes = records.reduce((sum, record) => sum + record.totalWorkMinutes, 0)

  const stats: Stat[] = [
    { icon: 'event_available', iconClass: 'bg-success/10 text-success', label: 'Present Days', value: `${presentDays}` },
    { icon: 'event_busy', iconClass: 'bg-danger/10 text-danger', label: 'Absent Days', value: `${absentDays}` },
    { icon: 'schedule', iconClass: 'bg-warning/10 text-warning', label: 'Late Arrivals', value: `${lateArrivals}` },
    {
      icon: 'bar_chart',
      iconClass: 'bg-secondary/10 text-secondary',
      label: 'Total Worked',
      value: formatMinutes(totalWorkedMinutes),
    },
  ]

  return (
    <Card className="overflow-hidden !p-0">
      <div className="grid grid-cols-2 gap-px bg-border-base sm:grid-cols-4">
        {stats.map((stat) => (
          <StatSegment key={stat.label} {...stat} />
        ))}
      </div>
    </Card>
  )
}

export default AttendanceStatsRow
