import DashboardGreeting from '../../components/dashboard/DashboardGreeting'
import DepartmentsStatCard from '../../components/dashboard/DepartmentsStatCard'
import PendingApprovalsCard from '../../components/dashboard/PendingApprovalsCard'
import PendingApprovalsStatCard from '../../components/dashboard/PendingApprovalsStatCard'
import RecentActivityCard from '../../components/dashboard/RecentActivityCard'
import UpcomingHolidaysCard from '../../components/dashboard/UpcomingHolidaysCard'
import WorkforceStatCards from '../../components/dashboard/WorkforceStatCards'
import {
  DepartmentHeadcountCard,
  NewJoinersCard,
  TodayAttendanceSummaryCard,
} from '../../components/dashboard/WorkforceCards'
import { useAuth } from '../../context/AuthContext'
import { useRoleView } from '../../lib/roleView'
import { lazyPage } from '../../lib/lazyPage'
import EmployeeDashboard from './EmployeeDashboard'

// Role dashboards load on demand so admins and employees don't download their charts.
const ProjectManagerDashboard = lazyPage(() => import('./ProjectManagerDashboard'))
const TeamLeaderDashboard = lazyPage(() => import('./TeamLeaderDashboard'))

const SuperAdminDashboardPage = () => {
  const { hasPermission, profile } = useAuth()
  const roleView = useRoleView()

  if (roleView === 'project-manager') return <ProjectManagerDashboard />
  if (roleView === 'team-leader') return <TeamLeaderDashboard />

  const hasOrgWideAccess =
    hasPermission('employees:read') ||
    hasPermission('departments:read') ||
    hasPermission('leave-requests:approve') ||
    hasPermission('audit-logs:read')

  // Employees (and anyone else without org-wide access) get the self-service dashboard.
  if (!hasOrgWideAccess) {
    return profile?.employeeId ? (
      <EmployeeDashboard employeeId={profile.employeeId} />
    ) : (
      <div className="space-y-6">
        <DashboardGreeting />
        <UpcomingHolidaysCard />
      </div>
    )
  }

  const canAudit = hasPermission('audit-logs:read')

  return (
    <div className="space-y-6">
      <DashboardGreeting />

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <WorkforceStatCards />
        <DepartmentsStatCard />
        <PendingApprovalsStatCard />
      </div>

      {/*
        Two independent columns so a tall card never leaves a gap beside a short
        one; the last card in each column stretches to square off the bottom.
        HR has no audit-log access, so New Joiners takes Recent Activity's place.
      */}
      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <div className="flex min-w-0 flex-col gap-gutter lg:col-span-7">
          <TodayAttendanceSummaryCard />
          <div className="flex-1 [&>*]:h-full">{canAudit ? <RecentActivityCard /> : <NewJoinersCard />}</div>
        </div>
        <div className="flex min-w-0 flex-col gap-gutter lg:col-span-5">
          <PendingApprovalsCard />
          <UpcomingHolidaysCard />
          <div className="flex-1 [&>*]:h-full">
            <DepartmentHeadcountCard />
          </div>
        </div>
      </div>
    </div>
  )
}

export default SuperAdminDashboardPage
