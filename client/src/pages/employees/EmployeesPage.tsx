import AnalyticsPanel from '../../components/analytics/AnalyticsPanel'
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { MoreHorizontal, UserPlus } from 'lucide-react'
import { lazy, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import PendingBankChanges from '../../components/employee/PendingBankChanges'
import RequirePermission from '../../components/layout/RequirePermission'
import Badge from '../../components/ui/Badge'
import { EmptyState, ErrorState, emptyActionClass, emptyLinkClass } from '../../components/ui/States'
import { TableSkeleton } from '../../components/ui/Skeleton'
import { useAuth } from '../../context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import type { Department, Designation, Employee, PaginatedResult } from '../../types/api'
import { shiftLabel, timeOf } from '../../components/companySetup/shiftTime'
import Avatar from '../../components/ui/Avatar'
import PersonCell from '../../components/ui/PersonCell'
import TableFooter from '../../components/ui/TableFooter'
import { tableBusyClass, tableClass, tableFrameClass, tbodyClass, tdClass, thClass, theadClass, trClass } from '../../components/ui/tableStyles'
import { employeePhotoSrc } from '../../lib/employeePhoto'
import FilterBar, { filterFieldClass, type FilterChip } from '../../components/ui/FilterBar'
import { buttonClass } from '../../components/ui/Button'
import PageHeader from '../../components/ui/PageHeader'

const HeadcountAnalyticsSection = lazy(() => import('../../components/analytics/HeadcountAnalyticsSection'))

const roleNames = (employee: Employee) =>
  (employee.user.userRoles ?? []).map((grant) => grant.role.name).join(', ')

const PAGE_SIZE = 30

const STATUSES = ['ACTIVE', 'INACTIVE', 'ON_LEAVE', 'TERMINATED']

const selectClass = `${filterFieldClass} min-w-[9.5rem] flex-1 sm:flex-none`

const employeeName = (employee: Employee) =>
  employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' ')

const formatStatusLabel = (status: string) =>
  status
    .toLowerCase()
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')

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

  const { data, isLoading, error, isPlaceholderData } = useQuery({
    queryKey: ['employees', page, filters],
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
  if (search) filterChips.push({ label: `Search: ${search}`, onRemove: () => updateSearch('') })
  if (employmentStatus) filterChips.push({ label: `Status: ${formatStatusLabel(employmentStatus)}`, onRemove: () => updateStatus('') })
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const rangeStart = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1
  const rangeEnd = Math.min(page * PAGE_SIZE, total)

  const items = data?.items ?? []

  return (
    <div className="space-y-4">
      <PageHeader
        title="Employees"
        subtitle={data ? `${total} ${total === 1 ? 'person' : 'people'}${hasFilters ? (total === 1 ? ' matches the current filters' : ' match the current filters') : ' in the directory'}` : 'Browse and manage employee profiles, roles and departments.'}
        actions={
          <>
            {hasPermission('employees:create') && (
              <Link
                to="/employees/new"
                className={buttonClass()}
              >
                <UserPlus size={16} />
                Add Employee
              </Link>
            )}
          </>
        }
      />

      <PendingBankChanges />

      <AnalyticsPanel title="Headcount analytics" hint="Joiners, leavers, attrition and the workforce mix">
        <HeadcountAnalyticsSection />
      </AnalyticsPanel>

      <FilterBar
        search={{ value: search, onChange: updateSearch, placeholder: 'Search by name, code or email...' }}
        onReset={resetFilters}
        hasFilters={hasFilters}
        chips={filterChips}
        compact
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

      <div className={tableFrameClass}>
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
          <ul className="divide-y divide-border-base xl:hidden">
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

          <div className={`hidden overflow-x-auto xl:block table-scroll transition-opacity ${isPlaceholderData ? tableBusyClass : ''}`} aria-busy={isPlaceholderData}>
            <table className={tableClass}>
              <thead className={theadClass}>
                <tr>
                  <th className={thClass}>Employee</th>
                  <th className={thClass}>Role</th>
                  <th className={thClass}>Department &amp; designation</th>
                  <th className={thClass}>Shift</th>
                  <th className={thClass}>Status</th>
                  <th className={`${thClass} text-right`}>Actions</th>
                </tr>
              </thead>
              <tbody className={tbodyClass}>
                {items.map((employee, index) => (
                  <tr key={employee.id} className={trClass}>
                    <td className={tdClass}>
                      <PersonCell
                        name={employeeName(employee)}
                        src={employeePhotoSrc(employee.id, employee.profilePhotoUrl)}
                        seed={index}
                        to={`/employees/${employee.id}`}
                        secondary={`${employee.employeeCode} · ${employee.user.email}`}
                      />
                    </td>
                    <td className={tdClass}>
                      {roleNames(employee) ? (
                        <span className="whitespace-nowrap text-on-surface">{roleNames(employee)}</span>
                      ) : (
                        <span className="text-xs text-on-surface-variant">No role</span>
                      )}
                    </td>
                    <td className={`${tdClass} whitespace-nowrap`}>
                      <span className="block text-on-surface">{employee.department?.name ?? '—'}</span>
                      <span className="block text-xs text-on-surface-variant">{employee.designation?.name ?? '—'}</span>
                    </td>
                    <td className={`${tdClass} whitespace-nowrap`}>
                      {employee.shift ? (
                        <>
                          <span className="block text-on-surface">{employee.shift.name}</span>
                          <span className="block text-xs tabular-nums text-on-surface-variant">
                            {timeOf(employee.shift.startTime)}–{timeOf(employee.shift.endTime)}
                            {employee.shift.isOvernight ? ' · overnight' : ''}
                          </span>
                        </>
                      ) : (
                        <span className="text-on-surface-variant">—</span>
                      )}
                    </td>
                    <td className={tdClass}>
                      <Badge status={employee.employmentStatus} dot={false} />
                    </td>
                    <td className={`${tdClass} text-right`}>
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

        <TableFooter
          total={total}
          rangeStart={rangeStart}
          rangeEnd={rangeEnd}
          noun="employees"
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
          compact
        />
      </div>
    </div>
  )
}

const EmployeesPage = () => (
  <RequirePermission permission="employees:read">
    <EmployeesPageContent />
  </RequirePermission>
)

export default EmployeesPage
