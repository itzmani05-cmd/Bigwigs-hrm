import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { FileText, Trash2 } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { toast } from 'sonner'
import { useAuth } from '@/shared/context/AuthContext'
import { useConfirm } from '@/shared/context/confirmContext'
import { getApiErrorMessage, toastApiError } from '@/shared/api/client'
import { formatDate } from '@/shared/utils/format'
import {
  ADJUSTMENT_TYPES,
  addAdjustment,
  failPayment,
  fetchRunItem,
  formatInr,
  holdItem,
  humanize,
  releaseItem,
  removeAdjustment,
  type AdjustmentInput,
  type ItemLine,
  type RunItemDetail,
  type RunStatus,
} from '@/features/payroll/api/payroll'
import Badge from '@/shared/components/ui/Badge'
import Drawer from '@/shared/components/ui/Drawer'
import { DetailRowsSkeleton } from '@/shared/components/ui/Skeleton'
import { ErrorState } from '@/shared/components/ui/States'
import { payrollSelectClass } from './PayrollFilterBar'
import { AmountRow, dangerButtonClass, Field, inputClass, primaryButtonClass, secondaryButtonClass } from './ui'
import { openPayslipPdf } from '@/features/payroll/utils/payslips'
import { parseAmount } from '@/features/payroll/utils/payrollHelpers'

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section>
    <h3 className="mb-2 text-body-semibold text-on-surface">{title}</h3>
    <div className="space-y-1.5 rounded-surface border border-border-base bg-surface-container-lowest shadow-sm p-4">
      {children}
    </div>
  </section>
)

const Lines = ({ lines, total, totalLabel }: { lines: ItemLine[]; total: number; totalLabel: string }) => (
  <>
    {lines.length === 0 ? (
      <p className="text-sm text-on-surface-variant">None</p>
    ) : (
      lines.map((line) => (
        <div key={line.id}>
          <AmountRow label={line.name} value={formatInr(line.amount)} />
          {line.description && <p className="text-xs text-on-surface-variant">{line.description}</p>}
        </div>
      ))
    )}
    <div className="border-t border-dashed border-border-base pt-1.5">
      <AmountRow label={totalLabel} value={formatInr(total)} strong />
    </div>
  </>
)

