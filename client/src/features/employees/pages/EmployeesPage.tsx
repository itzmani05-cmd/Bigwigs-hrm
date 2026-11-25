import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { format } from 'date-fns'
import { ChevronDown, MoreHorizontal, Pencil, Search, UserPlus } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import PendingBankChanges from '@/features/employees/components/PendingBankChanges'
import RequirePermission from '@/features/layout/components/RequirePermission'
import Badge from '@/shared/components/ui/Badge'
import Pagination from '@/shared/components/ui/Pagination'
import StatStrip, { type StatItem } from '@/shared/components/ui/StatStrip'
import { EmptyState, ErrorState, emptyActionClass, emptyLinkClass } from '@/shared/components/ui/States'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'
import { useAuth } from '@/shared/context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import { fetchTeamAttendance, todayKeyInCompanyZone } from '@/features/attendance/api/attendanceQueries'
import type { Department, Designation, Employee, PaginatedResult } from '@/shared/types/api'
import { minutesOf, shiftLengthMinutes, timeOf } from '@/features/companySetup/utils/shiftTime'
import Avatar from '@/shared/components/ui/Avatar'
import { tableBusyClass } from '@/shared/components/ui/tableStyles'
import { employeePhotoSrc } from '@/shared/utils/employeePhoto'
import PageHeader from '@/shared/components/ui/PageHeader'

const roleNames = (employee: Employee) => (employee.user.userRoles ?? []).map((grant) => grant.role.name)

const PAGE_SIZES = [10, 30, 50]

const STATUSES = ['ACTIVE', 'INACTIVE', 'ON_LEAVE', 'TERMINATED']

const controlClass =
  'h-10 rounded-full border border-border-base bg-header px-4 text-[13px] text-on-surface transition-colors hover:border-outline focus:border-sidebar-accent focus:outline-none focus:ring-[3px] focus:ring-sidebar-active'
const selectClass = `${controlClass} appearance-none pr-9 font-medium`

/** A pill for a role: Admin is solid dark, HR is purple, managers are blue, everyone else is grey. */
const rolePillClass = (role: string) => {
  const name = role.toLowerCase()
  if (name.includes('admin')) return 'bg-ink text-on-accent'
  if (name === 'hr' || name.includes('human')) return 'bg-sidebar-active text-sidebar-accent'
  if (name.includes('manager') || name.includes('leader')) return 'bg-info/10 text-info-text'
  return 'bg-surface-container text-on-surface-variant'
}

const STATUS_PILL: Record<string, string> = {
  ACTIVE: 'bg-success/10 text-success-text',
  ON_LEAVE: 'bg-warning/10 text-warning-text',
  INACTIVE: 'bg-surface-container text-on-surface-variant',
  TERMINATED: 'bg-danger/10 text-danger-text',
}

const thCell = 'px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.07em] text-ink-muted'
const tdCell = 'px-4 py-3.5 align-middle'

const employeeName = (employee: Employee) =>
  employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' ')

const formatStatusLabel = (status: string) =>
  status
    .toLowerCase()
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')

/** Today's attendance records, one cached request shared with the dashboard. */
const useTodayRecords = (enabled: boolean) => {
  const todayKey = todayKeyInCompanyZone()
  return useQuery({
    queryKey: ['attendance', 'dashboard-today', todayKey],
    queryFn: () => fetchTeamAttendance({ range: { fromDate: todayKey, toDate: todayKey }, page: 1, limit: 500 }),
    enabled,
  })
}

/** Only the headcount is needed, so ask for one row and read the total. */
const useEmployeeCount = (employmentStatus?: string) =>
  useQuery({
    queryKey: ['employees', 'count', employmentStatus ?? 'all'],
    queryFn: async () =>
      (await api.get<PaginatedResult<Employee>>('/employees', { params: { limit: 1, employmentStatus } })).data.total,
    staleTime: 60_000,
  })

const timeLabel = (iso: string | null | undefined) => (iso ? format(new Date(iso), 'HH:mm') : '')

