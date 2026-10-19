import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { AlertTriangle, Banknote, Calculator, CheckCircle2, FileCheck2, IndianRupee, Lock, RotateCcw, Send, Trash2, Users, XCircle } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import RequirePermission from '../../components/layout/RequirePermission'
import PayrollFilterBar, { payrollSelectClass } from '../../components/payroll/PayrollFilterBar'
import PayrollItemDrawer from '../../components/payroll/PayrollItemDrawer'
import PayrollPageHeader from '../../components/payroll/PayrollPageHeader'
import { dangerButtonClass, EmployeeCell, primaryButtonClass, secondaryButtonClass } from '../../components/payroll/ui'
import { PAGE_SIZE, pageRange, useDebounced } from '../../components/payroll/payrollHelpers'
import Badge from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import { DetailPageSkeleton, TableSkeleton } from '../../components/ui/Skeleton'
import StatTile from '../../components/ui/StatTile'
import { EmptyState, ErrorState } from '../../components/ui/States'
import TableFooter from '../../components/ui/TableFooter'
import { useAuth } from '../../context/AuthContext'
import { useConfirm } from '../../context/confirmContext'
import { getApiErrorMessage, toastApiError } from '../../lib/api'
import { formatDate, formatDateTime } from '../../lib/format'
import {
  calculateRun,
  deleteRun,
  fetchRun,
  fetchRunItems,
  formatInr,
  humanize,
  LOP_METHOD_LABEL,
  markPaymentsPaid,
  publishPayslips,
  runAction,
  TIMELINE_LABEL,
  type RunDetail,
} from '../../lib/payrollApi'

const Timeline = ({ run }: { run: RunDetail }) => {
  const currentIndex = run.timeline.steps.indexOf(run.timeline.current)
  const done = run.timeline.current === 'COMPLETED'
  return (
    <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {run.timeline.steps.map((step, index) => {
        const state = done || index < currentIndex ? 'done' : index === currentIndex ? 'current' : 'upcoming'
        return (
          <li
            key={step}
            className={`rounded-xl border px-3 py-2.5 ${
              state === 'current'
                ? 'border-primary/40 bg-primary/5'
                : state === 'done'
                  ? 'border-success/30 bg-success/5'
                  : 'border-border-base'
            }`}
          >
            <p className="flex items-center gap-1.5 text-sm font-semibold text-on-surface">
              {state === 'done' && <CheckCircle2 size={14} className="text-success-text" />}
              {TIMELINE_LABEL[step]?.label ?? step}
            </p>
            <p className="text-xs text-on-surface-variant">{TIMELINE_LABEL[step]?.description}</p>
          </li>
        )
      })}
    </ol>
  )
}

