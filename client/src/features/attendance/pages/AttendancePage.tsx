import { lazy, Suspense } from 'react'
import AttendanceHistoryCard from '@/features/attendance/components/AttendanceHistoryCard'
import AttendanceStatsRow from '@/features/attendance/components/AttendanceStatsRow'
import MonthCalendarCard, { ATTENDANCE_REPORT_ID } from '@/features/attendance/components/MonthCalendarCard'
import TodayAttendanceCard from '@/features/attendance/components/TodayAttendanceCard'
import TodaySessionsCard from '@/features/attendance/components/TodaySessionsCard'
import { useAuth } from '@/shared/context/AuthContext'
import { Link } from 'react-router-dom'
import { format } from 'date-fns'
import { CalendarDays } from 'lucide-react'
import PageHeader from '@/shared/components/ui/PageHeader'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'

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
    <div className="profile-soft flex flex-col gap-6">
      <PageHeader
        display
        eyebrow={format(new Date(), 'EEEE, d MMM yyyy')}
        title="Attendance"
        subtitle="Check in and out, log work sessions and see your month."
        actions={
          <Link
            to="/attendance/shifts"
            className="flex h-10 items-center gap-2 rounded-full border border-border-base bg-header px-4 text-sm font-semibold text-on-surface transition-colors hover:bg-page"
          >
            <CalendarDays size={16} strokeWidth={1.8} />
            Shift planner
          </Link>
        }
      />

      <AttendanceStatsRow />

      {/* Today on the left, the day's work sessions on the right; both stretch to the same height. */}
      <div className="grid grid-cols-1 items-stretch gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="flex min-w-0 [&>*]:min-w-0 [&>*]:flex-1">
          <TodayAttendanceCard />
        </div>
        <div className="flex min-w-0 [&>*]:min-w-0 [&>*]:flex-1">
          <TodaySessionsCard />
        </div>
      </div>

      <MonthCalendarCard />

      <AttendanceHistoryCard />

      {showReport && (
        <section
          id={ATTENDANCE_REPORT_ID}
          className="rounded-[20px] border border-border-soft bg-surface-container-lowest"
        >
          <div className="border-b border-border-soft px-5 py-4 sm:px-6">
            <h2 className="text-lg font-semibold text-on-surface">Attendance report</h2>
            <p className="text-[13px] text-ink-muted">Daily, weekly and monthly totals.</p>
          </div>
          <div className="p-5 sm:p-6">
            <Suspense fallback={<TableSkeleton />}>
              <AttendanceReportsPage />
            </Suspense>
          </div>
        </section>
      )}
    </div>
  )
}

export default AttendancePage
