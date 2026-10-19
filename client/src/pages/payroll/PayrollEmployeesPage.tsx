import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Download, Plus, UserCheck, UserMinus, UserX, Users } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import RequirePermission from '../../components/layout/RequirePermission'
import PayrollFilterBar, { payrollSelectClass } from '../../components/payroll/PayrollFilterBar'
import PayrollPageHeader from '../../components/payroll/PayrollPageHeader'
import { AmountRow, dangerButtonClass, EmployeeCell, Field, inputClass, ModalActions, primaryButtonClass, secondaryButtonClass } from '../../components/payroll/ui'
import { PAGE_SIZE, pageRange, parseAmount, useDebounced } from '../../components/payroll/payrollHelpers'
import Badge from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import Drawer from '../../components/ui/Drawer'
import { Modal } from '../../components/ui/Modal'
import { DetailRowsSkeleton, TableSkeleton } from '../../components/ui/Skeleton'
import StatTile from '../../components/ui/StatTile'
import { EmptyState, ErrorState } from '../../components/ui/States'
import TableFooter from '../../components/ui/TableFooter'
import { useAuth } from '../../context/AuthContext'
import { useConfirm } from '../../context/confirmContext'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import { formatDate } from '../../lib/format'
import {
  assignSalary,
  downloadCsv,
  endSalary,
  fetchPayrollEmployee,
  fetchPayrollEmployees,
  fetchStructures,
  formatInr,
  humanize,
  MONTHS,
  removeSalary,
  type PayrollEmployeeDetail,
} from '../../lib/payrollApi'

const STATUSES = ['ACTIVE', 'ON_LEAVE', 'INACTIVE', 'TERMINATED']

interface Department {
  id: string
  name: string
}

const firstOfNextMonth = () => {
  const d = new Date()
  const next = new Date(d.getFullYear(), d.getMonth() + 1, 1)
  return `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}-01`
}

/** Add to payroll (pick an employee) or revise a known employee's salary. */
const AssignSalaryModal = ({
  employee,
  onClose,
}: {
  employee: { id: string; name: string; currentStructureId?: string; currentGross?: number; joiningDate?: string } | null
  onClose: () => void
}) => {
  const queryClient = useQueryClient()
  const [employeeId, setEmployeeId] = useState(employee?.id ?? '')
  const [structureId, setStructureId] = useState(employee?.currentStructureId ?? '')
  const [gross, setGross] = useState(employee?.currentGross ? String(employee.currentGross) : '')
  const [ctc, setCtc] = useState('')
  const [effectiveFrom, setEffectiveFrom] = useState(employee?.currentGross ? firstOfNextMonth() : (employee?.joiningDate ?? ''))
  const [reason, setReason] = useState('')

  const { data: candidates } = useQuery({
    queryKey: ['payroll', 'employees', 'not-in-payroll'],
    queryFn: () => fetchPayrollEmployees({ inPayroll: 'false', limit: 100 }),
    enabled: !employee,
  })
  const { data: structures } = useQuery({
    queryKey: ['payroll', 'structures', { status: 'ACTIVE', limit: 100 }],
    queryFn: () => fetchStructures({ status: 'ACTIVE', limit: 100 }),
  })
  const effectiveStructure = structureId || structures?.items[0]?.id || ''
  const grossValue = parseAmount(gross)
  const ctcValue = parseAmount(ctc)
  const valid =
    Boolean(employeeId && effectiveStructure && effectiveFrom) &&
    grossValue !== undefined &&
    !Number.isNaN(grossValue) &&
    !Number.isNaN(ctcValue)

  const mutation = useMutation({
    mutationFn: () =>
      assignSalary(employeeId, {
        salaryStructureId: effectiveStructure,
        monthlyGross: grossValue!,
        monthlyCtc: ctcValue,
        effectiveFrom,
        reason: reason.trim() || undefined,
      }),
    onSuccess: (detail) => {
      queryClient.invalidateQueries({ queryKey: ['payroll', 'employees'] })
      queryClient.setQueryData(['payroll', 'employee', employeeId], detail)
      queryClient.invalidateQueries({ queryKey: ['payroll', 'structures'] })
      toast.success(employee?.currentGross ? 'Salary revised' : 'Employee added to payroll')
      onClose()
    },
    onError: (error) => toastApiError(error, 'Could not save the salary.'),
  })

  return (
    <Modal
      title={employee?.currentGross ? `Revise salary — ${employee.name}` : 'Add Employee to Payroll'}
      subtitle={
        employee?.currentGross
          ? 'Revisions take effect from the 1st of a month; the current salary ends the day before.'
          : 'Pick a salary structure and monthly gross. Days before the start date are not paid.'
      }
      onClose={onClose}
    >
      <div className="space-y-3">
        {!employee && (
          <Field label="Employee">
            <select value={employeeId} onChange={(e) => setEmployeeId(e.target.value)} className={`${payrollSelectClass} w-full`}>
              <option value="">Select an employee…</option>
              {(candidates?.items ?? []).map((e) => (
                <option key={e.id} value={e.id}>
                  {e.name} ({e.employeeCode})
                </option>
              ))}
            </select>
          </Field>
        )}
        <Field label="Salary structure">
          <select value={effectiveStructure} onChange={(e) => setStructureId(e.target.value)} className={`${payrollSelectClass} w-full`}>
            {(structures?.items ?? []).length === 0 && <option value="">No active structures — create one first</option>}
            {(structures?.items ?? []).map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.code})
              </option>
            ))}
          </select>
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Monthly gross">
            <input value={gross} onChange={(e) => setGross(e.target.value)} className={inputClass} inputMode="decimal" placeholder="50000" />
          </Field>
          <Field label="Monthly CTC (optional)" hint="Defaults to gross + employer components">
            <input value={ctc} onChange={(e) => setCtc(e.target.value)} className={inputClass} inputMode="decimal" />
          </Field>
        </div>
        <Field label="Effective from">
          <input type="date" value={effectiveFrom} onChange={(e) => setEffectiveFrom(e.target.value)} className={inputClass} />
        </Field>
        <Field label="Reason (optional)">
          <input value={reason} onChange={(e) => setReason(e.target.value)} className={inputClass} placeholder="Annual appraisal" />
        </Field>
      </div>
      <ModalActions
        onCancel={onClose}
        onSubmit={() => mutation.mutate()}
        submitLabel={employee?.currentGross ? 'Revise Salary' : 'Add to Payroll'}
        pending={mutation.isPending}
        disabled={!valid}
      />
    </Modal>
  )
}

