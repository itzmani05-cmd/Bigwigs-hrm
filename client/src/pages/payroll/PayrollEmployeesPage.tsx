import { Download, Plus, UserCheck, UserMinus, UserX, Users } from 'lucide-react'
import { MoreHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'
import Badge from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import PayrollFilterBar, { payrollSelectClass } from '../../components/payroll/PayrollFilterBar'
import PayrollPageHeader from '../../components/payroll/PayrollPageHeader'
import StatTile from '../../components/ui/StatTile'
import { EmptyState } from '../../components/ui/States'
import { avatarPalette, formatInr, initials, mockPayrollEmployees } from '../../lib/payrollMockData'

const DEPARTMENTS = Array.from(new Set(mockPayrollEmployees.map((e) => e.department)))
const STATUSES = ['ACTIVE', 'ON_LEAVE', 'INACTIVE']

const PayrollEmployeesPage = () => {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [department, setDepartment] = useState('')
  const hasFilters = Boolean(search || status || department)

  const filtered = useMemo(
    () =>
      mockPayrollEmployees.filter((employee) => {
        const matchesSearch = search
          ? `${employee.name} ${employee.employeeId} ${employee.email}`.toLowerCase().includes(search.toLowerCase())
          : true
        const matchesStatus = status ? employee.status === status : true
        const matchesDept = department ? employee.department === department : true
        return matchesSearch && matchesStatus && matchesDept
      }),
    [search, status, department],
  )

  const active = mockPayrollEmployees.filter((e) => e.status === 'ACTIVE').length
  const onLeave = mockPayrollEmployees.filter((e) => e.status === 'ON_LEAVE').length
  const inactive = mockPayrollEmployees.filter((e) => e.status === 'INACTIVE').length
  const pct = (n: number) => `${((n / mockPayrollEmployees.length) * 100).toFixed(1)}%`

  return (
    <div className="space-y-6">
      <PayrollPageHeader
        trail={['Employees']}
        title="Employees"
        subtitle="Manage employee payroll details, salary structures, and payment information."
        actions={
          <>
            <button
              type="button"
              className="flex items-center gap-1.5 rounded-lg border border-border-base bg-surface-container-lowest px-3.5 py-2 text-sm font-semibold text-on-surface"
            >
              <Download size={16} />
              Export
            </button>
            <button
              type="button"
              className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
            >
              <Plus size={16} />
              Add Employee to Payroll
            </button>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile icon={Users} tone="primary" label="Total Employees" value={`${mockPayrollEmployees.length}`} sublabel="In payroll" />
        <StatTile icon={UserCheck} tone="success" label="Active" value={`${active}`} sublabel={pct(active)} />
        <StatTile icon={UserMinus} tone="warning" label="On Leave" value={`${onLeave}`} sublabel={pct(onLeave)} />
        <StatTile icon={UserX} tone="danger" label="Inactive" value={`${inactive}`} sublabel={pct(inactive)} />
      </div>

      <PayrollFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search employees..."
        onReset={() => {
          setSearch('')
          setStatus('')
          setDepartment('')
        }}
        hasFilters={hasFilters}
      >
        <select value={status} onChange={(event) => setStatus(event.target.value)} className={payrollSelectClass}>
          <option value="">All Statuses</option>
          {STATUSES.map((option) => (
            <option key={option} value={option}>
              {option.replace(/_/g, ' ')}
            </option>
          ))}
        </select>
        <select value={department} onChange={(event) => setDepartment(event.target.value)} className={payrollSelectClass}>
          <option value="">All Departments</option>
          {DEPARTMENTS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </PayrollFilterBar>

      <Card className="p-0">
        {filtered.length === 0 ? (
          <EmptyState message="No employees match your search or filters." />
        ) : (
          <div className="overflow-x-auto table-scroll">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
                <tr>
                  <th className="px-5 py-3">Employee</th>
                  <th className="px-5 py-3">Employee ID</th>
                  <th className="px-5 py-3">Department</th>
                  <th className="px-5 py-3">Designation</th>
                  <th className="px-5 py-3">Employment Type</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Gross Salary</th>
                  <th className="px-5 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-border-base">
                {filtered.map((employee, index) => (
                  <tr key={employee.employeeId} className="hover:bg-surface-container-low">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${avatarPalette[index % avatarPalette.length]}`}
                        >
                          {initials(employee.name)}
                        </span>
                        <div className="min-w-0">
                          <p className="font-semibold text-on-surface">{employee.name}</p>
                          <p className="truncate text-xs text-on-surface-variant">{employee.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-on-surface-variant">{employee.employeeId}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{employee.department}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{employee.designation}</td>
                    <td className="px-5 py-3">
                      <Badge status={employee.employmentType} />
                    </td>
                    <td className="px-5 py-3">
                      <Badge status={employee.status} />
                    </td>
                    <td className="px-5 py-3 text-on-surface-variant">{formatInr(employee.grossSalary)}</td>
                    <td className="px-5 py-3 text-right">
                      <button type="button" className="text-on-surface-variant hover:text-on-surface" aria-label="Row actions">
                        <MoreHorizontal size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="border-t border-border-base px-5 py-3 text-caption text-on-surface-variant">
          Showing 1 to {filtered.length} of {mockPayrollEmployees.length} employees
        </div>
      </Card>
    </div>
  )
}

export default PayrollEmployeesPage
