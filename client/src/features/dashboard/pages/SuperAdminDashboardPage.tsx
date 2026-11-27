import type { CSSProperties } from 'react'
import AnimatedAttendanceStats from '@/features/dashboard/components/AnimatedAttendanceStats'
import DashboardGreeting from '@/features/dashboard/components/DashboardGreeting'
import PendingApprovalsCard from '@/features/dashboard/components/PendingApprovalsCard'
import RecentActivityCard from '@/features/dashboard/components/RecentActivityCard'
import UpcomingHolidaysCard from '@/features/dashboard/components/UpcomingHolidaysCard'
import {
  AdminStatTiles,
  NewJoinersCard,
  TodayAttendanceSummaryCard,
} from '@/features/dashboard/components/WorkforceCards'
import { useAuth } from '@/shared/context/AuthContext'
import { useRoleView } from '@/shared/utils/roleView'
import { lazyPage } from '@/shared/utils/lazyPage'
import EmployeeDashboard from './EmployeeDashboard'

// Role dashboards load on demand so admins and employees don't download their charts.
const ProjectManagerDashboard = lazyPage(() => import('./ProjectManagerDashboard'))
const TeamLeaderDashboard = lazyPage(() => import('./TeamLeaderDashboard'))
const OrganisationDashboard = lazyPage(() => import('./OrganisationDashboard'))
const AdminDashboard = lazyPage(() => import('./AdminDashboard'))
const HrDashboard = lazyPage(() => import('./HrDashboard'))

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
      <EmployeeDashboard />
    ) : (
      <div className="space-y-6">
        <DashboardGreeting />
        <UpcomingHolidaysCard />
      </div>
    )
  }

  // One designed dashboard per admin role; any other org-wide role keeps the general view below.
  if (hasPermission('roles:create')) return <OrganisationDashboard />
  if (profile?.roles?.includes('Admin')) return <AdminDashboard />
  if (profile?.roles?.includes('HR') && hasPermission('attendance:read-all') && hasPermission('employees:read'))
    return <HrDashboard />

  const canAudit = hasPermission('audit-logs:read')

  return (
    <div className="stagger space-y-6">
      <DashboardGreeting />

      <AdminStatTiles />

      <div style={{ '--i': 2 } as CSSProperties}>
        <AnimatedAttendanceStats />
      </div>

      {/*
        Two independent columns so a tall card never leaves a gap beside a short
        one; the last card in each column stretches to square off the bottom.
        HR has no audit-log access, so New Joiners takes Recent Activity's place.
      */}
      <div style={{ '--i': 3 } as CSSProperties} className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <div className="flex min-w-0 flex-col gap-gutter lg:col-span-7">
          <TodayAttendanceSummaryCard />
          <div className="flex-1 [&>*]:h-full">{canAudit ? <RecentActivityCard /> : <NewJoinersCard />}</div>
        </div>
        <div className="order-first flex min-w-0 flex-col gap-gutter lg:order-none lg:col-span-5">
          <div className="flex-1 [&>*]:h-full">
            <PendingApprovalsCard />
          </div>
        </div>
      </div>
    </div>
  )
}

export default SuperAdminDashboardPage