const EmployeeSalaryDrawer = ({
  employeeId,
  onClose,
  onRevise,
}: {
  employeeId: string
  onClose: () => void
  onRevise: (detail: PayrollEmployeeDetail) => void
}) => {
  const { hasPermission } = useAuth()
  const canManage = hasPermission('payroll:manage')
  const queryClient = useQueryClient()
  const confirm = useConfirm()
  const [ending, setEnding] = useState(false)
  const [endDate, setEndDate] = useState('')

  const { data, isLoading, error } = useQuery({
    queryKey: ['payroll', 'employee', employeeId],
    queryFn: () => fetchPayrollEmployee(employeeId),
  })

  const onChanged = (detail: PayrollEmployeeDetail, message: string) => {
    queryClient.setQueryData(['payroll', 'employee', employeeId], detail)
    queryClient.invalidateQueries({ queryKey: ['payroll', 'employees'] })
    toast.success(message)
  }
  const endMutation = useMutation({
    mutationFn: () => endSalary(employeeId, { effectiveTo: endDate }),
    onSuccess: (detail) => {
      onChanged(detail, 'Salary end date set')
      setEnding(false)
    },
    onError: (err) => toastApiError(err, 'Could not end the salary.'),
  })
  const removeMutation = useMutation({
    mutationFn: (salaryId: string) => removeSalary(employeeId, salaryId),
    onSuccess: (detail) => onChanged(detail, 'Salary revision removed'),
    onError: (err) => toastApiError(err, 'Could not remove the revision.'),
  })

  const current = data?.currentSalary
  const latest = data?.salaryHistory.find((s) => s.isActive)
  return (
    <Drawer
      title={data?.name ?? 'Employee'}
      subtitle={data ? `${data.employeeCode} · ${data.designation?.name ?? 'No designation'}` : undefined}
      onClose={onClose}
      widthClassName="max-w-lg"
      footer={
        canManage &&
        data && (
          <div className="flex flex-wrap justify-end gap-2">
            {latest && !latest.effectiveTo && (
              <button type="button" onClick={() => setEnding((v) => !v)} className={dangerButtonClass}>
                End salary
              </button>
            )}
            <button type="button" onClick={() => onRevise(data)} className={primaryButtonClass}>
              {latest ? 'Revise salary' : 'Add to payroll'}
            </button>
          </div>
        )
      }
    >
      {isLoading ? (
        <DetailRowsSkeleton />
      ) : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load this employee.')} />
      ) : (
        data && (
          <div className="space-y-5">
            {ending && (
              <div className="space-y-2 rounded-xl border border-danger/20 bg-danger/5 p-3">
                <p className="text-sm text-on-surface">
                  Last day on payroll. They won&apos;t be included in runs after this date.
                </p>
                <div className="flex gap-2">
                  <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className={inputClass} />
                  <button
                    type="button"
                    disabled={!endDate || endMutation.isPending}
                    onClick={() => endMutation.mutate()}
                    className={dangerButtonClass}
                  >
                    Confirm
                  </button>
                </div>
              </div>
            )}

            <section>
              <h3 className="text-body-semibold text-on-surface">Current salary</h3>
              {current ? (
                <div className="mt-2 space-y-1.5 rounded-xl border border-border-base bg-surface-container-lowest p-4">
                  <AmountRow label="Structure" value={current.salaryStructure.name} />
                  <AmountRow label="Monthly gross" value={formatInr(current.monthlyGross)} />
                  <AmountRow label="Monthly CTC" value={current.monthlyCtc !== null ? formatInr(current.monthlyCtc) : '—'} />
                  <AmountRow label="Since" value={formatDate(current.effectiveFrom)} />
                  {current.breakdown && (
                    <div className="mt-2 space-y-1.5 border-t border-dashed border-border-base pt-2">
                      {current.breakdown.lines.map((line) => (
                        <AmountRow key={line.componentId} label={line.name} value={formatInr(line.amount)} />
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <p className="mt-2 text-sm text-on-surface-variant">
                  {latest ? `Next salary starts ${formatDate(latest.effectiveFrom)}.` : 'Not on payroll yet.'}
                </p>
              )}
            </section>

            <section>
              <h3 className="text-body-semibold text-on-surface">Salary history</h3>
              {data.salaryHistory.length === 0 ? (
                <p className="mt-2 text-sm text-on-surface-variant">No salaries recorded.</p>
              ) : (
                <ul className="mt-2 divide-y divide-border-base rounded-xl border border-border-base">
                  {data.salaryHistory.map((salary) => (
                    <li key={salary.id} className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm">
                      <div className={salary.isActive ? '' : 'opacity-50 line-through'}>
                        <p className="font-semibold text-on-surface">
                          {formatInr(salary.monthlyGross)} · {salary.salaryStructure.name}
                        </p>
                        <p className="text-xs text-on-surface-variant">
                          {formatDate(salary.effectiveFrom)} – {salary.effectiveTo ? formatDate(salary.effectiveTo) : 'Present'}
                          {salary.reason ? ` · ${salary.reason}` : ''}
                        </p>
                      </div>
                      {canManage && salary.isActive && salary.id === latest?.id && (
                        <button
                          type="button"
                          className="text-xs font-semibold text-danger-text hover:underline"
                          onClick={async () => {
                            const ok = await confirm({
                              title: 'Remove this salary revision?',
                              message: 'Only revisions that payroll has not been run on can be removed. The previous salary continues.',
                              confirmLabel: 'Remove',
                              tone: 'danger',
                            })
                            if (ok) removeMutation.mutate(salary.id)
                          }}
                        >
                          Remove
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section>
              <h3 className="text-body-semibold text-on-surface">Recent payroll</h3>
              {data.recentPayroll.length === 0 ? (
                <p className="mt-2 text-sm text-on-surface-variant">No payroll runs yet.</p>
              ) : (
                <ul className="mt-2 divide-y divide-border-base rounded-xl border border-border-base">
                  {data.recentPayroll.map((row) => (
                    <li key={row.payrollItemId} className="flex items-center justify-between px-4 py-2.5 text-sm">
                      <span className="text-on-surface">
                        {MONTHS[row.payrollMonth - 1]} {row.payrollYear}
                      </span>
                      <span className="flex items-center gap-2">
                        <span className="font-semibold text-on-surface">{formatInr(row.netSalary)}</span>
                        <Badge status={row.runStatus} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        )
      )}
    </Drawer>
  )
}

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
  const pct = (n: number) => (stats?.total ? `${((n / stats.total) * 100).toFixed(1)}%` : '0%')
  const resetPage = <T,>(setter: (v: T) => void) => (v: T) => {
    setter(v)
    setPage(1)
  }

  const exportCsv = () =>
    downloadCsv(
      'payroll-employees.csv',
      ['Employee Code', 'Name', 'Email', 'Department', 'Designation', 'Status', 'Structure', 'Monthly Gross', 'Effective From'],
      items.map((e) => [
        e.employeeCode,
        e.name,
        e.email,
        e.department?.name ?? '',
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

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile icon={Users} tone="primary" label="In Payroll" value={`${stats?.inPayroll ?? 0}`} sublabel={`${stats?.notInPayroll ?? 0} without a salary`} loading={isLoading} />
        <StatTile icon={UserCheck} tone="success" label="Active" value={`${stats?.active ?? 0}`} sublabel={pct(stats?.active ?? 0)} loading={isLoading} />
        <StatTile icon={UserMinus} tone="warning" label="On Leave" value={`${stats?.onLeave ?? 0}`} sublabel={pct(stats?.onLeave ?? 0)} loading={isLoading} />
        <StatTile icon={UserX} tone="danger" label="Inactive" value={`${stats?.inactive ?? 0}`} sublabel={pct(stats?.inactive ?? 0)} loading={isLoading} />
      </div>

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
        <select value={inPayroll} onChange={(e) => resetPage(setInPayroll)(e.target.value)} className={payrollSelectClass}>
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
        <select value={departmentId} onChange={(e) => resetPage(setDepartmentId)(e.target.value)} className={payrollSelectClass}>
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
            <EmptyState message="No employees match your search or filters." />
          ) : (
            <div className="overflow-x-auto table-scroll">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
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
                      <td className="px-5 py-3 text-on-surface-variant">{employee.employeeCode}</td>
                      <td className="px-5 py-3 text-on-surface-variant">{employee.department?.name ?? '—'}</td>
                      <td className="px-5 py-3">
                        {employee.employmentType ? <Badge status={employee.employmentType} /> : <span className="text-on-surface-variant">—</span>}
                      </td>
                      <td className="px-5 py-3"><Badge status={employee.employmentStatus} /></td>
                      <td className="px-5 py-3 text-on-surface-variant">{employee.salary?.salaryStructure.name ?? '—'}</td>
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
