import { useQuery } from '@tanstack/react-query'
import { CalendarCheck2, CalendarX2, Clock, Timer } from 'lucide-react'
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
      <StatTile label="Present Days" value={presentDays} sublabel="this month" icon={CalendarCheck2} tone="success" />
      <StatTile label="Absent Days" value={absentDays} sublabel="this month" alert={absentDays > 0} icon={CalendarX2} tone="neutral" />
      <StatTile label="Late Arrivals" value={lateArrivals} sublabel="this month" icon={Clock} tone="warning" />
      <StatTile
        label="Total Worked"
        value={formatMinutes(totalWorkedMinutes)}
        sublabel="this month"
        icon={Timer}
        tone="primary"
      />
    </div>
  )
}

export default AttendanceStatsRow
