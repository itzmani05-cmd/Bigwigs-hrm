import { Box, CalendarDays, Clock, FolderKanban, UserMinus, Wallet, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import DashboardGreeting from '@/features/dashboard/components/DashboardGreeting'
import { ActionLink, MeterRow, Panel, PanelLink, type Tone } from '@/features/dashboard/components/kit'
import RecentActivityCard from '@/features/dashboard/components/RecentActivityCard'
import { useActiveEmployees, useTodayAttendance } from '@/features/dashboard/components/WorkforceCards'
import RoleRequestsCard from '@/features/roles/components/RoleRequestsCard'
import StatStrip, { type StatItem } from '@/shared/components/ui/StatStrip'
import { useAuth } from '@/shared/context/AuthContext'
import {
  useAssetCounts,
  useAuditFlagSummary,
  useExits,
  useLatestPayrollRun,
  usePendingAssetRequests,
  useProjectStatuses,
  useRolesWithCounts,
} from '@/features/dashboard/api/dashboardData'
import { usePendingApprovals } from '@/features/leave/api/pendingApprovals'
import { useSignupRequests } from '@/features/roles/api/signupRequests'

const rupees = (value: number) =>
  value >= 100_000 ? `₹${(value / 100_000).toFixed(2)}L` : `₹${Math.round(value).toLocaleString('en-IN')}`

const DOT: Record<Tone, string> = {
  good: 'bg-success',
  warn: 'bg-warning',
  bad: 'bg-danger',
  info: 'bg-info',
  primary: 'bg-primary',
  neutral: 'bg-outline-variant',
}

const ModuleTile = ({
  to,
  icon: Icon,
  label,
  value,
  note,
  tone,
}: {
  to: string
  icon: LucideIcon
  label: string
  value: string
  note: string
  tone: Tone
}) => (
  <Link
    to={to}
    className="block rounded-control border border-border-soft p-4 transition hover:bg-surface-container-low"
  >
    <div className="flex items-center justify-between">
      <span className="flex items-center gap-2 text-sm font-semibold text-on-surface">
        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-primary">
          <Icon size={15} />
        </span>
        {label}
      </span>
      <span className={`h-2 w-2 rounded-full ${DOT[tone]}`} aria-hidden="true" />
    </div>
    <p className="mt-3 text-[26px] font-medium leading-none tracking-tight tabular-nums text-on-surface">{value}</p>
    <p className="mt-1.5 truncate text-xs text-on-surface-variant">{note}</p>
  </Link>
)

/** Super Admin: the whole organisation at a glance. */
const OrganisationDashboard = () => {
  const { hasPermission } = useAuth()
  const employees = useActiveEmployees(true)
  const attendance = useTodayAttendance(hasPermission('attendance:read-all'))
  const roles = useRolesWithCounts()
  const requests = useSignupRequests()
  const flags = useAuditFlagSummary()
  const leave = usePendingApprovals()
  const assetRequests = usePendingAssetRequests()
  const assetCounts = useAssetCounts()
  const projects = useProjectStatuses()
  const exits = useExits()
  const run = useLatestPayrollRun()

  const total = employees.data?.length ?? 0
  const present = (attendance.data?.items ?? []).filter((record) => record.checkInAt).length
  const roleList = roles.data ?? []
  const admins = roleList
    .filter((role) => role.name === 'Super Admin' || role.name === 'Admin')
    .reduce((sum, role) => sum + (role._count?.userRoles ?? 0), 0)
  const requestCount = requests.data?.length ?? 0
  const openFlags = flags.data?.openCount ?? 0
  const highFlags = flags.data?.highPriorityOpenCount ?? 0
  const departments = new Set((employees.data ?? []).map((employee) => employee.department?.id).filter(Boolean)).size
  const activeProjects = (projects.data ?? []).filter((project) => project.status === 'ACTIVE').length
  const onNotice = (exits.data ?? []).filter((exit) => exit.status === 'NOTICE_PERIOD').length
  const payroll = run.data
  const leaveCount = leave.data?.length ?? 0
  const assetReq = assetRequests.data?.pendingCount ?? 0
  const assetTotal = assetCounts.data?.ALL ?? 0
  const assigned = assetCounts.data?.ASSIGNED ?? 0

  const subtitleParts: string[] = []
  if (requestCount)
    subtitleParts.push(`${requestCount} role ${requestCount === 1 ? 'request' : 'requests'} waiting for you`)
  if (highFlags) subtitleParts.push(`${highFlags} high-priority audit ${highFlags === 1 ? 'flag' : 'flags'} open`)

  const items: StatItem[] = [
    {
      label: 'Employees',
      value: total,
      note: `${departments} ${departments === 1 ? 'department' : 'departments'}`,
      href: '/employees',
      loading: employees.isLoading,
    },
    {
      label: 'Present today',
      value: present,
      chip: total ? { text: `${Math.round((present / total) * 100)}%`, tone: 'neutral' } : undefined,
      note: total ? `${Math.max(0, total - present)} not checked in` : undefined,
      href: '/attendance/team',
      loading: attendance.isLoading,
    },
    {
      label: 'Admins',
      value: admins,
      note: `${roleList.length} roles defined`,
      href: '/company-setup?section=roles',
      loading: roles.isLoading,
    },
    {
      label: 'Role requests',
      value: requestCount,
      chip: requestCount ? { text: 'Review', tone: 'highlight' } : undefined,
      note: requestCount ? 'waiting for approval' : 'all caught up',
      href: '/signup-requests',
      loading: requests.isLoading,
    },
    {
      label: 'Audit flags',
      value: openFlags,
      chip: highFlags
        ? { text: `${highFlags} high`, tone: 'bad' }
        : openFlags
          ? { text: 'Review', tone: 'warn' }
          : undefined,
      note: openFlags ? 'open attendance flags' : 'nothing open',
      href: '/audit-flags',
      loading: flags.isLoading,
    },
  ]
  if (payroll) {
    items.push({
      label: 'Payroll',
      value: rupees(payroll.netSalary),
      note: `${payroll.status.toLowerCase()} · net pay`,
      href: `/payroll/runs/${payroll.id}`,
    })
  }

  const totalRoleUsers = roleList.reduce((sum, role) => sum + (role._count?.userRoles ?? 0), 0)

  return (
    <div className="space-y-6">
      <DashboardGreeting
        title="Organisation overview"
        stamp="Owner view"
        subtitle={subtitleParts.length ? `${subtitleParts.join(' · ')}.` : 'Everything is running normally.'}
        actions={
          <>
            <ActionLink to="/audit-flags">Audit flags</ActionLink>
            <ActionLink to="/company-setup?section=roles" primary>
              Roles & permissions
            </ActionLink>
          </>
        }
      />

      <StatStrip items={items} />

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <Panel
            title="Across the company today"
            meta={<PanelLink to="/dashboard">All modules</PanelLink>}
            className="h-full"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
              <ModuleTile
                to="/attendance/team"
                icon={Clock}
                label="Attendance"
                value={`${present} / ${total}`}
                note={`${Math.max(0, total - present)} not checked in`}
                tone={total - present > 0 ? 'warn' : 'good'}
              />
              <ModuleTile
                to="/leave/approvals"
                icon={CalendarDays}
                label="Leave"
                value={`${leaveCount} pending`}
                note={leaveCount ? 'waiting for approval' : 'nothing waiting'}
                tone={leaveCount ? 'warn' : 'good'}
              />
              <ModuleTile
                to={payroll ? `/payroll/runs/${payroll.id}` : '/payroll'}
                icon={Wallet}
                label="Payroll"
                value={payroll ? rupees(payroll.netSalary) : '—'}
                note={payroll ? `${payroll.status.toLowerCase()} · net pay` : 'no run yet'}
                tone="primary"
              />
              <ModuleTile
                to="/projects"
                icon={FolderKanban}
                label="Projects"
                value={`${activeProjects} active`}
                note={`${(projects.data ?? []).length} in total`}
                tone="good"
              />
              <ModuleTile
                to="/assets"
                icon={Box}
                label="Assets"
                value={`${assetTotal}`}
                note={`${assigned} assigned · ${assetReq} ${assetReq === 1 ? 'request' : 'requests'}`}
                tone={assetReq ? 'warn' : 'good'}
              />
              <ModuleTile
                to="/offboarding"
                icon={UserMinus}
                label="People"
                value={`${onNotice} leaving`}
                note={onNotice ? 'on notice period' : 'no one on notice'}
                tone={onNotice ? 'warn' : 'good'}
              />
            </div>
          </Panel>
        </div>

        <div className="min-w-0 lg:col-span-4">
          <Panel title="Users by role" meta={`${totalRoleUsers} people`} className="h-full">
            {roleList.length === 0 ? (
              <p className="py-6 text-center text-sm text-on-surface-variant">No roles to show.</p>
            ) : (
              <div className="space-y-4">
                {[...roleList]
                  .filter((role) => role.isActive)
                  .sort((a, b) => (b._count?.userRoles ?? 0) - (a._count?.userRoles ?? 0))
                  .map((role) => (
                    <MeterRow
                      key={role.id}
                      label={role.name}
                      value={role._count?.userRoles ?? 0}
                      max={totalRoleUsers}
                      caption={<strong className="text-on-surface">{role._count?.userRoles ?? 0}</strong>}
                    />
                  ))}
              </div>
            )}
          </Panel>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-6">
          {hasPermission('user-roles:assign') && <RoleRequestsCard roles={roleList} />}
        </div>
        <div className="min-w-0 lg:col-span-6 [&>*]:h-full">
          <RecentActivityCard />
        </div>
      </div>
    </div>
  )
}

export default OrganisationDashboard
