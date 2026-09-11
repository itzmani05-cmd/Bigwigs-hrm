import { useQuery } from '@tanstack/react-query'
import { Plus, Search } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import RequirePermission from '../../components/layout/RequirePermission'
import Badge from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import { EmptyState, ErrorState, Spinner } from '../../components/ui/States'
import { useAuth } from '../../context/AuthContext'
import { api, getApiErrorMessage } from '../../lib/api'
import type { Employee, PaginatedResult } from '../../types/api'

const employeeName = (employee: Employee) =>
  employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' ')

const EmployeesPageContent = () => {
  const { hasPermission } = useAuth()
  const [search, setSearch] = useState('')

  const { data, isLoading, error } = useQuery({
    queryKey: ['employees', search],
    queryFn: async () => {
      const { data } = await api.get<PaginatedResult<Employee>>('/employees', {
        params: { search: search || undefined, limit: 50 },
      })
      return data
    },
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-on-surface">Employees</h1>
          <p className="text-sm text-on-surface-variant">Browse and manage employee profiles.</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
          <div className="relative w-full sm:w-72">
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name, code or email"
              className="w-full rounded-lg border border-border-base bg-surface-container-lowest py-2 pl-9 pr-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
          {hasPermission('employees:create') && (
            <Link
              to="/employees/new"
              className="flex items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white transition hover:bg-primary-container"
            >
              <Plus size={16} />
              Add Employee
            </Link>
          )}
        </div>
      </div>

      <Card className="p-0">
        {isLoading ? (
          <Spinner label="Loading employees..." />
        ) : error ? (
          <ErrorState message={getApiErrorMessage(error, 'Could not load employees.')} />
        ) : !data || data.items.length === 0 ? (
          <EmptyState message="No employees found." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
                <tr>
                  <th className="px-5 py-3">Employee</th>
                  <th className="px-5 py-3">Department</th>
                  <th className="px-5 py-3">Designation</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-base">
                {data.items.map((employee) => (
                  <tr key={employee.id} className="hover:bg-surface-container-low">
                    <td className="px-5 py-3">
                      <Link
                        to={`/employees/${employee.id}`}
                        className="font-semibold text-on-surface hover:text-primary hover:underline"
                      >
                        {employeeName(employee)}
                      </Link>
                      <p className="text-xs text-on-surface-variant">
                        {employee.employeeCode} · {employee.user.email}
                      </p>
                    </td>
                    <td className="px-5 py-3 text-on-surface-variant">{employee.department?.name ?? '—'}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{employee.designation?.name ?? '—'}</td>
                    <td className="px-5 py-3">
                      <Badge status={employee.employmentStatus} />
                    </td>
                    <td className="px-5 py-3 text-on-surface-variant">
                      {new Date(employee.joiningDate).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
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
