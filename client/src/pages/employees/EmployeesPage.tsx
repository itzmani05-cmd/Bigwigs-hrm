import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { MoreHorizontal, UserPlus } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import PendingBankChanges from '../../components/employee/PendingBankChanges'
import RequirePermission from '../../components/layout/RequirePermission'
import Badge from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import { EmptyState, ErrorState, emptyActionClass, emptyLinkClass } from '../../components/ui/States'
import { TableSkeleton } from '../../components/ui/Skeleton'
import { useAuth } from '../../context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import type { Department, Designation, Employee, PaginatedResult } from '../../types/api'
import { shiftLabel, timeOf } from '../../components/companySetup/shiftTime'
import AvatarPhoto from '../../components/ui/AvatarPhoto'
import { employeePhotoSrc } from '../../lib/employeePhoto'
import FilterBar, { filterFieldClass, type FilterChip } from '../../components/ui/FilterBar'
import PageHeader from '../../components/ui/PageHeader'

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

const selectClass = filterFieldClass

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
        className="rounded-control p-1.5 text-on-surface-variant transition hover:bg-surface-container-low hover:text-on-surface"
        aria-label="Row actions"
      >
        <MoreHorizontal size={16} />
      </button>
      {open && (
        <div className="absolute right-0 z-10 mt-1 w-44 rounded-control border border-border-base bg-surface-container-lowest py-1 shadow-lg">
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
      toast.success(activate ? 'Employee activated' : 'Employee deactivated')
    },
    onError: (error) => toastApiError(error, 'Could not update employee status.'),
  })

  const departments = departmentsQuery.data ?? []

  const filterChips: FilterChip[] = []
  const activeDepartment = departments.find((item) => item.id === departmentId)
  const activeDesignation = (designationsQuery.data ?? []).find((item) => item.id === designationId)
  if (activeDepartment) filterChips.push({ label: `Department: ${activeDepartment.name}`, onRemove: () => updateDepartment('') })
  if (activeDesignation) filterChips.push({ label: `Designation: ${activeDesignation.name}`, onRemove: () => updateDesignation('') })
  if (employmentStatus) filterChips.push({ label: `Status: ${formatStatusLabel(employmentStatus)}`, onRemove: () => updateStatus('') })
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const rangeStart = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1
  const rangeEnd = Math.min(page * PAGE_SIZE, total)

  const items = data?.items ?? []

  return (
    <div className="space-y-6">
      <PageHeader
        title="Employees"
        subtitle="Browse and manage employee profiles, roles and departments."
        actions={
          <>
            {hasPermission('employees:create') && (
              <Link
                to="/employees/new"
                className="flex items-center justify-center gap-1.5 rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
              >
                <UserPlus size={16} />
                Add Employee
              </Link>
            )}
          </>
        }
      />

      <PendingBankChanges />

      <FilterBar
        search={{ value: search, onChange: updateSearch, placeholder: 'Search by name, code or email...' }}
        onReset={resetFilters}
        hasFilters={hasFilters}
        chips={filterChips.length > 1 ? filterChips : undefined}
      >
        <select value={departmentId} onChange={(event) => updateDepartment(event.target.value)} aria-label="Department" className={selectClass}>
          <option value="">All Departments</option>
          {departments.map((department) => (
            <option key={department.id} value={department.id}>
              {department.name}
            </option>
          ))}
        </select>
        <select value={designationId} onChange={(event) => updateDesignation(event.target.value)} aria-label="Designation" className={selectClass}>
          <option value="">All Designations</option>
          {(designationsQuery.data ?? []).map((designation) => (
            <option key={designation.id} value={designation.id}>
              {designation.name}
            </option>
          ))}
        </select>
        <select value={employmentStatus} onChange={(event) => updateStatus(event.target.value)} aria-label="Status" className={selectClass}>
          <option value="">All Status</option>
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {formatStatusLabel(status)}
            </option>
          ))}
        </select>
      </FilterBar>

      <Card className="p-0">
        {isLoading ? (
          <TableSkeleton columns={7} rows={8} label="Loading employees" />
        ) : error ? (
          <ErrorState message={getApiErrorMessage(error, 'Could not load employees.')} />
        ) : items.length === 0 ? (
          hasFilters ? (
            <EmptyState
              message="No one matches these filters."
              hint="Try a different search, or clear the filters."
              action={
                <button type="button" onClick={resetFilters} className={emptyLinkClass}>
                  Clear filters
                </button>
              }
            />
          ) : (
            <EmptyState
              message="No employees yet."
              hint={
                hasPermission('employees:create')
                  ? 'Add the first person to start your team directory.'
                  : 'People appear here once they have been added.'
              }
              action={
                hasPermission('employees:create') ? (
                  <Link to="/employees/new" className={emptyActionClass}>
                    Add employee
                  </Link>
                ) : undefined
              }
            />
          )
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
                    {employee.shift ? shiftLabel(employee.shift) : 'No shift'}
                  </p>
                  <p className="truncate text-xs text-on-surface-variant">
                    {employee.employeeCode}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="hidden overflow-x-auto md:block table-scroll">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border-base bg-surface-container-low text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                <tr>
                  <th className="px-5 py-3">Employee</th>
                  <th className="px-5 py-3">Role</th>
                  <th className="px-5 py-3">Department</th>
                  <th className="px-5 py-3">Designation</th>
                  <th className="px-5 py-3">Shift</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-base">
                {items.map((employee, index) => (
                  <tr key={employee.id} className="hover:bg-primary/5">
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
                    <td className="px-5 py-3 text-on-surface-variant">
                      {employee.shift ? (
                        <>
                          <span className="block text-on-surface">{employee.shift.name}</span>
                          <span className="block text-xs">
                            {timeOf(employee.shift.startTime)} – {timeOf(employee.shift.endTime)}
                            {employee.shift.isOvernight ? ' (overnight)' : ''}
                          </span>
                        </>
                      ) : (
                        '—'
                      )}
                    </td>
                    <td className="px-5 py-3">
                      <Badge status={employee.employmentStatus} />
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
                className="rounded-control border border-border-base px-2.5 py-1.5 text-on-surface-variant transition hover:bg-surface-container-low disabled:cursor-not-allowed disabled:opacity-40"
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
                    className={`min-w-[2rem] rounded-control border px-2.5 py-1.5 font-semibold transition ${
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
                className="rounded-control border border-border-base px-2.5 py-1.5 text-on-surface-variant transition hover:bg-surface-container-low disabled:cursor-not-allowed disabled:opacity-40"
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
