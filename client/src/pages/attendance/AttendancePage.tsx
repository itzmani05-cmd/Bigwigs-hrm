import AttendanceHistoryCard from '../../components/attendance/AttendanceHistoryCard'
import AttendanceStatsRow from '../../components/attendance/AttendanceStatsRow'
import TodayAttendanceCard from '../../components/attendance/TodayAttendanceCard'
import TodaySessionsCard from '../../components/attendance/TodaySessionsCard'
import { useAuth } from '../../context/AuthContext'

const AttendancePage = () => {
  const { profile } = useAuth()

  if (!profile?.employeeId) {
    return (
      <div className="rounded-xl border border-border-base bg-surface-container-lowest p-6 text-sm text-on-surface-variant">
        There is no employee record linked to this account yet, so attendance isn&apos;t available.
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <span className="material-symbols-outlined text-[24px]">calendar_month</span>
          </span>
          <div>
            <h2 className="text-page-title text-on-surface">Attendance</h2>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <div className="flex flex-col gap-gutter lg:col-span-5">
          <TodayAttendanceCard />
          <TodaySessionsCard />
        </div>
        <div className="flex flex-col gap-gutter lg:col-span-7">
          <AttendanceStatsRow />
          <AttendanceHistoryCard />
        </div>
      </div>
    </div>
  )
}

export default AttendancePage
