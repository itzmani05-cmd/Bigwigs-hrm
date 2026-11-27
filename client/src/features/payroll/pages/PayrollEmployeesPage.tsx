import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { Download, Plus } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import RequirePermission from '@/features/layout/components/RequirePermission'
import PayrollFilterBar, { payrollSelectClass } from '@/features/payroll/components/PayrollFilterBar'
import PayrollPageHeader from '@/features/payroll/components/PayrollPageHeader'
import { EmployeeCell, primaryButtonClass, secondaryButtonClass } from '@/features/payroll/components/ui'
import { PAGE_SIZE, pageRange, useDebounced } from '@/features/payroll/utils/payrollHelpers'
import Badge from '@/shared/components/ui/Badge'
import { Card } from '@/shared/components/ui/Card'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'
import PageSummary from '@/shared/components/ui/PageSummary'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import TableFooter from '@/shared/components/ui/TableFooter'
import { useAuth } from '@/shared/context/AuthContext'
import { api, getApiErrorMessage } from '@/shared/api/client'
import { downloadCsv, fetchPayrollEmployees, formatInr, humanize } from '@/features/payroll/api/payroll'
import { AssignSalaryModal } from '@/features/payroll/components/AssignSalaryModal'
import { EmployeeSalaryDrawer } from '@/features/payroll/components/EmployeeSalaryDrawer'
import { STATUSES, type Department } from '@/features/payroll/utils/salaryForm'