/** The"Today" cell: a coloured dot and a short phrase. */
const todayState = (employee: Employee, record: { status: string; checkInAt: string | null } | undefined) => {
  if (employee.employmentStatus === 'ON_LEAVE') return { dot: 'bg-outline', text: 'On leave' }
  if (employee.employmentStatus !== 'ACTIVE') return { dot: 'bg-outline-variant', text: '—' }
  if (!record) return { dot: 'bg-danger', text: 'Not checked in' }
  if (record.status === 'ABSENT') return { dot: 'bg-danger', text: 'Absent' }
  if (record.status === 'LATE') return { dot: 'bg-warning', text: `Late · ${timeLabel(record.checkInAt)}` }
  if (record.checkInAt) return { dot: 'bg-success', text: `Checked in ${timeLabel(record.checkInAt)}` }
  return { dot: 'bg-danger', text: 'Not checked in' }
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
        className="flex h-8 w-8 items-center justify-center rounded-full text-on-surface-variant transition hover:bg-page hover:text-on-surface"
        aria-label="Row actions"
      >
        <MoreHorizontal size={16} />
      </button>
      {open && (
        <div className="absolute right-0 z-10 mt-1 w-44 rounded-[14px] border border-border-base bg-surface-container-lowest p-1.5 shadow-[0_8px_24px_rgba(20,22,26,0.10)]">
          <Link
            to={`/employees/${employee.id}`}
            className="block rounded-[10px] px-3 py-2 text-sm text-on-surface hover:bg-page"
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
              className="block w-full rounded-[10px] px-3 py-2 text-left text-sm text-on-surface hover:bg-page disabled:opacity-60"
            >
              {isActive ? 'Deactivate' : 'Activate'}
            </button>
          )}
        </div>
      )}
    </div>
  )
}

