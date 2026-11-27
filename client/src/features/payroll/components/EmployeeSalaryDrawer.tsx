import {
  MONTHS,
  endSalary,
  fetchPayrollEmployee,
  formatInr,
  removeSalary,
  type PayrollEmployeeDetail,
} from '@/features/payroll/api/payroll'
import { AmountRow, dangerButtonClass, inputClass, primaryButtonClass } from '@/features/payroll/components/ui'
import { getApiErrorMessage, toastApiError } from '@/shared/api/client'
import Badge from '@/shared/components/ui/Badge'
import Drawer from '@/shared/components/ui/Drawer'
import { DetailRowsSkeleton } from '@/shared/components/ui/Skeleton'
import { ErrorState } from '@/shared/components/ui/States'
import { useAuth } from '@/shared/context/AuthContext'
import { useConfirm } from '@/shared/context/confirmContext'
import { formatDate } from '@/shared/utils/format'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { toast } from 'sonner'

export const EmployeeSalaryDrawer = ({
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
              <div className="space-y-2 rounded-surface border border-danger/20 bg-danger/5 p-3">
                <p className="text-sm text-on-surface">
                  Last day on payroll. They won&apos;t be included in runs after this date.
                </p>
                <div className="flex gap-2">
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className={inputClass}
                  />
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
                <div className="mt-2 space-y-1.5 rounded-surface border border-border-base bg-surface-container-lowest shadow-sm p-4">
                  <AmountRow label="Structure" value={current.salaryStructure.name} />
                  <AmountRow label="Monthly gross" value={formatInr(current.monthlyGross)} />
                  <AmountRow
                    label="Monthly CTC"
                    value={current.monthlyCtc !== null ? formatInr(current.monthlyCtc) : '—'}
                  />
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
                <ul className="mt-2 divide-y divide-border-base rounded-surface border border-border-base">
                  {data.salaryHistory.map((salary) => (
                    <li key={salary.id} className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm">
                      <div className={salary.isActive ? '' : 'opacity-50 line-through'}>
                        <p className="font-mono font-semibold text-on-surface">
                          {formatInr(salary.monthlyGross)} · {salary.salaryStructure.name}
                        </p>
                        <p className="text-xs text-on-surface-variant">
                          {formatDate(salary.effectiveFrom)} –{' '}
                          {salary.effectiveTo ? formatDate(salary.effectiveTo) : 'Present'}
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
                              message:
                                'Only revisions that payroll has not been run on can be removed. The previous salary continues.',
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
                <ul className="mt-2 divide-y divide-border-base rounded-surface border border-border-base">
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
