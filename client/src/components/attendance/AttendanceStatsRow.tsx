import { useQuery } from '@tanstack/react-query'
import { BarChart3, CalendarCheck2, CalendarX2, Clock } from 'lucide-react'
import { formatMinutes } from '../../lib/duration'
import { fetchAttendanceForMonth } from '../../lib/attendanceQueries'
import { useAuth } from '../../context/AuthContext'
import StatTile from '../ui/StatTile'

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

  return (
    <div className="grid grid-cols-2 gap-gutter sm:grid-cols-4">
      <StatTile icon={CalendarCheck2} tone="success" label="Present Days" value={presentDays} sublabel="this month" />
      <StatTile icon={CalendarX2} tone="danger" label="Absent Days" value={absentDays} sublabel="this month" />
      <StatTile icon={Clock} tone="warning" label="Late Arrivals" value={lateArrivals} sublabel="this month" />
      <StatTile
        icon={BarChart3}
        tone="secondary"
        label="Total Worked"
        value={formatMinutes(totalWorkedMinutes)}
        sublabel="this month"
      />
    </div>
  )
}

export default AttendanceStatsRow
