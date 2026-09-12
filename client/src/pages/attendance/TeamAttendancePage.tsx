import { useQuery } from '@tanstack/react-query'
import { addMonths, format, subMonths } from 'date-fns'
import { useState } from 'react'
import RequirePermission from '../../components/layout/RequirePermission'
import Badge from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import { EmptyState, ErrorState, Spinner } from '../../components/ui/States'
import { api, getApiErrorMessage } from '../../lib/api'
import { fetchTeamAttendance } from '../../lib/attendanceQueries'
import { formatMinutes } from '../../lib/duration'
import type { Department, Employee, PaginatedResult } from '../../types/api'

const PAGE_SIZE = 15

const STATUS_OPTIONS = [
  { value: '', label: 'All statuses' },
  { value: 'PRESENT', label: 'Present' },
  { value: 'LATE', label: 'Late' },
  { value: 'EARLY_CHECKOUT', label: 'Early checkout' },
  { value: 'ABSENT', label: 'Absent' },
]

const employeeName = (employee: { firstName: string; lastName: string | null; displayName?: string | null }) =>
  employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' ')

const TeamAttendancePageContent = () => {
  const [month, setMonth] = useState(() => new Date())
  const [page, setPage] = useState(1)
  const [status, setStatus] = useState('')
  const [departmentId, setDepartmentId] = useState('')
  const [employeeId, setEmployeeId] = useState('')

  const { data: departments } = useQuery({
    queryKey: ['departments'],
    queryFn: async () => (await api.get<Department[]>('/departments')).data,
  })

  const { data: employees } = useQuery({
    queryKey: ['employees', 'for-attendance-filter'],
    queryFn: async () => (await api.get<PaginatedResult<Employee>>('/employees', { params: { limit: 200 } })).data.items,
  })

  const { data, isLoading, error } = useQuery({
    queryKey: ['attendance', 'team', format(month, 'yyyy-MM'), page, status, departmentId, employeeId],
    queryFn: () =>
      fetchTeamAttendance({
        month,
        page,
        limit: PAGE_SIZE,
        status: status || undefined,
        departmentId: departmentId || undefined,
        employeeId: employeeId || undefined,
      }),
  })

  const totalPages = data ? Math.max(1, Math.ceil(data.total / PAGE_SIZE)) : 1
  const rangeStart = data && data.total > 0 ? (page - 1) * PAGE_SIZE + 1 : 0
  const rangeEnd = data ? Math.min(data.total, page * PAGE_SIZE) : 0

  const changeMonth = (direction: -1 | 1) => {
    setMonth((current) => (direction === 1 ? addMonths(current, 1) : subMonths(current, 1)))
    setPage(1)
  }

  const resetFilters = () => {
    setStatus('')
    setDepartmentId('')
    setEmployeeId('')
    setPage(1)
  }

  const hasFilters = Boolean(status || departmentId || employeeId)

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <span className="material-symbols-outlined text-[24px]">groups</span>
        </span>
        <div>
          <h2 className="text-page-title text-on-surface">Team Attendance</h2>
          <p className="text-sm text-on-surface-variant">Attendance records for every employee.</p>
        </div>
      </header>

      <Card>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center rounded-lg border border-border-base">
            <button
              type="button"
              onClick={() => changeMonth(-1)}
              aria-label="Previous month"
              className="flex h-9 w-9 items-center justify-center text-on-surface-variant transition-colors hover:bg-surface-container-low"
            >
              <span className="material-symbols-outlined text-[18px]">chevron_left</span>
            </button>
            <span className="flex items-center gap-1.5 px-2 text-sm font-semibold text-on-surface">
              {format(month, 'MMM yyyy')}
            </span>
            <button
              type="button"
              onClick={() => changeMonth(1)}
              aria-label="Next month"
              className="flex h-9 w-9 items-center justify-center text-on-surface-variant transition-colors hover:bg-surface-container-low"
            >
              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </button>
          </div>

          <select
            value={employeeId}
            onChange={(event) => {
              setEmployeeId(event.target.value)
              setPage(1)
            }}
            className="rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="">All employees</option>
            {employees?.map((employee) => (
              <option key={employee.id} value={employee.id}>
                {employeeName(employee)} ({employee.employeeCode})
              </option>
            ))}
          </select>

          <select
            value={departmentId}
            onChange={(event) => {
              setDepartmentId(event.target.value)
              setPage(1)
            }}
            className="rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="">All departments</option>
            {departments?.map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={(event) => {
              setStatus(event.target.value)
              setPage(1)
            }}
            className="rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option.label} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-sm font-semibold text-primary hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>
      </Card>

      <Card className="p-0">
        {isLoading ? (
          <Spinner label="Loading attendance..." />
        ) : error ? (
          <ErrorState message={getApiErrorMessage(error, 'Could not load attendance records.')} />
        ) : !data || data.items.length === 0 ? (
          <EmptyState message="No attendance records for this period." />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
                  <tr>
                    <th className="px-5 py-3">Employee</th>
                    <th className="px-5 py-3">Date</th>
                    <th className="px-5 py-3">Check In</th>
                    <th className="px-5 py-3">Check Out</th>
                    <th className="px-5 py-3">Worked</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-base">
                  {data.items.map((record) => (
                    <tr key={record.id} className="hover:bg-surface-container-low">
                      <td className="px-5 py-3">
                        {record.employee ? (
                          <>
                            <p className="font-semibold text-on-surface">{employeeName(record.employee)}</p>
                            <p className="text-xs text-on-surface-variant">{record.employee.employeeCode}</p>
                          </>
                        ) : (
                          '—'
                        )}
                      </td>
                      <td className="px-5 py-3 text-on-surface-variant">
                        {new Date(record.attendanceDate).toLocaleDateString(undefined, {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </td>
                      <td className="px-5 py-3 text-on-surface-variant">
                        {record.checkInAt
                          ? new Date(record.checkInAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                          : '—'}
                      </td>
                      <td className="px-5 py-3 text-on-surface-variant">
                        {record.checkOutAt
                          ? new Date(record.checkOutAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                          : '—'}
                      </td>
                      <td className="px-5 py-3 text-on-surface-variant">
                        {record.checkInAt ? formatMinutes(record.totalWorkMinutes) : '—'}
                      </td>
                      <td className="px-5 py-3">
                        <Badge status={record.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-base px-5 py-3 text-sm text-on-surface-variant">
              <span>
                Showing {rangeStart} to {rangeEnd} of {data.total} records
              </span>
              {totalPages > 1 && (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page <= 1}
                    aria-label="Previous page"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-base disabled:opacity-40"
                  >
                    <span className="material-symbols-outlined text-[16px]">chevron_left</span>
                  </button>
                  <span className="px-2 text-xs font-semibold text-on-surface">
                    {page} / {totalPages}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page >= totalPages}
                    aria-label="Next page"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-base disabled:opacity-40"
                  >
                    <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </Card>
    </div>
  )
}

const TeamAttendancePage = () => (
  <RequirePermission permission="attendance:read-all">
    <TeamAttendancePageContent />
  </RequirePermission>
)

export default TeamAttendancePage
