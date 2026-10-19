import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  Building2,
  Clock,
  MoreHorizontal,
  RefreshCw,
  Search,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import PendingBankChanges from '../../components/employee/PendingBankChanges'
import RequirePermission from '../../components/layout/RequirePermission'
import Badge from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import { EmptyState, ErrorState } from '../../components/ui/States'
import { TableSkeleton } from '../../components/ui/Skeleton'
import StatTile from '../../components/ui/StatTile'
import { useAuth } from '../../context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import type { Department, Designation, Employee, PaginatedResult } from '../../types/api'
import { formatDate } from '../../lib/format'
import AvatarPhoto from '../../components/ui/AvatarPhoto'
import { employeePhotoSrc } from '../../lib/employeePhoto'

const roleNames = (employee: Employee) =>
  (employee.user.userRoles ?? []).map((grant) => grant.role.name).join(', ')

const PAGE_SIZE = 30

const STATUSES = ['ACTIVE', 'INACTIVE', 'ON_LEAVE', 'TERMINATED']

// Identity colors come from the categorical palette, never status colors.
const AVATAR_PALETTE = [
  'bg-primary/10 text-primary',
  'bg-secondary/10 text-secondary',
  'bg-tertiary/10 text-tertiary',
  'bg-on-surface-variant/10 text-on-surface-variant',
  'bg-primary-container/15 text-primary',
  'bg-secondary-container/15 text-secondary',
]

const selectClass =
  'rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

const employeeName = (employee: Employee) =>
  employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' ')

const initials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase()

const formatStatusLabel = (status: string) =>
  status
    .toLowerCase()
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')

const pageNumbers = (current: number, total: number): (number | 'ellipsis')[] => {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const keep = new Set([1, total, current - 1, current, current + 1].filter((p) => p >= 1 && p <= total))
  const sorted = Array.from(keep).sort((a, b) => a - b)
  const result: (number | 'ellipsis')[] = []
  let prev = 0
  for (const page of sorted) {
    if (prev && page - prev > 1) result.push('ellipsis')
    result.push(page)
    prev = page
  }
  return result
}