/** The shift as a name, its hours and a bar showing where in the 24-hour day it sits. */
const ShiftCell = ({ shift }: { shift: Employee['shift'] }) => {
  if (!shift) return <span className="text-on-surface-variant">—</span>
  const start = minutesOf(timeOf(shift.startTime))
  const length = Math.min(shiftLengthMinutes(shift), 1440 - start)
  return (
    <div className="w-44">
      <p className="whitespace-nowrap text-[13px]">
        <span className="font-semibold text-on-surface">{shift.name}</span>{' '}
        <span className="tabular-nums text-on-surface-variant">
          {timeOf(shift.startTime)}–{timeOf(shift.endTime)}
        </span>
      </p>
      <div className="mt-1.5 h-1 w-full rounded-full bg-surface-container" aria-hidden="true">
        <div
          className="h-full rounded-full bg-sidebar-accent/60"
          style={{ marginLeft: `${(start / 1440) * 100}%`, width: `${Math.max((length / 1440) * 100, 3)}%` }}
        />
      </div>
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
  const [pageSize, setPageSize] = useState(PAGE_SIZES[1])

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

  const { data, isLoading, error, isPlaceholderData } = useQuery({
    queryKey: ['employees', page, pageSize, filters],
    // Keep the current rows on screen while the next page or filter loads, so the table doesn't flash.
    placeholderData: keepPreviousData,
    queryFn: async () => {
      const { data } = await api.get<PaginatedResult<Employee>>('/employees', {
        params: {
          search: search || undefined,
          departmentId: departmentId || undefined,
          designationId: designationId || undefined,
          employmentStatus: employmentStatus || undefined,
          page,
          limit: pageSize,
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
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const rangeStart = total === 0 ? 0 : (page - 1) * pageSize + 1
  const rangeEnd = Math.min(page * pageSize, total)
  const items = data?.items ?? []

  // Whole-organisation figures for the strip (independent of the filters below it).
  const allCount = useEmployeeCount()
  const activeCount = useEmployeeCount('ACTIVE')
  const onLeaveCount = useEmployeeCount('ON_LEAVE')
  const inactiveCount = useEmployeeCount('INACTIVE')
  const activePercent = allCount.data ? Math.round(((activeCount.data ?? 0) / allCount.data) * 100) : 0
  const statItems: StatItem[] = [
    { label: 'Total employees', value: allCount.data ?? 0, loading: allCount.isLoading, note: 'across the organisation' },
    {
      label: 'Active',
      value: activeCount.data ?? 0,
      loading: activeCount.isLoading,
      chip: allCount.data ? { text: `${activePercent}%`, tone: 'neutral' } : undefined,
      note: 'of all employees',
    },
    {
      label: 'On leave',
      value: onLeaveCount.data ?? 0,
      loading: onLeaveCount.isLoading,
      note: onLeaveCount.data ? 'marked on leave' : 'No one on leave',
    },
    {
      label: 'Inactive',
      value: inactiveCount.data ?? 0,
      loading: inactiveCount.isLoading,
      chip: inactiveCount.data ? { text: 'Review', tone: 'bad' } : undefined,
      note: inactiveCount.data ? 'login disabled' : 'No inactive accounts',
    },
  ]
  if (canDepartments) {
    statItems.push({ label: 'Departments', value: departments.length, loading: departmentsQuery.isLoading })
  }

  // Today's check-in state, for people who can see everyone's attendance.
  const canSeeToday = hasPermission('attendance:read-all')
  const todayQuery = useTodayRecords(canSeeToday)
  const todayByEmployee = new Map((todayQuery.data?.items ?? []).map((record) => [record.employeeId, record]))

  const toggleStatus = (target: Employee) =>
    statusMutation.mutate({ employeeId: target.id, activate: target.employmentStatus !== 'ACTIVE' })

  return (
    <div className="space-y-6">
      <PageHeader
        display
        eyebrow="People directory"
        title="Employees"
        subtitle="Everyone in your organisation, their role, team and shift."
        actions={
          hasPermission('employees:create') && (
            <Link
              to="/employees/new"
              className="flex h-10 items-center gap-2 rounded-full bg-accent px-[18px] text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-sidebar-active"
            >
              <UserPlus size={16} strokeWidth={2.2} />
              Add employee
            </Link>
          )
        }
      />

      <PendingBankChanges />

      <StatStrip items={statItems} />

      <section className="overflow-hidden rounded-[20px] border border-border-soft bg-surface-container-lowest">
        <div className="flex flex-wrap items-center gap-2.5 px-4 py-4 sm:px-5">
          <div className="relative min-w-[200px] flex-1 sm:max-w-[320px]">
            <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(event) => updateSearch(event.target.value)}
              placeholder="Name, code or email"
              aria-label="Search employees by name, code or email"
              className={`${controlClass} w-full pl-10`}
            />
          </div>
          <div className="ml-auto flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <select
                value={departmentId}
                onChange={(event) => updateDepartment(event.target.value)}
                aria-label="Department"
                className={`${selectClass} ${departmentId ? 'border-sidebar-accent bg-sidebar-active text-sidebar-accent' : ''}`}
              >
                <option value="">All departments</option>
                {departments.map((department) => (
                  <option key={department.id} value={department.id}>
                    Department: {department.name}
                  </option>
                ))}
              </select>
              <ChevronDown size={14} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
            </div>
            <div className="relative">
              <select
                value={designationId}
                onChange={(event) => updateDesignation(event.target.value)}
                aria-label="Designation"
                className={`${selectClass} ${designationId ? 'border-sidebar-accent bg-sidebar-active text-sidebar-accent' : ''}`}
              >
                <option value="">All designations</option>
                {(designationsQuery.data ?? []).map((designation) => (
                  <option key={designation.id} value={designation.id}>
                    {designation.name}
                  </option>
                ))}
              </select>
              <ChevronDown size={14} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
            </div>
            <div className="relative">
              <select
                value={employmentStatus}
                onChange={(event) => updateStatus(event.target.value)}
                aria-label="Status"
                className={`${selectClass} ${employmentStatus ? 'border-sidebar-accent bg-sidebar-active text-sidebar-accent' : ''}`}
              >
                <option value="">All status</option>
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {formatStatusLabel(status)}
                  </option>
                ))}
              </select>
              <ChevronDown size={14} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
            </div>
            {hasFilters && (
              <button type="button" onClick={resetFilters} className="px-2 text-sm font-semibold text-sidebar-accent hover:underline">
                Clear
              </button>
            )}
          </div>
        </div>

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
            <ul className="divide-y divide-border-base border-t border-border-soft xl:hidden">
              {items.map((employee, index) => (
                <li key={employee.id} className="flex items-start gap-3 px-4 py-3">
                  <Avatar name={employeeName(employee)} src={employeePhotoSrc(employee.id, employee.profilePhotoUrl)} seed={index} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <Link to={`/employees/${employee.id}`} className="truncate font-semibold text-on-surface hover:text-primary">
                        {employeeName(employee)}
                      </Link>
                      <Badge status={employee.employmentStatus} dot={false} />
                    </div>
                    <p className="truncate text-xs text-on-surface-variant">
                      {roleNames(employee).join(', ') || 'No role'} · {employee.department?.name ?? 'No department'}
                    </p>
                    <p className="truncate text-xs text-on-surface-variant">{employee.shift ? employee.shift.name : 'No shift'}</p>
                    <p className="truncate text-xs text-on-surface-variant">{employee.employeeCode}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div
              className={`table-scroll hidden overflow-x-auto transition-opacity xl:block ${isPlaceholderData ? tableBusyClass : ''}`}
              aria-busy={isPlaceholderData}
            >
              <table className="w-full text-left text-sm">
                <thead className="border-y border-border-soft bg-page/60">
                  <tr>
                    <th className={thCell}>Employee</th>
                    <th className={thCell}>Role</th>
                    <th className={thCell}>Department</th>
                    <th className={thCell}>Shift</th>
                    {canSeeToday && <th className={thCell}>Today</th>}
                    <th className={thCell}>Status</th>
                    <th className={`${thCell} text-right`}>
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-soft">
                  {items.map((employee, index) => {
                    const roles = roleNames(employee)
                    const today = todayState(employee, todayByEmployee.get(employee.id))
                    return (
                      <tr key={employee.id} className="transition-colors hover:bg-page/60">
                        <td className={tdCell}>
                          <div className="flex items-center gap-3">
                            <Avatar name={employeeName(employee)} src={employeePhotoSrc(employee.id, employee.profilePhotoUrl)} seed={index} size="md" />
                            <div className="min-w-0">
                              <Link to={`/employees/${employee.id}`} className="block truncate text-sm font-semibold text-on-surface hover:text-sidebar-accent">
                                {employeeName(employee)}
                              </Link>
                              <p className="truncate text-xs text-on-surface-variant">
                                {employee.employeeCode} · {employee.user.email}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className={tdCell}>
                          {roles.length ? (
                            <div className="flex flex-wrap gap-1">
                              {roles.map((role) => (
                                <span key={role} className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${rolePillClass(role)}`}>
                                  {role}
                                </span>
                              ))}
                            </div>
                          ) : (
                            <span className="text-xs text-on-surface-variant">No role</span>
                          )}
                        </td>
                        <td className={`${tdCell} whitespace-nowrap`}>
                          <span className="block text-on-surface">{employee.department?.name ?? '—'}</span>
                          <span className="block text-xs text-on-surface-variant">{employee.designation?.name ?? '—'}</span>
                        </td>
                        <td className={tdCell}>
                          <ShiftCell shift={employee.shift} />
                        </td>
                        {canSeeToday && (
                          <td className={`${tdCell} whitespace-nowrap`}>
                            <span className="flex items-center gap-2 text-[13px] text-on-surface">
                              <span className={`h-2 w-2 shrink-0 rounded-full ${today.dot}`} aria-hidden="true" />
                              {today.text}
                            </span>
                          </td>
                        )}
                        <td className={tdCell}>
                          <span
                            className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_PILL[employee.employmentStatus] ?? STATUS_PILL.INACTIVE}`}
                          >
                            {formatStatusLabel(employee.employmentStatus)}
                          </span>
                        </td>
                        <td className={`${tdCell} text-right`}>
                          <div className="flex items-center justify-end gap-1">
                            <Link
                              to={`/employees/${employee.id}`}
                              aria-label={`Open ${employeeName(employee)}`}
                              className="flex h-8 w-8 items-center justify-center rounded-full text-on-surface-variant transition hover:bg-page hover:text-on-surface"
                            >
                              <Pencil size={15} />
                            </Link>
                            <RowActionsMenu employee={employee} isMutating={statusMutation.isPending} onToggleStatus={toggleStatus} />
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}

        {total > 0 && (
          <div className="flex flex-col gap-3 border-t border-border-soft px-4 py-3 text-[13px] text-on-surface-variant sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <span>
              Showing <strong className="font-semibold text-on-surface">{rangeStart}–{rangeEnd}</strong> of {total} {total === 1 ? 'employee' : 'employees'}
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2">
                Rows
                <select
                  value={pageSize}
                  onChange={(event) => {
                    setPageSize(Number(event.target.value))
                    resetPaging()
                  }}
                  aria-label="Rows per page"
                  className="h-8 rounded-[10px] border border-border-base bg-header px-2 text-[13px] text-on-surface focus:border-sidebar-accent focus:outline-none"
                >
                  {PAGE_SIZES.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </label>
              <Pagination page={page} totalPages={totalPages} onPageChange={setPage} compact />
            </div>
          </div>
        )}
      </section>
    </div>
  )
}

const EmployeesPage = () => (
  <RequirePermission permission="employees:read">
    <EmployeesPageContent />
  </RequirePermission>
)

export default EmployeesPage
