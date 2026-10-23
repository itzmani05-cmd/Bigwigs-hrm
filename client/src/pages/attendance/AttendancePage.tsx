import AttendanceHistoryCard from '../../components/attendance/AttendanceHistoryCard'
import AttendanceStatsRow from '../../components/attendance/AttendanceStatsRow'
import TodayAttendanceCard from '../../components/attendance/TodayAttendanceCard'
import TodaySessionsCard from '../../components/attendance/TodaySessionsCard'
import { useAuth } from '../../context/AuthContext'
import PageHeader from '../../components/ui/PageHeader'

const AttendancePage = () => {
  const { profile } = useAuth()

  if (!profile?.employeeId) {
    return (
      <div className="rounded-surface border border-border-base bg-surface-container-lowest p-5 shadow-sm text-sm text-on-surface-variant">
        There is no employee record linked to this account yet, so attendance isn&apos;t available.
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Attendance" subtitle="Check in and out, log work sessions and review your history." />

      <AttendanceStatsRow />

      {/* Row height follows the content; both cards stretch to match each other. */}
      <div className="grid grid-cols-1 items-stretch gap-gutter lg:grid-cols-[2fr_3fr]">
        <div className="flex h-full w-full min-w-0 [&>*]:min-w-0 [&>*]:flex-1">
          <TodayAttendanceCard />
        </div>

        <div className="flex h-full w-full min-w-0 [&>*]:min-w-0 [&>*]:flex-1">
          <TodaySessionsCard />
        </div>
      </div>

      <AttendanceHistoryCard />
    </div>
  )
}

export default AttendancePage