const PayrollEmployeesPageContent = () => {
  const { hasPermission } = useAuth()
  const canManage = hasPermission('payroll:manage')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [departmentId, setDepartmentId] = useState('')
  const [params] = useSearchParams()
  const [inPayroll, setInPayroll] = useState(params.get('inPayroll') ?? '')
  const [page, setPage] = useState(1)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [assigning, setAssigning] = useState<Parameters<typeof AssignSalaryModal>[0]['employee'] | 'new' | undefined>()
  const debouncedSearch = useDebounced(search)
  const hasFilters = Boolean(search || status || departmentId || inPayroll)

  const { data, isLoading, error } = useQuery({
    queryKey: ['payroll', 'employees', { search: debouncedSearch, status, departmentId, inPayroll, page }],
    queryFn: () =>
      fetchPayrollEmployees({
        search: debouncedSearch || undefined,
        status: status || undefined,
        departmentId: departmentId || undefined,
        inPayroll: inPayroll || undefined,
        page,
        limit: PAGE_SIZE,
      }),
    placeholderData: keepPreviousData,
  })
  const { data: departments } = useQuery({
    queryKey: ['departments'],
    queryFn: async () => (await api.get<Department[]>('/departments')).data,
  })

  const items = data?.items ?? []
  const stats = data?.stats
  const total = data?.total ?? 0
  const { rangeStart, rangeEnd, totalPages } = pageRange(page, PAGE_SIZE, total)
  const resetPage =
    <T,>(setter: (v: T) => void) =>
    (v: T) => {
      setter(v)
      setPage(1)
    }

  const exportCsv = () =>
    downloadCsv(
      'payroll-employees.csv',
      [
        'Employee Code',
        'Name',
        'Email',
        'Department',
        'Shift',
        'Designation',
        'Status',
        'Structure',
        'Monthly Gross',
        'Effective From',
      ],
      items.map((e) => [
        e.employeeCode,
        e.name,
        e.email,
        e.department?.name ?? '',
        e.shift?.name ?? '',
        e.designation?.name ?? '',
        e.employmentStatus,
        e.salary?.salaryStructure.name ?? '',
        e.grossSalary,
        e.salary?.effectiveFrom ?? '',
      ]),
    )

  return (
    <div className="space-y-6">
      <PayrollPageHeader
        trail={['Employees']}
        title="Employees"
        subtitle="Manage employee salaries and who is included in payroll."
        actions={
          <>
            <button type="button" onClick={exportCsv} disabled={items.length === 0} className={secondaryButtonClass}>
              <Download size={16} />
              Export
            </button>
            {canManage && (
              <button type="button" onClick={() => setAssigning('new')} className={primaryButtonClass}>
                <Plus size={16} />
                Add Employee to Payroll
              </button>
            )}
          </>
        }
      />

      <PageSummary
        className="-mt-3"
        items={[
          { label: 'without a salary, so left out of payroll runs', value: stats?.notInPayroll ?? 0, alert: true },
        ]}
      />

      <PayrollFilterBar
        searchValue={search}
        onSearchChange={resetPage(setSearch)}
        searchPlaceholder="Search employees..."
        onReset={() => {
          setSearch('')
          setStatus('')
          setDepartmentId('')
          setInPayroll('')
          setPage(1)
        }}
        hasFilters={hasFilters}
      >
        <select
          value={inPayroll}
          onChange={(e) => resetPage(setInPayroll)(e.target.value)}
          className={payrollSelectClass}
        >
          <option value="">Everyone</option>
          <option value="true">In payroll</option>
          <option value="false">Not in payroll</option>
        </select>
        <select value={status} onChange={(e) => resetPage(setStatus)(e.target.value)} className={payrollSelectClass}>
          <option value="">All Statuses</option>
          {STATUSES.map((option) => (
            <option key={option} value={option}>
              {humanize(option)}
            </option>
          ))}
        </select>
        <select
          value={departmentId}
          onChange={(e) => resetPage(setDepartmentId)(e.target.value)}
          className={payrollSelectClass}
        >
          <option value="">All Departments</option>
          {(departments ?? []).map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>
      </PayrollFilterBar>

      {error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load employees.')} />
      ) : (
        <Card className="p-0">
          {isLoading ? (
            <TableSkeleton columns={7} />
          ) : items.length === 0 ? (
            <EmptyState message="No employees match." hint="Try a different search, or clear the filters." />
          ) : (
            <div className="overflow-x-auto table-scroll">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border-base bg-surface-container-low text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                  <tr>
                    <th className="px-5 py-3">Employee</th>
                    <th className="px-5 py-3">Employee ID</th>
                    <th className="px-5 py-3">Department</th>
                    <th className="px-5 py-3">Employment Type</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Structure</th>
                    <th className="px-5 py-3">Gross Salary</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-base">
                  {items.map((employee, index) => (
                    <tr
                      key={employee.id}
                      onClick={() => setSelectedId(employee.id)}
                      className="cursor-pointer hover:bg-surface-container-low"
                    >
                      <td className="px-5 py-3">
                        <EmployeeCell name={employee.name} sub={employee.email} index={index} />
                      </td>
                      <td className="px-5 py-3 text-on-surface-variant font-mono">{employee.employeeCode}</td>
                      <td className="px-5 py-3 text-on-surface-variant">{employee.department?.name ?? '—'}</td>
                      <td className="px-5 py-3">
                        {employee.employmentType ? (
                          <Badge status={employee.employmentType} />
                        ) : (
                          <span className="text-on-surface-variant">—</span>
                        )}
                      </td>
                      <td className="px-5 py-3">
                        <Badge status={employee.employmentStatus} />
                      </td>
                      <td className="px-5 py-3 text-on-surface-variant">
                        {employee.salary?.salaryStructure.name ?? '—'}
                      </td>
                      <td className="px-5 py-3">
                        {employee.grossSalary !== null ? (
                          <span className="font-semibold text-on-surface">{formatInr(employee.grossSalary)}</span>
                        ) : (
                          <span className="text-xs text-on-surface-variant">Not in payroll</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <TableFooter
            total={total}
            rangeStart={rangeStart}
            rangeEnd={rangeEnd}
            noun="employees"
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </Card>
      )}

      {selectedId && (
        <EmployeeSalaryDrawer
          employeeId={selectedId}
          onClose={() => setSelectedId(null)}
          onRevise={(detail) => {
            const latest = detail.salaryHistory.find((s) => s.isActive)
            setAssigning({
              id: detail.id,
              name: detail.name,
              currentStructureId: latest?.salaryStructure.id,
              currentGross: latest?.monthlyGross,
              joiningDate: detail.joiningDate,
            })
          }}
        />
      )}
      {assigning !== undefined && (
        <AssignSalaryModal employee={assigning === 'new' ? null : assigning} onClose={() => setAssigning(undefined)} />
      )}
    </div>
  )
}

const PayrollEmployeesPage = () => (
  <RequirePermission permission="payroll:read">
    <PayrollEmployeesPageContent />
  </RequirePermission>
)

export default PayrollEmployeesPage
