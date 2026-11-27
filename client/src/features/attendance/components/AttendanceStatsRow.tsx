import { useQuery } from '@tanstack/react-query'
import { format } from 'date-fns'
import { formatHm } from '@/shared/utils/duration'
import { useApprovedLeaveDays } from '@/features/attendance/hooks/useApprovedLeaveDays'
import { fetchAttendanceForMonth } from '@/features/attendance/api/attendanceQueries'
import { averageWorkedMinutes, isAbsenceCoveredByLeave } from '@/features/attendance/utils/attendanceRules'
import { useAuth } from '@/shared/context/AuthContext'
import StatStrip from '@/shared/components/ui/StatStrip'

const shortDay = (iso: string) => format(new Date(iso), 'EEE, d MMM')

/** This month at a glance for the signed-in employee. */
const AttendanceStatsRow = () => {
  const { profile } = useAuth()
  const employeeId = profile?.employeeId

  const { data, isLoading } = useQuery({
    queryKey: ['attendance', 'stats', 'this-month', employeeId],
    queryFn: () => fetchAttendanceForMonth(employeeId!, new Date()),
    enabled: Boolean(employeeId),
  })

  const { leaveDays } = useApprovedLeaveDays(employeeId, new Date().getFullYear(), Boolean(employeeId))

  const records = (data ?? []).filter((record) => !isAbsenceCoveredByLeave(record, leaveDays))
  const present = records.filter((record) => Boolean(record.checkInAt))
  const absent = records.filter((record) => record.status === 'ABSENT')
  const late = records.filter((record) => record.status === 'LATE')
  const totalWorkedMinutes = records.reduce((sum, record) => sum + record.totalWorkMinutes, 0)
  const recorded = records.length
  const percent = recorded ? Math.round((present.length / recorded) * 100) : 0
  // Newest first, so "last" means the most recent one this month.
  const latest = <T extends { attendanceDate: string }>(rows: T[]) =>
    [...rows].sort((a, b) => b.attendanceDate.localeCompare(a.attendanceDate))[0]
  const lastAbsent = latest(absent)
  const lastLate = latest(late)
  const averageMinutes = averageWorkedMinutes(records)

  return (
    <StatStrip
      loading={isLoading}
      items={[
        {
          label: 'Present',
          value: present.length,
          chip: recorded ? { text: `${percent}%`, tone: 'good' } : undefined,
          note: recorded ? `of ${recorded} recorded days` : 'No check-ins this month',
        },
        {
          label: 'Absent',
          value: absent.length,
          chip: absent.length ? { text: 'Needs a look', tone: 'bad' } : undefined,
          note: lastAbsent ? `${shortDay(lastAbsent.attendanceDate)} · no check-in` : 'No absences this month',
        },
        {
          label: 'Late',
          value: late.length,
          note: lastLate
            ? `${shortDay(lastLate.attendanceDate)} · +${lastLate.lateMinutes} min`
            : 'Always on time this month',
        },
        {
          label: 'Worked',
          value: totalWorkedMinutes,
          format: 'duration',
          note: averageMinutes ? `avg ${formatHm(averageMinutes)} per day` : undefined,
        },
      ]}
    />
  )
}

export default AttendanceStatsRow
