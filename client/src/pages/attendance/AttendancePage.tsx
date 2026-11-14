import { lazy, Suspense } from 'react'
import AttendanceCalendar from '../../components/attendance/AttendanceCalendar'
import AttendanceHistoryCard from '../../components/attendance/AttendanceHistoryCard'
import AttendanceStatsRow from '../../components/attendance/AttendanceStatsRow'
import TodayAttendanceCard from '../../components/attendance/TodayAttendanceCard'
import TodaySessionsCard from '../../components/attendance/TodaySessionsCard'
import { useAuth } from '../../context/AuthContext'
import { Card } from '../../components/ui/Card'
import { Link } from 'react-router-dom'
import { buttonClass } from '../../components/ui/Button'
import PageHeader from '../../components/ui/PageHeader'
import { TableSkeleton } from '../../components/ui/Skeleton'

const AttendanceReportsPage = lazy(() => import('./AttendanceReportsPage'))

const AttendancePage = () => {
  const { profile } = useAuth()
  // The report is for HR, Project Managers, Team Leaders and Employees; Admin and Super Admin have their own org-wide views.
  const showReport = !(profile?.roles ?? []).some((role) => role === 'Admin' || role === 'Super Admin')

  if (!profile?.employeeId) {
    return (
      <div className="rounded-surface border border-border-base bg-surface-container-lowest p-5 shadow-sm text-sm text-on-surface-variant">
        There is no employee record linked to this account yet, so attendance isn&apos;t available.
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Attendance"
        subtitle="Check in and out, log work sessions and review your history and report."
        actions={
          <Link to="/attendance/shifts" className={buttonClass('secondary', 'sm')}>
            Shift planner
          </Link>
        }
      />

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

      {showReport && (
        <Card className="p-0">
          <div className="border-b border-border-base px-5 py-4">
            <h2 className="text-base font-bold text-on-surface">Attendance Report</h2>
            <p className="text-sm text-on-surface-variant">Daily, weekly and monthly totals, with your calendar alongside.</p>
          </div>
          <div className="grid grid-cols-1 items-start gap-5 p-5 lg:grid-cols-[19rem_minmax(0,1fr)]">
            <AttendanceCalendar />
            <Suspense fallback={<TableSkeleton />}>
              <AttendanceReportsPage />
            </Suspense>
          </div>
        </Card>
      )}
    </div>
  )
}

export default AttendancePage