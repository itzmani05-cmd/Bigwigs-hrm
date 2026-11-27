import { useQuery } from '@tanstack/react-query'
import { Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import DashboardGreeting from '@/features/dashboard/components/DashboardGreeting'
import { ActionLink, ListEmpty, MeterRow, Panel, PanelLink, Pill } from '@/features/dashboard/components/kit'
import { useActiveEmployees } from '@/features/dashboard/components/WorkforceCards'
import RoleRequestsCard from '@/features/roles/components/RoleRequestsCard'
import StatStrip, { type StatItem } from '@/shared/components/ui/StatStrip'
import { useAuth } from '@/shared/context/AuthContext'
import { FLAG_TYPE_LABELS, fetchAuditFlags } from '@/features/auditFlags/api/auditFlags'
import { useAuditFlagSummary, useRolesWithCounts, useSetupCounts } from '@/features/dashboard/api/dashboardData'
import { formatDate } from '@/shared/utils/format'
import { useSignupRequests } from '@/features/roles/api/signupRequests'

interface SetupItem {
  key: string
  title: string
  detail: string
  done: boolean
  to: string
}

/** Admin: access requests, company setup progress, people and the data that needs fixing. */
const AdminDashboard = () => {
  const { hasPermission } = useAuth()
  const employees = useActiveEmployees(hasPermission('employees:read'))
  const requests = useSignupRequests()
  const roles = useRolesWithCounts()
  const setup = useSetupCounts()
  const flagSummary = useAuditFlagSummary()
  const flags = useQuery({
    queryKey: ['dash', 'open-flags'],
    queryFn: () => fetchAuditFlags({ status: 'OPEN', page: 1, limit: 5 }),
    enabled: hasPermission('audit-flags:read'),
    staleTime: 60_000,
    retry: false,
  })

  const counts = setup.data
  const plural = (n: number | null | undefined, one: string, many: string) => `${n ?? 0} ${n === 1 ? one : many}`
  const items: SetupItem[] = counts
    ? [
        {
          key: 'dept',
          title: 'Departments',
          detail: plural(counts.departments, 'department added', 'departments added'),
          done: (counts.departments ?? 0) > 0,
          to: '/company-setup?section=departments',
        },
        {
          key: 'desig',
          title: 'Designations',
          detail: plural(counts.designations, 'job title added', 'job titles added'),
          done: (counts.designations ?? 0) > 0,
          to: '/company-setup?section=designations',
        },
        {
          key: 'shift',
          title: 'Shifts',
          detail: plural(counts.shifts, 'shift configured', 'shifts configured'),
          done: (counts.shifts ?? 0) > 0,
          to: '/company-setup?section=shifts',
        },
        {
          key: 'leave',
          title: 'Leave policy',
          detail: plural(counts.leaveTypes, 'leave type', 'leave types'),
          done: (counts.leaveTypes ?? 0) > 0,
          to: '/company-setup?section=leave',
        },
        {
          key: 'holiday',
          title: 'Holiday calendar',
          detail: plural(counts.holidays, 'holiday published', 'holidays published'),
          done: (counts.holidays ?? 0) > 0,
          to: '/calendar',
        },
        {
          key: 'policies',
          title: 'Company policies',
          detail: plural(counts.policies, 'policy uploaded', 'policies uploaded'),
          done: (counts.policies ?? 0) > 0,
          to: '/policies',
        },
      ]
    : []
  const doneCount = items.filter((item) => item.done).length
  const todo = items.length - doneCount

  const requestCount = requests.data?.length ?? 0
  const openFlags = flagSummary.data?.openCount ?? 0
  const roleList = (roles.data ?? []).filter((role) => role.isActive)
  const roleTotal = roleList.reduce((sum, role) => sum + (role._count?.userRoles ?? 0), 0)

  const stats: StatItem[] = [
    {
      label: 'Users',
      value: employees.data?.length ?? 0,
      note: `${roleList.length} roles`,
      href: '/employees',
      loading: employees.isLoading,
    },
    {
      label: 'Access requests',
      value: requestCount,
      chip: requestCount ? { text: 'Open', tone: 'highlight' } : undefined,
      note: requestCount ? 'sign-ups waiting' : 'all caught up',
      href: '/signup-requests',
      loading: requests.isLoading,
    },
    {
      label: 'Setup',
      value: items.length ? `${Math.round((doneCount / items.length) * 100)}%` : '—',
      chip: todo ? { text: `${todo} to do`, tone: 'warn' } : items.length ? { text: 'Done', tone: 'good' } : undefined,
      note: items.length ? `${doneCount} of ${items.length} items done` : undefined,
      href: '/company-setup',
      loading: setup.isLoading,
    },
    {
      label: 'Data to fix',
      value: openFlags,
      chip: flagSummary.data?.highPriorityOpenCount
        ? { text: `${flagSummary.data.highPriorityOpenCount} high`, tone: 'bad' }
        : undefined,
      note: openFlags ? 'open audit flags' : 'nothing open',
      href: '/audit-flags',
      loading: flagSummary.isLoading,
    },
  ]

  const subtitleParts: string[] = []
  if (requestCount) subtitleParts.push(`${requestCount} access ${requestCount === 1 ? 'request' : 'requests'}`)
  if (todo) subtitleParts.push(`${todo} setup ${todo === 1 ? 'item' : 'items'}`)
  if (openFlags) subtitleParts.push(`${openFlags} ${openFlags === 1 ? 'record' : 'records'} to fix`)

  return (
    <div className="space-y-6">
      <DashboardGreeting
        stamp="Admin workspace"
        subtitle={subtitleParts.length ? `${subtitleParts.join(', ')} need you.` : 'Nothing needs you right now.'}
        actions={
          <>
            <ActionLink to="/company-setup">Settings</ActionLink>
            {hasPermission('employees:create') && (
              <ActionLink to="/employees/new" primary>
                + Add employee
              </ActionLink>
            )}
          </>
        }
      />

      <StatStrip items={stats} />

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          {hasPermission('user-roles:assign') ? (
            <RoleRequestsCard roles={roles.data ?? []} />
          ) : (
            <Panel title="Access requests">
              <ListEmpty>You can’t approve access requests with this role.</ListEmpty>
            </Panel>
          )}
        </div>

        <div className="min-w-0 lg:col-span-4">
          <Panel
            title="Setup & policies"
            meta={items.length ? `${doneCount} of ${items.length} done` : undefined}
            className="h-full"
          >
            {items.length > 0 && (
              <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-surface-container-high">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${(doneCount / items.length) * 100}%` }}
                />
              </div>
            )}
            {setup.isLoading ? (
              <ListEmpty>Loading…</ListEmpty>
            ) : (
              <ul className="space-y-3.5">
                {items.map((item) => (
                  <li key={item.key} className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                        item.done ? 'bg-success text-on-primary' : 'border border-outline-variant'
                      }`}
                    >
                      {item.done && <Check size={12} strokeWidth={3} />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-on-surface">{item.title}</p>
                      <p className="truncate text-xs text-on-surface-variant">
                        {item.done ? item.detail : 'Not set up yet'}
                      </p>
                    </div>
                    {!item.done && (
                      <Link to={item.to} className="shrink-0 text-xs font-semibold text-primary hover:underline">
                        Set up
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <Panel
            title="Data to fix"
            meta={openFlags ? <PanelLink to="/audit-flags">{openFlags} records</PanelLink> : undefined}
            className="h-full"
          >
            {flags.isLoading ? (
              <ListEmpty>Loading…</ListEmpty>
            ) : !flags.data || flags.data.items.length === 0 ? (
              <ListEmpty>No records need fixing.</ListEmpty>
            ) : (
              <ul className="divide-y divide-border-soft">
                {flags.data.items.map((flag) => (
                  <li key={flag.id}>
                    <Link to="/audit-flags" className="flex items-center gap-3 py-3 hover:text-primary">
                      <Pill tone={flag.priority === 'HIGH' ? 'bad' : flag.priority === 'MEDIUM' ? 'warn' : 'neutral'}>
                        {flag.priority[0] + flag.priority.slice(1).toLowerCase()}
                      </Pill>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-on-surface">
                          {FLAG_TYPE_LABELS[flag.flagType] ?? flag.flagType}
                        </p>
                        <p className="truncate text-xs text-on-surface-variant">
                          {flag.employeeName} · {formatDate(flag.attendanceDate)}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>

        <div className="min-w-0 lg:col-span-5">
          <Panel
            title="Users by role"
            meta={<PanelLink to="/company-setup?section=roles">Manage</PanelLink>}
            className="h-full"
          >
            {roleList.length === 0 ? (
              <ListEmpty>No roles to show.</ListEmpty>
            ) : (
              <div className="space-y-4">
                {[...roleList]
                  .sort((a, b) => (b._count?.userRoles ?? 0) - (a._count?.userRoles ?? 0))
                  .map((role) => (
                    <MeterRow
                      key={role.id}
                      label={role.name}
                      value={role._count?.userRoles ?? 0}
                      max={roleTotal}
                      caption={<strong className="text-on-surface">{role._count?.userRoles ?? 0}</strong>}
                    />
                  ))}
              </div>
            )}
          </Panel>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