const AdjustmentForm = ({ onSubmit, pending }: { onSubmit: (input: AdjustmentInput) => void; pending: boolean }) => {
  const [type, setType] = useState<AdjustmentInput['type']>('BONUS')
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const [isEarning, setIsEarning] = useState(true)
  const [taxable, setTaxable] = useState(true)
  const value = parseAmount(amount)
  return (
    <div className="space-y-2 rounded-surface border border-border-base p-3">
      <div className="grid grid-cols-2 gap-2">
        <Field label="Type">
          <select
            value={type}
            onChange={(e) => {
              const next = e.target.value as AdjustmentInput['type']
              setType(next)
              const deduction = ['RECOVERY', 'ADVANCE', 'LOAN'].includes(next)
              setIsEarning(!deduction)
              setTaxable(!deduction)
            }}
            className={`${payrollSelectClass} w-full`}
          >
            {ADJUSTMENT_TYPES.map((t) => (
              <option key={t} value={t}>
                {humanize(t)}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Amount">
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={inputClass}
            inputMode="decimal"
          />
        </Field>
      </div>
      <Field label="Description">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputClass}
          placeholder="Festival bonus"
        />
      </Field>
      <div className="flex flex-wrap items-center gap-4 text-sm text-on-surface">
        <label className="flex items-center gap-2">
          <input type="radio" checked={isEarning} onChange={() => setIsEarning(true)} />
          Adds to pay
        </label>
        <label className="flex items-center gap-2">
          <input type="radio" checked={!isEarning} onChange={() => setIsEarning(false)} />
          Deducts from pay
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={taxable} onChange={(e) => setTaxable(e.target.checked)} />
          Taxable
        </label>
      </div>
      <div className="flex justify-end">
        <button
          type="button"
          disabled={pending || !name.trim() || !value || Number.isNaN(value)}
          onClick={() => onSubmit({ type, name: name.trim(), amount: value!, isEarning, taxable })}
          className={primaryButtonClass}
        >
          {pending ? 'Recalculating…' : 'Add adjustment'}
        </button>
      </div>
    </div>
  )
}

const PayrollItemDrawer = ({
  runId,
  runStatus,
  itemId,
  onClose,
  onItemReplaced,
}: {
  runId: string
  runStatus: RunStatus
  itemId: string
  onClose: () => void
  /** Adding/removing an adjustment recalculates the item, which gives it a new id. */
  onItemReplaced: (newId: string) => void
}) => {
  const { hasPermission } = useAuth()
  const canProcess = hasPermission('payroll:process')
  // Marking a payment failed sits with payroll approvers, like marking it paid.
  const canApprove = hasPermission('payroll:approve')
  // Printing a payslip for someone else needs the organisation-wide report permission.
  const canViewPayslips = hasPermission('payroll-reports:read-all')
  const confirm = useConfirm()
  const queryClient = useQueryClient()
  const [adding, setAdding] = useState(false)
  const [openingPdf, setOpeningPdf] = useState(false)
  const [failing, setFailing] = useState<{ paymentId: string; reason: string } | null>(null)

  const viewPdf = async (payrollItemId: string) => {
    setOpeningPdf(true)
    try {
      await openPayslipPdf(payrollItemId)
    } catch (error) {
      toastApiError(error, 'Could not open the payslip.')
    } finally {
      setOpeningPdf(false)
    }
  }

  const { data, isLoading, error } = useQuery({
    queryKey: ['payroll', 'run-item', runId, itemId],
    queryFn: () => fetchRunItem(runId, itemId),
  })

  const onUpdated = (item: RunItemDetail, message: string) => {
    queryClient.setQueryData(['payroll', 'run-item', runId, item.id], item)
    queryClient.invalidateQueries({ queryKey: ['payroll', 'run', runId] })
    queryClient.invalidateQueries({ queryKey: ['payroll', 'run-items', runId] })
    queryClient.invalidateQueries({ queryKey: ['payroll', 'runs'] })
    if (item.id !== itemId) onItemReplaced(item.id)
    toast.success(message)
  }
  const holdMutation = useMutation({
    mutationFn: () => (data?.status === 'HOLD' ? releaseItem(runId, itemId) : holdItem(runId, itemId)),
    onSuccess: (item) => onUpdated(item, item.status === 'HOLD' ? 'Salary put on hold' : 'Salary released'),
    onError: (err) => toastApiError(err, 'Could not update this employee.'),
  })
  const addMutation = useMutation({
    mutationFn: (input: AdjustmentInput) => addAdjustment(runId, itemId, input),
    onSuccess: (item) => {
      setAdding(false)
      onUpdated(item, 'Adjustment added')
    },
    onError: (err) => toastApiError(err, 'Could not add the adjustment.'),
  })
  const removeMutation = useMutation({
    mutationFn: (adjustmentId: string) => removeAdjustment(runId, itemId, adjustmentId),
    onSuccess: (item) => onUpdated(item, 'Adjustment removed'),
    onError: (err) => toastApiError(err, 'Could not remove the adjustment.'),
  })

  const failMutation = useMutation({
    mutationFn: ({ paymentId, reason }: { paymentId: string; reason: string }) => failPayment(runId, paymentId, reason),
    onSuccess: () => {
      setFailing(null)
      queryClient.invalidateQueries({ queryKey: ['payroll', 'run-item', runId, itemId] })
      queryClient.invalidateQueries({ queryKey: ['payroll', 'run', runId] })
      queryClient.invalidateQueries({ queryKey: ['payroll', 'run-items', runId] })
      queryClient.invalidateQueries({ queryKey: ['payroll', 'runs'] })
      toast.success('Payment marked as failed')
    },
    onError: (err) => toastApiError(err, 'Could not mark the payment as failed.'),
  })

  const submitFailure = async () => {
    if (!failing || !failing.reason.trim()) return
    const ok = await confirm({
      title: 'Mark this payment as failed?',
      message: 'It will be recorded as failed with your reason, and can be paid again with "Mark Payments Paid".',
      confirmLabel: 'Mark as Failed',
      tone: 'danger',
    })
    if (ok) failMutation.mutate({ paymentId: failing.paymentId, reason: failing.reason.trim() })
  }

  const canAdjust = canProcess && runStatus === 'CALCULATED'
  const canHold =
    canProcess &&
    (runStatus === 'CALCULATED' ||
      runStatus === 'APPROVED' ||
      (runStatus === 'FINALIZED' && data?.status === 'HOLD' && data.payments.length === 0))

  return (
    <Drawer
      title={data?.employee.name ?? 'Employee'}
      subtitle={
        data ? `${data.employee.employeeCode} · ${data.employee.department?.name ?? 'No department'}` : undefined
      }
      headerActions={data && <Badge status={data.status} />}
      onClose={onClose}
      widthClassName="max-w-lg"
      footer={
        canHold &&
        data && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => holdMutation.mutate()}
              disabled={holdMutation.isPending}
              className={secondaryButtonClass}
            >
              {data.status === 'HOLD'
                ? runStatus === 'FINALIZED'
                  ? 'Release & queue payment'
                  : 'Release salary'
                : 'Put salary on hold'}
            </button>
          </div>
        )
      }
    >
      {isLoading ? (
        <DetailRowsSkeleton />
      ) : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load this payslip.')} />
      ) : (
        data && (
          <div className="space-y-5">
            <div className="flex items-center justify-between rounded-surface border border-primary/20 bg-primary/5 px-4 py-3">
              <span className="text-sm font-semibold text-on-surface">Net salary</span>
              <span className="text-lg font-bold text-primary">{formatInr(data.totals.netSalary)}</span>
            </div>

            <Section title="Attendance">
              <AmountRow label="Paid days" value={`${data.attendance.paidDays} of ${data.attendance.calendarDays}`} />
              <AmountRow label="Working days" value={data.attendance.workingDays} />
              <AmountRow
                label="Present / Absent"
                value={`${data.attendance.presentDays} / ${data.attendance.absentDays}`}
              />
              <AmountRow
                label="Paid / Unpaid leave"
                value={`${data.attendance.paidLeaveDays} / ${data.attendance.unpaidLeaveDays}`}
              />
              {data.lop.days > 0 && (
                <details className="group mt-3 overflow-hidden rounded-surface border border-danger/30 bg-danger/5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3">
                    <span>
                      <span className="block text-sm font-semibold text-on-surface">Loss of pay</span>
                      <span className="block text-xs text-on-surface-variant">
                        {data.lop.days} {data.lop.days === 1 ? 'day' : 'days'} ·{' '}
                        <span className="group-open:hidden">Show dates</span>
                        <span className="hidden group-open:inline">Hide dates</span>
                      </span>
                    </span>
                    <span className="text-base font-bold text-danger-text">− {formatInr(data.lop.amount)}</span>
                  </summary>
                  <ul className="max-h-56 divide-y divide-danger/15 overflow-y-auto border-t border-danger/20 bg-surface-container-lowest">
                    {data.lop.entries.map((entry) => (
                      <li
                        key={`${entry.date}-${entry.source}`}
                        className="flex items-center justify-between gap-3 px-4 py-2 text-xs"
                      >
                        <span className="font-medium text-on-surface">{formatDate(entry.date)}</span>
                        <span className="flex items-center gap-2 text-on-surface-variant">
                          <span className="rounded-full bg-surface-container-high px-2 py-0.5">
                            {entry.reason ?? humanize(entry.source)}
                          </span>
                          <span className="w-10 text-right">{entry.days} day</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </details>
              )}
            </Section>

            <Section title="Earnings">
              <Lines lines={data.earnings} total={data.totals.totalEarnings} totalLabel="Total earnings" />
            </Section>
            <Section title="Deductions">
              <Lines lines={data.deductions} total={data.totals.totalDeductions} totalLabel="Total deductions" />
            </Section>

            <section>
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-body-semibold text-on-surface">Adjustments</h3>
                {canAdjust && !adding && (
                  <button
                    type="button"
                    onClick={() => setAdding(true)}
                    className="text-sm font-semibold text-primary hover:underline"
                  >
                    + Add
                  </button>
                )}
              </div>
              {adding && (
                <AdjustmentForm onSubmit={(input) => addMutation.mutate(input)} pending={addMutation.isPending} />
              )}
              {data.adjustments.length === 0 ? (
                !adding && (
                  <p className="text-sm text-on-surface-variant">No bonuses, arrears or recoveries this month.</p>
                )
              ) : (
                <ul className="mt-2 divide-y divide-border-base rounded-surface border border-border-base">
                  {data.adjustments.map((a) => (
                    <li key={a.id} className="flex items-center justify-between gap-2 px-4 py-2.5 text-sm">
                      <div>
                        <p className="font-semibold text-on-surface">{a.name}</p>
                        <p className="text-xs text-on-surface-variant">
                          {humanize(a.type)}
                          {a.taxable ? ' · taxable' : ''}
                        </p>
                      </div>
                      <span className="flex items-center gap-2">
                        <span className={`font-semibold ${a.isEarning ? 'text-success-text' : 'text-danger-text'}`}>
                          {a.isEarning ? '+' : '−'} {formatInr(a.amount)}
                        </span>
                        {canAdjust && (
                          <button
                            type="button"
                            disabled={removeMutation.isPending}
                            onClick={() => removeMutation.mutate(a.id)}
                            className="rounded-control p-1 text-on-surface-variant hover:bg-danger/10 hover:text-danger-text"
                            aria-label={`Remove ${a.name}`}
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {!canAdjust && canProcess && runStatus === 'APPROVED' && (
                <p className="mt-1 text-xs text-on-surface-variant">Reopen the run to change adjustments.</p>
              )}
            </section>

            <Section title="Employer contributions">
              <Lines
                lines={data.employerContributions}
                total={data.totals.totalEmployerContributions}
                totalLabel="Total"
              />
            </Section>

            {data.tds?.computation && (
              <Section title={`Income tax (${data.tds.financialYear})`}>
                <AmountRow label="Regime" value={humanize(data.tds.computation.regime)} />
                <AmountRow label="Projected annual income" value={formatInr(data.tds.computation.annualGross)} />
                <AmountRow
                  label="Exemptions + deductions"
                  value={formatInr(data.tds.computation.exemptions + data.tds.computation.deductions)}
                />
                <AmountRow label="Taxable income" value={formatInr(data.tds.computation.taxableIncome)} />
                <AmountRow label="Annual tax" value={formatInr(data.tds.computation.totalTax)} />
                <AmountRow label="TDS this month" value={formatInr(data.tds.amount)} strong />
              </Section>
            )}

            {(data.payments.length > 0 || data.payslip) && (
              <Section title="Payment">
                {data.payments.map((p) => (
                  <div key={p.id}>
                    <AmountRow label={humanize(p.method)} value={<Badge status={p.status} />} />
                    {p.transactionRef && <p className="text-xs text-on-surface-variant">Ref {p.transactionRef}</p>}
                    {p.failureReason && <p className="text-xs text-danger-text">{p.failureReason}</p>}
                    {/* Only a payment still waiting can fail; paid and reversed ones are settled. */}
                    {canApprove &&
                      (p.status === 'PENDING' || p.status === 'PROCESSING') &&
                      failing?.paymentId !== p.id && (
                        <button
                          type="button"
                          onClick={() => setFailing({ paymentId: p.id, reason: '' })}
                          className="mt-1 text-xs font-semibold text-danger-text hover:underline"
                        >
                          Mark as failed
                        </button>
                      )}
                    {failing?.paymentId === p.id && (
                      <form
                        className="mt-2 space-y-2"
                        onSubmit={(event) => {
                          event.preventDefault()
                          void submitFailure()
                        }}
                      >
                        <Field label="Reason for failure">
                          <input
                            autoFocus
                            required
                            maxLength={500}
                            value={failing.reason}
                            onChange={(event) => setFailing({ ...failing, reason: event.target.value })}
                            placeholder="e.g. Bank rejected — invalid account number"
                            className={inputClass}
                          />
                        </Field>
                        <div className="flex justify-end gap-2">
                          <button type="button" onClick={() => setFailing(null)} className={secondaryButtonClass}>
                            Cancel
                          </button>
                          <button
                            type="submit"
                            disabled={!failing.reason.trim() || failMutation.isPending}
                            className={dangerButtonClass}
                          >
                            {failMutation.isPending ? 'Saving...' : 'Mark as Failed'}
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                ))}
                {data.payslip && (
                  <AmountRow
                    label={`Payslip ${data.payslip.payslipNumber}`}
                    value={<Badge status={data.payslip.status} />}
                  />
                )}
                {data.payslip && canViewPayslips && (
                  <button
                    type="button"
                    disabled={openingPdf}
                    onClick={() => void viewPdf(data.id)}
                    className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline disabled:opacity-60"
                  >
                    <FileText size={14} />
                    {openingPdf ? 'Opening…' : 'View payslip PDF'}
                  </button>
                )}
              </Section>
            )}
          </div>
        )
      )}
    </Drawer>
  )
}

export default PayrollItemDrawer
