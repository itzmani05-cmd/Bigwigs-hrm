import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { EmptyState, ErrorState, Spinner } from '../../components/ui/States'
import { useAuth } from '../../context/AuthContext'
import { api, toastApiError } from '../../lib/api'
import type { AuditLog, Department, Holiday, LeaveRequest, PaginatedResult } from '../../types/api'

const KpiCard = ({
  icon,
  iconClass,
  label,
  value,
  caption,
}: {
  icon: string
  iconClass: string
  label: string
  value: string | number
  caption?: ReactNode
}) => (
  <div className="relative flex h-32 flex-col justify-between overflow-hidden rounded-lg border border-border-base bg-surface p-5">
    <div className="flex items-start justify-between">
      <span className="text-label-caps uppercase text-on-surface-variant">{label}</span>
      <div className={`flex h-8 w-8 items-center justify-center rounded ${iconClass}`}>
        <span className="material-symbols-outlined text-[18px]">{icon}</span>
      </div>
    </div>
    <div className="mt-auto flex items-baseline gap-2">
      <h3 className="text-page-title text-on-surface">{value}</h3>
      {caption}
    </div>
  </div>
)

const employeeLabel = (employee: { displayName: string | null; firstName: string; lastName: string | null }) =>
  employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' ')

const SuperAdminDashboardPage = () => {
  const queryClient = useQueryClient()
  const { hasPermission, profile } = useAuth()

  const canEmployees = hasPermission('employees:read')
  const canDepartments = hasPermission('departments:read')
  const canApprove = hasPermission('leave-requests:approve')
  const canHolidays = hasPermission('holidays:read')
  const canAudit = hasPermission('audit-logs:read')

  const hasAnyDashboardAccess = canEmployees || canDepartments || canApprove || canHolidays || canAudit

  const totalEmployees = useQuery({
    queryKey: ['stat-employees-total'],
    queryFn: async () => (await api.get<PaginatedResult<unknown>>('/employees', { params: { limit: 1 } })).data.total,
    enabled: canEmployees,
  })

  const activeEmployees = useQuery({
    queryKey: ['stat-employees-active'],
    queryFn: async () =>
      (await api.get<PaginatedResult<unknown>>('/employees', { params: { limit: 1, employmentStatus: 'ACTIVE' } }))
        .data.total,
    enabled: canEmployees,
  })

  const departments = useQuery({
    queryKey: ['departments'],
    queryFn: async () => (await api.get<Department[]>('/departments')).data,
    enabled: canDepartments,
  })

  const pendingApprovals = useQuery({
    queryKey: ['leave-requests-pending'],
    queryFn: async () => (await api.get<LeaveRequest[]>('/leave-requests/pending-approvals')).data,
    enabled: canApprove,
  })

  const decide = useMutation({
    mutationFn: ({ id, action }: { id: string; action: 'approve' | 'reject' }) =>
      api.post(`/leave-requests/${id}/${action}`),
    onSuccess: (_data, { action }) => {
      queryClient.invalidateQueries({ queryKey: ['leave-requests-pending'] })
      toast.success(`Leave request ${action === 'approve' ? 'approved' : 'rejected'}`)
    },
    onError: (error) => toastApiError(error, 'Could not update leave request.'),
  })

  const holidays = useQuery({
    queryKey: ['holidays'],
    queryFn: async () => (await api.get<Holiday[]>('/holidays')).data,
    enabled: canHolidays,
  })

  const auditLogs = useQuery({
    queryKey: ['audit-logs-recent'],
    queryFn: async () => (await api.get<AuditLog[]>('/audit-logs', { params: { limit: 6 } })).data,
    enabled: canAudit,
  })

  const today = new Date().toISOString().slice(0, 10)
  const upcomingHolidays = (holidays.data ?? [])
    .filter((holiday) => holiday.holidayDate.slice(0, 10) >= today)
    .slice(0, 5)

  if (!hasAnyDashboardAccess) {
    return (
      <div>
        <h2 className="text-page-title text-on-surface">
          Welcome back{profile?.user.fullName ? `, ${profile.user.fullName}` : ''}
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-gutter sm:grid-cols-3">
          <Link
            to="/leave"
            className="rounded-lg border border-border-base bg-surface p-5 text-sm font-semibold text-on-surface transition-colors hover:border-primary"
          >
            Request or track leave
          </Link>
          <Link
            to="/calendar"
            className="rounded-lg border border-border-base bg-surface p-5 text-sm font-semibold text-on-surface transition-colors hover:border-primary"
          >
            View holidays &amp; events
          </Link>
          <Link
            to="/settings"
            className="rounded-lg border border-border-base bg-surface p-5 text-sm font-semibold text-on-surface transition-colors hover:border-primary"
          >
            Update your profile
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-page-title text-on-surface">Overview</h2>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-4">
        {canEmployees && (
          <>
            <KpiCard
              icon="group"
              iconClass="bg-surface-container-low text-primary"
              label="Total Employees"
              value={totalEmployees.data ?? '—'}
            />
            <KpiCard
              icon="how_to_reg"
              iconClass="bg-surface-container-low text-success"
              label="Active Employees"
              value={activeEmployees.data ?? '—'}
            />
          </>
        )}
        {canDepartments && (
          <KpiCard
            icon="apartment"
            iconClass="bg-surface-container-low text-info"
            label="Departments"
            value={departments.data?.length ?? '—'}
          />
        )}
        {canApprove && (
          <KpiCard
            icon="pending_actions"
            iconClass="bg-error-container text-error"
            label="Pending Approvals"
            value={pendingApprovals.data?.length ?? '—'}
            caption={<span className="text-caption text-on-surface-variant">Requires attention</span>}
          />
        )}
      </div>

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-3">
        <div className="flex flex-col gap-gutter lg:col-span-2">
          {canAudit && (
            <div className="rounded-lg border border-border-base bg-surface p-6">
              <h3 className="mb-4 text-section-heading text-on-surface">Recent Activity</h3>
              {auditLogs.isLoading ? (
                <Spinner />
              ) : auditLogs.error ? (
                <ErrorState message="Could not load recent activity." />
              ) : !auditLogs.data || auditLogs.data.length === 0 ? (
                <EmptyState message="No activity recorded yet." />
              ) : (
                <ul className="flex flex-col gap-4">
                  {auditLogs.data.map((log) => (
                    <li key={log.id} className="flex gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-container-low">
                        <span className="material-symbols-outlined text-[16px] text-primary">history</span>
                      </div>
                      <div>
                        <p className="text-body text-on-surface">{log.action.replace(/_/g, ' ').toLowerCase()}</p>
                        <p className="text-caption text-on-surface-variant">
                          {log.actor?.email ?? 'System'} · {new Date(log.createdAt).toLocaleString()}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {canDepartments && (
            <div className="rounded-lg border border-border-base bg-surface p-6">
              <h3 className="mb-4 text-section-heading text-on-surface">Departments</h3>
              {departments.isLoading ? (
                <Spinner />
              ) : departments.error ? (
                <ErrorState message="Could not load departments." />
              ) : !departments.data || departments.data.length === 0 ? (
                <EmptyState message="No departments configured." />
              ) : (
                <ul className="divide-y divide-border-base">
                  {departments.data.map((department) => (
                    <li key={department.id} className="flex items-center justify-between py-2.5 text-body">
                      <span className="text-on-surface">{department.name}</span>
                      <span className="text-caption text-on-surface-variant">{department.code}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-gutter">
          {canApprove && (
            <div className="rounded-lg border border-border-base bg-surface p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-section-heading text-on-surface">Pending Approvals</h3>
                {(pendingApprovals.data?.length ?? 0) > 0 && (
                  <span className="rounded-full bg-error-container px-2 py-0.5 text-[10px] font-bold text-error">
                    {pendingApprovals.data?.length}
                  </span>
                )}
              </div>
              {pendingApprovals.isLoading ? (
                <Spinner />
              ) : pendingApprovals.error ? (
                <ErrorState message="Could not load pending approvals." />
              ) : !pendingApprovals.data || pendingApprovals.data.length === 0 ? (
                <EmptyState message="Nothing pending." />
              ) : (
                <div className="flex flex-col gap-3">
                  {pendingApprovals.data.slice(0, 4).map((request) => (
                    <div
                      key={request.id}
                      className="rounded-md border border-border-base p-3 transition-colors hover:bg-bg-subtle"
                    >
                      <div className="mb-2 flex items-start justify-between">
                        <div>
                          <p className="text-body-semibold text-on-surface">{request.leaveType.name}</p>
                          <p className="text-caption text-on-surface-variant">
                            {employeeLabel(request.employee)}
                          </p>
                        </div>
                      </div>
                      <div className="mt-2 flex gap-2">
                        <button
                          type="button"
                          onClick={() => decide.mutate({ id: request.id, action: 'reject' })}
                          disabled={decide.isPending}
                          className="text-caption flex-1 rounded border border-border-base bg-surface-container py-1 font-body-semibold text-on-surface transition-colors hover:bg-surface-variant disabled:opacity-60"
                        >
                          Deny
                        </button>
                        <button
                          type="button"
                          onClick={() => decide.mutate({ id: request.id, action: 'approve' })}
                          disabled={decide.isPending}
                          className="text-caption flex-1 rounded bg-primary py-1 font-body-semibold text-on-primary transition-colors hover:bg-primary-container disabled:opacity-60"
                        >
                          Approve
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <Link
                to="/leave"
                className="mt-4 block w-full rounded py-2 text-center text-caption font-body-semibold text-primary transition-colors hover:bg-surface-container"
              >
                View All ({pendingApprovals.data?.length ?? 0})
              </Link>
            </div>
          )}

          {canHolidays && (
            <div className="rounded-lg border border-border-base bg-surface p-6">
              <h3 className="mb-4 text-section-heading text-on-surface">Upcoming Holidays</h3>
              {holidays.isLoading ? (
                <Spinner />
              ) : holidays.error ? (
                <ErrorState message="Could not load holidays." />
              ) : upcomingHolidays.length === 0 ? (
                <EmptyState message="No upcoming holidays." />
              ) : (
                <ul className="flex flex-col overflow-hidden rounded-md border border-border-base">
                  {upcomingHolidays.map((holiday, index) => (
                    <li
                      key={holiday.id}
                      className={`flex items-center justify-between p-3 ${
                        index < upcomingHolidays.length - 1 ? 'border-b border-border-base' : ''
                      } ${index % 2 === 0 ? 'bg-bg-subtle' : 'bg-surface'}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                        <span className="text-body text-on-surface">{holiday.name}</span>
                      </div>
                      <span className="text-caption text-on-surface-variant">
                        {new Date(holiday.holidayDate).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              <Link to="/calendar" className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
                View calendar &rarr;
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SuperAdminDashboardPage