const PayrollRunDetailContent = ({ runId }: { runId: string }) => {
  const { hasPermission } = useAuth()
  const canProcess = hasPermission('payroll:process')
  const canApprove = hasPermission('payroll:approve')
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const confirm = useConfirm()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const [selectedItem, setSelectedItem] = useState<string | null>(null)
  const debouncedSearch = useDebounced(search)

  const runQuery = useQuery({ queryKey: ['payroll', 'run', runId], queryFn: () => fetchRun(runId) })
  const itemsQuery = useQuery({
    queryKey: ['payroll', 'run-items', runId, { search: debouncedSearch, status, page }],
    queryFn: () => fetchRunItems(runId, { search: debouncedSearch || undefined, status: status || undefined, page, limit: PAGE_SIZE }),
    placeholderData: keepPreviousData,
  })

  const refresh = (run?: RunDetail) => {
    if (run) queryClient.setQueryData(['payroll', 'run', runId], run)
    queryClient.invalidateQueries({ queryKey: ['payroll', 'run', runId] })
    queryClient.invalidateQueries({ queryKey: ['payroll', 'run-items', runId] })
    queryClient.invalidateQueries({ queryKey: ['payroll', 'run-item', runId] })
    queryClient.invalidateQueries({ queryKey: ['payroll', 'runs'] })
    queryClient.invalidateQueries({ queryKey: ['payroll', 'overview'] })
  }

  const calculateMutation = useMutation({
    mutationFn: () => calculateRun(runId),
    onSuccess: ({ run, calculated, skipped }) => {
      refresh(run)
      if (skipped.length) {
        toast.warning(`Calculated ${calculated} employee(s). Skipped ${skipped.length}: ${skipped.map((s) => `${s.name} (${s.reason})`).join('; ')}`)
      } else {
        toast.success(`Calculated payroll for ${calculated} employee(s)`)
      }
    },
    onError: (err) => toastApiError(err, 'Could not calculate payroll.'),
  })
  const actionMutation = useMutation({
    mutationFn: (action: 'approve' | 'reopen' | 'finalize' | 'cancel') => runAction(runId, action),
    onSuccess: (run, action) => {
      refresh(run)
      toast.success({ approve: 'Payroll approved', reopen: 'Payroll reopened', finalize: 'Payroll finalized', cancel: 'Payroll cancelled' }[action])
    },
    onError: (err) => toastApiError(err, 'Could not update the payroll run.'),
  })
  const payMutation = useMutation({
    mutationFn: () => markPaymentsPaid(runId),
    onSuccess: ({ updated, run }) => {
      refresh(run)
      toast.success(`Marked ${updated} payment(s) as paid`)
    },
    onError: (err) => toastApiError(err, 'Could not mark payments as paid.'),
  })
  const publishMutation = useMutation({
    mutationFn: () => publishPayslips(runId),
    onSuccess: ({ published, run }) => {
      refresh(run)
      toast.success(`Published ${published} payslip(s) to employees`)
    },
    onError: (err) => toastApiError(err, 'Could not publish payslips.'),
  })
  const deleteMutation = useMutation({
    mutationFn: () => deleteRun(runId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payroll', 'runs'] })
      queryClient.invalidateQueries({ queryKey: ['payroll', 'overview'] })
      toast.success('Payroll run deleted')
      navigate('/payroll/runs')
    },
    onError: (err) => toastApiError(err, 'Could not delete the payroll run.'),
  })

  const busy =
    calculateMutation.isPending || actionMutation.isPending || payMutation.isPending || publishMutation.isPending || deleteMutation.isPending

  if (runQuery.isLoading) return <DetailPageSkeleton tiles={4} label="Loading payroll run" />
  if (runQuery.error || !runQuery.data) {
    return <ErrorState message={getApiErrorMessage(runQuery.error, 'Could not load this payroll run.')} />
  }
  const run = runQuery.data

  const confirmThen = async (options: Parameters<typeof confirm>[0], action: () => void) => {
    if (await confirm(options)) action()
  }

  const actions = (
    <>
      {canProcess && (run.status === 'DRAFT' || run.status === 'CALCULATED') && (
        <button type="button" disabled={busy} onClick={() => calculateMutation.mutate()} className={run.status === 'DRAFT' ? primaryButtonClass : secondaryButtonClass}>
          <Calculator size={16} />
          {calculateMutation.isPending ? 'Calculating…' : run.status === 'DRAFT' ? 'Calculate Payroll' : 'Recalculate'}
        </button>
      )}
      {canApprove && run.status === 'CALCULATED' && (
        <button type="button" disabled={busy || run.employees === 0} onClick={() => actionMutation.mutate('approve')} className={primaryButtonClass}>
          <CheckCircle2 size={16} />
          Approve
        </button>
      )}
      {canApprove && run.status === 'APPROVED' && (
        <>
          <button type="button" disabled={busy} onClick={() => actionMutation.mutate('reopen')} className={secondaryButtonClass}>
            <RotateCcw size={16} />
            Reopen
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() =>
              confirmThen(
                {
                  title: `Finalize ${run.label} payroll?`,
                  message: `This locks the run for good — amounts can no longer change. Payments and payslips are queued for ${run.employees - run.itemCounts.hold} employee(s)${run.itemCounts.hold ? `; ${run.itemCounts.hold} on hold are skipped until released` : ''}.`,
                  confirmLabel: 'Finalize',
                },
                () => actionMutation.mutate('finalize'),
              )
            }
            className={primaryButtonClass}
          >
            <Lock size={16} />
            Finalize
          </button>
        </>
      )}
      {canApprove && run.status === 'FINALIZED' && run.payments.pending + run.payments.failed > 0 && (
        <button
          type="button"
          disabled={busy}
          onClick={() =>
            confirmThen(
              {
                title: 'Mark all payments as paid?',
                message: `${run.payments.pending + run.payments.failed} payment(s) totalling ${formatInr(run.payments.pendingAmount)} will be marked paid.`,
                confirmLabel: 'Mark paid',
              },
              () => payMutation.mutate(),
            )
          }
          className={primaryButtonClass}
        >
          <Banknote size={16} />
          Mark Payments Paid
        </button>
      )}
      {canApprove && run.status === 'FINALIZED' && run.payslips.generated > 0 && (
        <button type="button" disabled={busy} onClick={() => publishMutation.mutate()} className={run.payments.pending ? secondaryButtonClass : primaryButtonClass}>
          <Send size={16} />
          Publish Payslips
        </button>
      )}
      {canProcess && ['DRAFT', 'CALCULATED', 'APPROVED'].includes(run.status) && (
        <button
          type="button"
          disabled={busy}
          onClick={() =>
            confirmThen(
              {
                title: `Cancel ${run.label} payroll?`,
                message: 'All calculated amounts and adjustments for this run are discarded. You can create the month again later.',
                confirmLabel: 'Cancel run',
                tone: 'danger',
              },
              () => actionMutation.mutate('cancel'),
            )
          }
          className={dangerButtonClass}
        >
          <XCircle size={16} />
          Cancel
        </button>
      )}
      {canProcess && (run.status === 'DRAFT' || run.status === 'CANCELLED') && (
        <button
          type="button"
          disabled={busy}
          onClick={() =>
            confirmThen({ title: `Delete ${run.label} payroll run?`, confirmLabel: 'Delete', tone: 'danger' }, () => deleteMutation.mutate())
          }
          className={dangerButtonClass}
        >
          <Trash2 size={16} />
          Delete
        </button>
      )}
    </>
  )

  const items = itemsQuery.data?.items ?? []
  const total = itemsQuery.data?.total ?? 0
  const { rangeStart, rangeEnd, totalPages } = pageRange(page, PAGE_SIZE, total)
  const missing = run.readiness?.missingSalary ?? []

  return (
    <div className="space-y-6">
      <PayrollPageHeader
        trail={['Payroll Runs', run.label]}
        title={`${run.label} Payroll`}
        subtitle={`${formatDate(run.periodStart)} – ${formatDate(run.periodEnd)} · LOP basis: ${LOP_METHOD_LABEL[run.lopCalculationMethod]}${run.payDate ? ` · Pay date ${formatDate(run.payDate)}` : ''}`}
        actions={actions}
      />
      <div className="flex items-center gap-2">
        <Badge status={run.status} />
        {run.statutoryRuleVersion && <span className="text-xs text-on-surface-variant">Rules: {run.statutoryRuleVersion}</span>}
      </div>

      <Card>
        <Timeline run={run} />
      </Card>

      {missing.length > 0 && (
        <div className="flex items-start gap-3 rounded-xl border border-warning/30 bg-warning/5 px-4 py-3 text-sm">
          <AlertTriangle size={18} className="mt-0.5 shrink-0 text-warning-text" />
          <div>
            <p className="font-semibold text-on-surface">
              {missing.length} active employee(s) have no salary and won&apos;t be paid in this run
            </p>
            <p className="text-on-surface-variant">
              {missing.slice(0, 6).map((m) => m.name).join(', ')}
              {missing.length > 6 ? ` and ${missing.length - 6} more` : ''}.{' '}
              <Link to="/payroll/employees?inPayroll=false" className="font-semibold text-primary hover:underline">
                Add them to payroll
              </Link>
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile
          icon={Users}
          tone="primary"
          label="Employees"
          value={`${run.employees}`}
          sublabel={run.itemCounts.hold ? `${run.itemCounts.hold} on hold` : run.readiness ? `${run.readiness.eligibleEmployees} eligible` : undefined}
        />
        <StatTile icon={IndianRupee} tone="success" label="Net Salary" value={formatInr(run.netSalary)} sublabel={`Gross ${formatInr(run.totalEarnings)}`} />
        <StatTile icon={FileCheck2} tone="secondary" label="Deductions" value={formatInr(run.totalDeductions)} sublabel="PF, ESI, PT, TDS, recoveries" />
        <StatTile
          icon={Banknote}
          tone="warning"
          label="Employer Cost"
          value={formatInr(run.employerCost)}
          sublabel={`Contributions ${formatInr(run.totalEmployerContributions)}`}
        />
      </div>

      {run.status === 'FINALIZED' && (
        <div className="grid grid-cols-1 gap-gutter sm:grid-cols-2">
          <Card>
            <p className="text-body-semibold text-on-surface">Payments</p>
            <p className="mt-1 text-sm text-on-surface-variant">
              {run.payments.paid} paid · {run.payments.pending} pending · {run.payments.failed} failed
              {run.payments.pendingAmount > 0 && ` · ${formatInr(run.payments.pendingAmount)} outstanding`}
            </p>
          </Card>
          <Card>
            <p className="text-body-semibold text-on-surface">Payslips</p>
            <p className="mt-1 text-sm text-on-surface-variant">
              {run.payslips.published} published · {run.payslips.generated} waiting to publish
            </p>
          </Card>
        </div>
      )}

      <PayrollFilterBar
        searchValue={search}
        onSearchChange={(v) => {
          setSearch(v)
          setPage(1)
        }}
        searchPlaceholder="Search employees in this run..."
        onReset={() => {
          setSearch('')
          setStatus('')
          setPage(1)
        }}
        hasFilters={Boolean(search || status)}
      >
        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value)
            setPage(1)
          }}
          className={payrollSelectClass}
        >
          <option value="">All</option>
          <option value="CALCULATED">Calculated</option>
          <option value="HOLD">On hold</option>
        </select>
      </PayrollFilterBar>

      {itemsQuery.error ? (
        <ErrorState message={getApiErrorMessage(itemsQuery.error, 'Could not load employees in this run.')} />
      ) : (
        <Card className="p-0">
          {itemsQuery.isLoading ? (
            <TableSkeleton columns={7} />
          ) : items.length === 0 ? (
            <EmptyState
              message={
                run.status === 'DRAFT'
                  ? 'Not calculated yet. Calculate payroll to see each employee’s pay.'
                  : run.status === 'CANCELLED'
                    ? 'This run was cancelled.'
                    : 'No employees match your search.'
              }
            />
          ) : (
            <div className="overflow-x-auto table-scroll">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
                  <tr>
                    <th className="px-5 py-3">Employee</th>
                    <th className="px-5 py-3">Paid Days</th>
                    <th className="px-5 py-3">Gross</th>
                    <th className="px-5 py-3">Deductions</th>
                    <th className="px-5 py-3">Net Salary</th>
                    <th className="px-5 py-3">Status</th>
                    {run.status === 'FINALIZED' && <th className="px-5 py-3">Payment</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-base">
                  {items.map((item, index) => (
                    <tr key={item.id} onClick={() => setSelectedItem(item.id)} className="cursor-pointer hover:bg-surface-container-low">
                      <td className="px-5 py-3">
                        <EmployeeCell name={item.employee.name} sub={item.employee.employeeCode} index={index} />
                      </td>
                      <td className="px-5 py-3 text-on-surface-variant">
                        {item.paidDays}
                        {item.lopDays > 0 && <span className="ml-1 text-xs text-danger-text">({item.lopDays} LOP)</span>}
                      </td>
                      <td className="px-5 py-3 text-on-surface-variant">{formatInr(item.totalEarnings)}</td>
                      <td className="px-5 py-3 text-on-surface-variant">{formatInr(item.totalDeductions)}</td>
                      <td className="px-5 py-3 font-semibold text-on-surface">
                        {formatInr(item.netSalary)}
                        {item.adjustmentCount > 0 && <span className="ml-1 text-xs font-normal text-info-text">+{item.adjustmentCount} adj.</span>}
                      </td>
                      <td className="px-5 py-3"><Badge status={item.status} /></td>
                      {run.status === 'FINALIZED' && (
                        <td className="px-5 py-3">{item.payment ? <Badge status={item.payment.status} /> : <span className="text-xs text-on-surface-variant">—</span>}</td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <TableFooter total={total} rangeStart={rangeStart} rangeEnd={rangeEnd} noun="employees" page={page} totalPages={totalPages} onPageChange={setPage} />
        </Card>
      )}

      {run.history.length > 0 && (
        <Card>
          <h2 className="text-section-heading text-on-surface">History</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {run.history.map((entry, i) => (
              <li key={i} className="flex flex-wrap justify-between gap-2">
                <span className="text-on-surface">{humanize(entry.action.replace(/^PAYROLL_(RUN_)?/, ''))}</span>
                <span className="text-on-surface-variant">
                  {entry.by ?? 'System'} · {formatDateTime(entry.at)}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {selectedItem && (
        <PayrollItemDrawer
          runId={runId}
          runStatus={run.status}
          itemId={selectedItem}
          onClose={() => setSelectedItem(null)}
          onItemReplaced={setSelectedItem}
        />
      )}
    </div>
  )
}

const PayrollRunDetailPage = () => {
  const { runId } = useParams()
  return (
    <RequirePermission permission="payroll:read">
      {runId && <PayrollRunDetailContent key={runId} runId={runId} />}
    </RequirePermission>
  )
}

export default PayrollRunDetailPage