const RowActionsMenu = ({
  employee,
  onToggleStatus,
  isMutating,
}: {
  employee: Employee
  onToggleStatus: (employee: Employee) => void
  isMutating: boolean
}) => {
  const { hasPermission } = useAuth()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const isActive = employee.employmentStatus === 'ACTIVE'
  const canToggle = hasPermission(isActive ? 'employees:deactivate' : 'employees:activate')

  useEffect(() => {
    if (!open) return
    const onClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [open])

  return (
    <div className="relative inline-block text-left" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="rounded-md p-1.5 text-on-surface-variant transition hover:bg-surface-container-low hover:text-on-surface"
        aria-label="Row actions"
      >
        <MoreHorizontal size={16} />
      </button>
      {open && (
        <div className="absolute right-0 z-10 mt-1 w-44 rounded-lg border border-border-base bg-surface-container-lowest py-1 shadow-lg">
          <Link
            to={`/employees/${employee.id}`}
            className="block px-3 py-2 text-sm text-on-surface hover:bg-surface-container-low"
            onClick={() => setOpen(false)}
          >
            View profile
          </Link>
          {canToggle && (
            <button
              type="button"
              disabled={isMutating}
              onClick={() => {
                setOpen(false)
                onToggleStatus(employee)
              }}
              className="block w-full px-3 py-2 text-left text-sm text-on-surface hover:bg-surface-container-low disabled:opacity-60"
            >
              {isActive ? 'Deactivate' : 'Activate'}
            </button>
          )}
        </div>
      )}
    </div>
  )
}

const EmployeesPageContent = () => {
  const { hasPermission } = useAuth()
  const queryClient = useQueryClient()
  const [search, setSearch] = useState('')
  const [departmentId, setDepartmentId] = useState('')
  const [designationId, setDesignationId] = useState('')
  const [employmentStatus, setEmploymentStatus] = useState('')
  const [page, setPage] = useState(1)

  const filters = { search, departmentId, designationId, employmentStatus }
  const hasFilters = Boolean(search || departmentId || designationId || employmentStatus)

  const resetPaging = () => {
    setPage(1)
  }
  const updateSearch = (value: string) => {
    setSearch(value)
    resetPaging()
  }
  const updateDepartment = (value: string) => {
    setDepartmentId(value)
    resetPaging()
  }
  const updateDesignation = (value: string) => {
    setDesignationId(value)
    resetPaging()
  }
  const updateStatus = (value: string) => {
    setEmploymentStatus(value)
    resetPaging()
  }
  const resetFilters = () => {
    setSearch('')
    setDepartmentId('')
    setDesignationId('')
    setEmploymentStatus('')
    resetPaging()
  }

  const { data, isLoading, error } = useQuery({
    queryKey: ['employees', page, filters],
    queryFn: async () => {
      const { data } = await api.get<PaginatedResult<Employee>>('/employees', {
        params: {
          search: search || undefined,
          departmentId: departmentId || undefined,
          designationId: designationId || undefined,
          employmentStatus: employmentStatus || undefined,
          page,
          limit: PAGE_SIZE,
        },
      })
      return data
    },
  })

  const totalQuery = useQuery({
    queryKey: ['stat-employees-total'],
    queryFn: async () => (await api.get<PaginatedResult<unknown>>('/employees', { params: { limit: 1 } })).data.total,
  })
  const activeQuery = useQuery({
    queryKey: ['stat-employees-active'],
    queryFn: async () =>
      (await api.get<PaginatedResult<unknown>>('/employees', { params: { limit: 1, employmentStatus: 'ACTIVE' } }))
        .data.total,
  })
  const onLeaveQuery = useQuery({
    queryKey: ['stat-employees-onleave'],
    queryFn: async () =>
      (await api.get<PaginatedResult<unknown>>('/employees', { params: { limit: 1, employmentStatus: 'ON_LEAVE' } }))
        .data.total,
  })

  const canDepartments = hasPermission('departments:read')
  const departmentsQuery = useQuery({
    queryKey: ['departments'],
    queryFn: async () => (await api.get<Department[]>('/departments')).data,
    enabled: canDepartments,
  })
  const canDesignations = hasPermission('designations:read')
  const designationsQuery = useQuery({
    queryKey: ['designations'],
    queryFn: async () => (await api.get<Designation[]>('/designations')).data,
    enabled: canDesignations,
  })

  const statusMutation = useMutation({
    mutationFn: ({ employeeId, activate }: { employeeId: string; activate: boolean }) =>
      api.patch<Employee>(`/employees/${employeeId}/${activate ? 'activate' : 'deactivate'}`),
    onSuccess: (_res, { activate }) => {
      queryClient.invalidateQueries({ queryKey: ['employees'] })
      queryClient.invalidateQueries({ queryKey: ['stat-employees-active'] })
      queryClient.invalidateQueries({ queryKey: ['stat-employees-onleave'] })
      toast.success(activate ? 'Employee activated' : 'Employee deactivated')
    },
    onError: (error) => toastApiError(error, 'Could not update employee status.'),
  })

  const departments = departmentsQuery.data ?? []
  const departmentNames = departments
    .slice(0, 3)
    .map((d) => d.name)
    .join(', ')

  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const rangeStart = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1
  const rangeEnd = Math.min(page * PAGE_SIZE, total)

  const items = data?.items ?? []

  const activePct = totalQuery.data ? Math.round(((activeQuery.data ?? 0) / totalQuery.data) * 100) : 0
  const onLeavePct = totalQuery.data ? Math.round(((onLeaveQuery.data ?? 0) / totalQuery.data) * 100) : 0

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-page-title text-on-surface">Employees</h1>
          <p className="text-sm text-on-surface-variant">
            Browse and manage employee profiles, roles and departments.
          </p>
        </div>
        {hasPermission('employees:create') && (
          <Link
            to="/employees/new"
            className="flex items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
          >
            <UserPlus size={16} />
            Add Employee
          </Link>
        )}
      </div>

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile icon={Users} tone="primary" value={totalQuery.data ?? '—'} label="Total Employees" />
        <StatTile
          icon={UserCheck}
          tone="success"
          value={activeQuery.data ?? '—'}
          label="Active Employees"
          sublabel={totalQuery.data ? `${activePct}% of total` : undefined}
        />
        <StatTile
          icon={Clock}
          tone="warning"
          value={onLeaveQuery.data ?? '—'}
          label="On Leave"
          sublabel={totalQuery.data ? `${onLeavePct}% of total` : undefined}
        />
        <StatTile
          icon={Building2}
          tone="secondary"
          value={departments.length || '—'}
          label="Departments"
          sublabel={departmentNames || undefined}
        />
      </div>

      <PendingBankChanges />

      <div className="flex flex-col gap-3 rounded-xl border border-border-base bg-surface-container-lowest p-3.5 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center">
          <div className="relative w-full lg:w-72">
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
            <input
              value={search}
              onChange={(event) => updateSearch(event.target.value)}
              placeholder="Search by name, code or email..."
              className="w-full rounded-lg border border-border-base bg-surface py-2 pl-9 pr-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <select value={departmentId} onChange={(event) => updateDepartment(event.target.value)} className={selectClass}>
            <option value="">All Departments</option>
            {departments.map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </select>
          <select value={designationId} onChange={(event) => updateDesignation(event.target.value)} className={selectClass}>
            <option value="">All Designations</option>
            {(designationsQuery.data ?? []).map((designation) => (
              <option key={designation.id} value={designation.id}>
                {designation.name}
              </option>
            ))}
          </select>
          <select
            value={employmentStatus}
            onChange={(event) => updateStatus(event.target.value)}
            className={selectClass}
          >
            <option value="">All Status</option>
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {formatStatusLabel(status)}
              </option>
            ))}
          </select>
        </div>
        <button
          type="button"
          onClick={resetFilters}
          disabled={!hasFilters}
          className="shrink-0 self-end rounded-lg px-3 py-2 text-sm font-semibold text-on-surface-variant transition hover:text-primary disabled:cursor-not-allowed disabled:opacity-50 lg:self-auto"
        >
          <RefreshCw size={14} />
        </button>
      </div>

      <Card className="p-0">
        {isLoading ? (
          <TableSkeleton columns={6} rows={8} label="Loading employees" />
        ) : error ? (
          <ErrorState message={getApiErrorMessage(error, 'Could not load employees.')} />
        ) : items.length === 0 ? (
          <EmptyState message="No employees found." />
        ) : (
          <>
          {/* Phones: a card list instead of a table that would be cut off. */}
          <ul className="divide-y divide-border-base md:hidden">
            {items.map((employee, index) => (
              <li key={employee.id} className="flex items-start gap-3 px-4 py-3">
                <span
                  className={`relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full text-xs font-bold ${AVATAR_PALETTE[index % AVATAR_PALETTE.length]}`}
                >
                  {initials(employeeName(employee))}
                  <AvatarPhoto src={employeePhotoSrc(employee.id, employee.profilePhotoUrl)} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <Link to={`/employees/${employee.id}`} className="truncate font-semibold text-on-surface hover:text-primary">
                      {employeeName(employee)}
                    </Link>
                    <Badge status={employee.employmentStatus} />
                  </div>
                  <p className="truncate text-xs text-on-surface-variant">
                    {roleNames(employee) || 'No role'} · {employee.department?.name ?? 'No department'}
                  </p>
                  <p className="truncate text-xs text-on-surface-variant">
                    {employee.employeeCode} · Joined {formatDate(employee.joiningDate)}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="hidden overflow-x-auto md:block table-scroll">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border-base bg-surface-container-low/50 text-xs font-semibold uppercase text-on-surface-variant">
                <tr>
                  <th className="px-5 py-3">Employee</th>
                  <th className="px-5 py-3">Role</th>
                  <th className="px-5 py-3">Department</th>
                  <th className="px-5 py-3">Designation</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Joined</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-base">
                {items.map((employee, index) => (
                  <tr key={employee.id} className="hover:bg-surface-container-low">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full text-xs font-bold ${AVATAR_PALETTE[index % AVATAR_PALETTE.length]}`}
                        >
                          {initials(employeeName(employee))}
                          <AvatarPhoto src={employeePhotoSrc(employee.id, employee.profilePhotoUrl)} />
                        </span>
                        <div className="min-w-0">
                          <Link
                            to={`/employees/${employee.id}`}
                            className="font-semibold text-on-surface hover:text-primary hover:underline"
                          >
                            {employeeName(employee)}
                          </Link>
                          <p className="truncate text-xs text-on-surface-variant">
                            {employee.employeeCode} · {employee.user.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      {roleNames(employee) ? (
                        <span className="whitespace-nowrap rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                          {roleNames(employee)}
                        </span>
                      ) : (
                        <span className="text-xs text-on-surface-variant">No role</span>
                      )}
                    </td>
                    <td className="px-5 py-3 text-on-surface-variant">{employee.department?.name ?? '—'}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{employee.designation?.name ?? '—'}</td>
                    <td className="px-5 py-3">
                      <Badge status={employee.employmentStatus} />
                    </td>
                    <td className="px-5 py-3 text-on-surface-variant">
                      {formatDate(employee.joiningDate)}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <RowActionsMenu
                        employee={employee}
                        isMutating={statusMutation.isPending}
                        onToggleStatus={(target) =>
                          statusMutation.mutate({
                            employeeId: target.id,
                            activate: target.employmentStatus !== 'ACTIVE',
                          })
                        }
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </>
        )}

        <div className="flex flex-col gap-3 border-t border-border-base px-5 py-3 text-caption text-on-surface-variant sm:flex-row sm:items-center sm:justify-between">
          <span>
            {total === 0 ? 'No employees' : `Showing ${rangeStart} to ${rangeEnd} of ${total} employees`}
          </span>
          {totalPages > 1 && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="rounded-md border border-border-base px-2.5 py-1.5 text-on-surface-variant transition hover:bg-surface-container-low disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Previous page"
              >
                ‹
              </button>
              {pageNumbers(page, totalPages).map((entry, i) =>
                entry === 'ellipsis' ? (
                  <span key={`ellipsis-${i}`} className="px-2">
                    …
                  </span>
                ) : (
                  <button
                    key={entry}
                    type="button"
                    onClick={() => setPage(entry)}
                    className={`min-w-[2rem] rounded-md border px-2.5 py-1.5 font-semibold transition ${
                      entry === page
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border-base text-on-surface-variant hover:bg-surface-container-low'
                    }`}
                  >
                    {entry}
                  </button>
                ),
              )}
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="rounded-md border border-border-base px-2.5 py-1.5 text-on-surface-variant transition hover:bg-surface-container-low disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Next page"
              >
                ›
              </button>
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}

const EmployeesPage = () => (
  <RequirePermission permission="employees:read">
    <EmployeesPageContent />
  </RequirePermission>
)

export default EmployeesPage
