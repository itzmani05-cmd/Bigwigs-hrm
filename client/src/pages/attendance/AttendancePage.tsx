import { lazy, Suspense } from 'react'
import { useSearchParams } from 'react-router-dom'
import AttendanceHistoryCard from '../../components/attendance/AttendanceHistoryCard'
import AttendanceStatsRow from '../../components/attendance/AttendanceStatsRow'
import TodayAttendanceCard from '../../components/attendance/TodayAttendanceCard'
import TodaySessionsCard from '../../components/attendance/TodaySessionsCard'
import { useAuth } from '../../context/AuthContext'
import PageHeader from '../../components/ui/PageHeader'
import Tabs from '../../components/ui/Tabs'
import { TableSkeleton } from '../../components/ui/Skeleton'

const AttendanceReportsPage = lazy(() => import('./AttendanceReportsPage'))

const TABS = [
  { id: 'today', label: 'Attendance' },
  { id: 'reports', label: 'My Attendance Report' },
] as const
type TabId = (typeof TABS)[number]['id']

const AttendancePage = () => {
  const { profile } = useAuth()
  const [params, setParams] = useSearchParams()
  const tab: TabId = params.get('tab') === 'reports' ? 'reports' : 'today'

  if (!profile?.employeeId) {
    return (
      <div className="rounded-surface border border-border-base bg-surface-container-lowest p-5 shadow-sm text-sm text-on-surface-variant">
        There is no employee record linked to this account yet, so attendance isn&apos;t available.
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Attendance" subtitle="Check in and out, log work sessions and review your history and reports." />

      <Tabs
        tabs={[...TABS]}
        value={tab}
        onChange={(next) => setParams(next === 'reports' ? { tab: 'reports' } : {}, { replace: true })}
      />

      {tab === 'reports' ? (
        <Suspense fallback={<TableSkeleton />}>
          <AttendanceReportsPage />
        </Suspense>
      ) : (
        <>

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
        </>
      )}
    </div>
  )
}

export default AttendancePage