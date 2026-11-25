import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  Banknote,
  CalendarDays,
  Calculator,
  CheckCircle2,
  Download,
  Lock,
  RotateCcw,
  Scale,
  Send,
  ShieldCheck,
  Trash2,
  Wallet,
  XCircle,
  type LucideIcon } from 'lucide-react'
import { useState, useRef } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import RequirePermission from '@/features/layout/components/RequirePermission'
import PayrollFilterBar, { payrollSelectClass } from '@/features/payroll/components/PayrollFilterBar'
import PayrollItemDrawer from '@/features/payroll/components/PayrollItemDrawer'
import PayrollBreadcrumb from '@/features/payroll/components/PayrollBreadcrumb'
import { dangerButtonClass, EmployeeCell, primaryButtonClass, secondaryButtonClass } from '@/features/payroll/components/ui'
import { PAGE_SIZE, pageRange, useDebounced } from '@/features/payroll/utils/payrollHelpers'
import Badge from '@/shared/components/ui/Badge'
import { Card } from '@/shared/components/ui/Card'
import NoticeStrip from '@/shared/components/ui/NoticeStrip'
import type { FilterChip } from '@/shared/components/ui/FilterBar'
import { tableBusyClass, tableClass, tableFrameClass, tbodyClass, tdClass, thClass, theadClass, trClass } from '@/shared/components/ui/tableStyles'
import { DetailPageSkeleton, TableSkeleton } from '@/shared/components/ui/Skeleton'
import StatStrip from '@/shared/components/ui/StatStrip'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import TableFooter from '@/shared/components/ui/TableFooter'
import { useAuth } from '@/shared/context/AuthContext'
import { useConfirm } from '@/shared/context/confirmContext'
import { getApiErrorMessage, toastApiError } from '@/shared/api/client'
import { formatDate, formatDateTime } from '@/shared/utils/format'
import {
  calculateRun,
  deleteRun,
  exportRun,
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
} from '@/features/payroll/api/payroll'
import { GrowBar } from '@/shared/components/anim/GrowBar'
import { useStepperFill } from '@/shared/components/anim/useStepperFill'

const MetaItem = ({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) => (
  <div className="flex min-w-0 items-center gap-3">
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-primary/10 text-primary">
      <Icon size={16} aria-hidden="true" />
    </span>
    <div className="min-w-0">
      <dt className="text-[11px] font-semibold uppercase tracking-wide text-on-surface-variant">{label}</dt>
      <dd className="truncate text-sm font-semibold text-on-surface" title={value}>
        {value}
      </dd>
    </div>
  </div>
)

const Progress =({ value, total, tone }: { value: number; total: number; tone: string }) => (
  <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-container-high">
    <GrowBar className={`h-full rounded-full ${tone}`} style={{ width: `${total ? (value / total) * 100 : 0}%` }} />
  </div>
)

const Timeline = ({ run }: { run: RunDetail }) => {
  const steps = run.timeline.steps
  const currentIndex = steps.indexOf(run.timeline.current)
  const done = run.timeline.current === 'COMPLETED'
  const stateOf = (index: number) => (done || index < currentIndex ? 'done' : index === currentIndex ? 'current' : 'upcoming')
  const lineTone = (state: string) => (state === 'upcoming' ? 'bg-border-base' : 'bg-success')
  const listRef = useRef<HTMLOListElement>(null)
  useStepperFill(listRef)
  return (
    <ol ref={listRef} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:flex lg:gap-0">
      {steps.map((step, index) => {
        const state = stateOf(index)
        return (
          <li key={step} className="flex items-start gap-3 lg:flex-1 lg:flex-col lg:items-center lg:gap-3 lg:text-center" aria-current={state === 'current' ? 'step' : undefined}>
            <div className="hidden w-full items-center lg:flex">
              <span data-fill={index > 0 && state !== 'upcoming' ? 'line' : undefined} className={`h-0.5 flex-1 ${index === 0 ? 'bg-transparent' : lineTone(state)}`} />
              <StepDot state={state} index={index} />
              <span data-fill={index < steps.length - 1 && state === 'done' ? 'line' : undefined} className={`h-0.5 flex-1 ${index === steps.length - 1 ? 'bg-transparent' : lineTone(state === 'done' ? 'done' : 'upcoming')}`} />
            </div>
            <div className="lg:hidden">
              <StepDot state={state} index={index} />
            </div>
            <div className="min-w-0 lg:px-2">
              <p className={`text-sm font-semibold ${state === 'upcoming' ? 'text-on-surface-variant' : 'text-on-surface'}`}>
                {TIMELINE_LABEL[step]?.label ?? step}
              </p>
              <p className="text-xs leading-snug text-on-surface-variant">{TIMELINE_LABEL[step]?.description}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

const StepDot = ({ state, index }: { state: 'done' | 'current' | 'upcoming'; index: number }) => (
  <span
    data-fill={state === 'done' ? 'dot' : undefined}
    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
      state === 'done'
        ? 'bg-success text-on-primary'
        : state === 'current'
          ? 'bg-primary text-on-primary ring-4 ring-primary/20'
          : 'border border-border-base bg-surface-container-lowest text-on-surface-variant'
    }`}
  >
    {state === 'done' ? <CheckCircle2 size={16} /> : index + 1}
  </span>
)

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

  const filterChips: FilterChip[] = []
  if (search) filterChips.push({ label: `Search: ${search}`, onRemove: () => { setSearch(''); setPage(1) } })
  if (status) filterChips.push({ label: `Status: ${status === 'HOLD' ? 'On hold' : 'Calculated'}`, onRemove: () => { setStatus(''); setPage(1) } })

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

  const exportMutation = useMutation({
    mutationFn: () => exportRun(runId, `payroll-${run?.label.replace(/\s+/g, '-').toLowerCase() ?? runId}.csv`),
    onError: (err) => toastApiError(err, 'Could not export the payroll run.'),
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
      {run.employees > 0 && run.status !== 'DRAFT' && (
        <button type="button" disabled={exportMutation.isPending} onClick={() => exportMutation.mutate()} className={secondaryButtonClass}>
          <Download size={16} />
          {exportMutation.isPending ? 'Exporting…' : 'Export'}
        </button>
      )}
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
      <Card className="p-0">
        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <PayrollBreadcrumb trail={['Payroll Runs', run.label]} />
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-page-title text-on-surface">{`${run.label} Payroll`}</h1>
              <Badge status={run.status} />
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>
        </div>
        <dl className="grid grid-cols-1 gap-4 border-t border-border-base bg-surface-container-low/50 px-5 py-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetaItem icon={CalendarDays} label="Period" value={`${formatDate(run.periodStart)} – ${formatDate(run.periodEnd)}`} />
          <MetaItem icon={Scale} label="LOP basis" value={LOP_METHOD_LABEL[run.lopCalculationMethod]} />
          <MetaItem icon={Wallet} label="Pay date" value={run.payDate ? formatDate(run.payDate) : '—'} />
          <MetaItem icon={ShieldCheck} label="Statutory rules" value={run.statutoryRuleVersion ? run.statutoryRuleVersion.split(/\s+/).join(' · ') : '—'} />
        </dl>
        <div className="border-t border-border-base px-5 py-5">
          <Timeline run={run} />
        </div>
      </Card>

      {missing.length > 0 && (
        <NoticeStrip title={`${missing.length} active employee(s) have no salary and won't be paid in this run`}>
          <p className="mt-1 text-sm text-on-surface-variant">
            {missing.slice(0, 6).map((m) => m.name).join(', ')}
            {missing.length > 6 ? ` and ${missing.length - 6} more` : ''}.{' '}
            <Link to="/payroll/employees?inPayroll=false" className="font-semibold text-primary hover:underline">
              Add them to payroll
            </Link>
          </p>
        </NoticeStrip>
      )}

      <StatStrip
        items={[
          {
            label: 'Employees',
            value: run.employees,
            chip: run.itemCounts.hold ? { text: `${run.itemCounts.hold} on hold`, tone: 'bad' } : undefined,
            note: run.readiness ? `${run.readiness.eligibleEmployees} eligible` : undefined,
          },
          { label: 'Net salary', value: run.netSalary, format: 'currency', note: `Gross ${formatInr(run.totalEarnings)}` },
          { label: 'Deductions', value: run.totalDeductions, format: 'currency', note: 'PF, ESI, PT, TDS, recoveries' },
          { label: 'Employer cost', value: run.employerCost, format: 'currency', note: `Contributions ${formatInr(run.totalEmployerContributions)}` },
        ]}
      />

      {run.status === 'FINALIZED' && (
        <div className="grid grid-cols-1 gap-gutter sm:grid-cols-2">
          {(() => {
            const pay = run.payments
            const payTotal = pay.paid + pay.pending + pay.failed
            const slip = run.payslips
            const slipTotal = slip.published + slip.generated
            return (
              <>
                <Card>
                  <div className="flex items-center justify-between">
                    <p className="flex items-center gap-2 text-body-semibold text-on-surface">
                      <Banknote size={16} className="text-on-surface-variant" /> Payments
                    </p>
                    <span className="text-sm font-semibold tabular-nums text-on-surface">
                      {pay.paid}/{payTotal} paid
                    </span>
                  </div>
                  <Progress value={pay.paid} total={payTotal} tone="bg-success" />
                  <p className="mt-2 text-xs text-on-surface-variant">
                    {pay.pending} pending · <span className={pay.failed ? 'text-danger-text' : ''}>{pay.failed} failed</span>
                    {pay.pendingAmount > 0 && ` · ${formatInr(pay.pendingAmount)} outstanding`}
                  </p>
                </Card>
                <Card>
                  <div className="flex items-center justify-between">
                    <p className="flex items-center gap-2 text-body-semibold text-on-surface">
                      <Send size={16} className="text-on-surface-variant" /> Payslips
                    </p>
                    <span className="text-sm font-semibold tabular-nums text-on-surface">
                      {slip.published}/{slipTotal} published
                    </span>
                  </div>
                  <Progress value={slip.published} total={slipTotal} tone="bg-primary" />
                  <p className="mt-2 text-xs text-on-surface-variant">{slip.generated} waiting to publish</p>
                </Card>
              </>
            )
          })()}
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
        chips={filterChips}
        compact
      >
        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value)
            setPage(1)
          }}
          aria-label="Status"
          className={`${payrollSelectClass} min-w-[9.5rem] flex-1 sm:flex-none`}
        >
          <option value="">All</option>
          <option value="CALCULATED">Calculated</option>
          <option value="HOLD">On hold</option>
        </select>
      </PayrollFilterBar>

      {itemsQuery.error ? (
        <ErrorState message={getApiErrorMessage(itemsQuery.error, 'Could not load employees in this run.')} />
      ) : (
        <div className={tableFrameClass}>
          {itemsQuery.isLoading ? (
            <TableSkeleton columns={9} />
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
            <>
              {/* Below desktop width: one tappable card per employee instead of a cut-off table. */}
              <ul className="divide-y divide-border-base xl:hidden">
                {items.map((item, index) => (
                  <li
                    key={item.id}
                    onClick={() => setSelectedItem(item.id)}
                    className="cursor-pointer px-4 py-3 transition-colors hover:bg-surface-container-low"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <EmployeeCell name={item.employee.name} sub={item.employee.employeeCode} index={index} />
                        <p className="mt-1 pl-11 text-xs text-on-surface-variant">
                          {[item.employee.department?.name, item.employee.shift?.name].filter(Boolean).join(' · ') || '—'}
                        </p>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-1">
                        <Badge status={item.status} />
                        {run.status === 'FINALIZED' && item.payment && <Badge status={item.payment.status} />}
                      </div>
                    </div>
                    <dl className="mt-2 grid grid-cols-3 gap-x-3 text-xs tabular-nums">
                      <div>
                        <dt className="text-on-surface-variant">Paid days</dt>
                        <dd className="text-on-surface">
                          {item.paidDays}
                          {item.lopDays > 0 && <span className="ml-1 text-danger-text">({item.lopDays} LOP)</span>}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-on-surface-variant">Gross / Deductions</dt>
                        <dd className="text-on-surface">
                          {formatInr(item.totalEarnings)} / {formatInr(item.totalDeductions)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-on-surface-variant">Net salary</dt>
                        <dd className="font-semibold text-on-surface">
                          {formatInr(item.netSalary)}
                          {item.adjustmentCount > 0 && <span className="ml-1 font-normal text-info-text">+{item.adjustmentCount} adj.</span>}
                        </dd>
                      </div>
                    </dl>
                  </li>
                ))}
              </ul>
              <div className={`hidden overflow-x-auto table-scroll transition-opacity xl:block ${itemsQuery.isPlaceholderData ? tableBusyClass : ''}`} aria-busy={itemsQuery.isPlaceholderData}>
                <table className={tableClass}>
                  <thead className={theadClass}>
                    <tr>
                      <th className={thClass}>Employee</th>
                      <th className={thClass}>Department</th>
                      <th className={thClass}>Shift</th>
                      <th className={`${thClass} text-right`}>Paid Days</th>
                      <th className={`${thClass} text-right`}>Gross</th>
                      <th className={`${thClass} text-right`}>Deductions</th>
                      <th className={`${thClass} text-right`}>Net Salary</th>
                      <th className={thClass}>Status</th>
                      {run.status === 'FINALIZED' && <th className={thClass}>Payment</th>}
                    </tr>
                  </thead>
                  <tbody className={tbodyClass}>
                    {items.map((item, index) => (
                      <tr key={item.id} onClick={() => setSelectedItem(item.id)} className={`${trClass} cursor-pointer`}>
                        <td className={tdClass}>
                          <EmployeeCell name={item.employee.name} sub={item.employee.employeeCode} index={index} />
                        </td>
                        <td className={`${tdClass} whitespace-nowrap text-on-surface-variant`}>{item.employee.department?.name ?? '—'}</td>
                        <td className={`${tdClass} whitespace-nowrap text-on-surface-variant`}>{item.employee.shift?.name ?? '—'}</td>
                        <td className={`${tdClass} whitespace-nowrap text-right tabular-nums text-on-surface-variant`}>
                          {item.paidDays}
                          {item.lopDays > 0 && <span className="ml-1 text-xs text-danger-text">({item.lopDays} LOP)</span>}
                        </td>
                        <td className={`${tdClass} whitespace-nowrap text-right tabular-nums text-on-surface-variant`}>{formatInr(item.totalEarnings)}</td>
                        <td className={`${tdClass} whitespace-nowrap text-right tabular-nums text-on-surface-variant`}>{formatInr(item.totalDeductions)}</td>
                        <td className={`${tdClass} whitespace-nowrap text-right font-semibold tabular-nums text-on-surface`}>
                          {formatInr(item.netSalary)}
                          {item.adjustmentCount > 0 && <span className="ml-1 text-xs font-normal text-info-text">+{item.adjustmentCount} adj.</span>}
                        </td>
                        <td className={tdClass}><Badge status={item.status} /></td>
                        {run.status === 'FINALIZED' && (
                          <td className={tdClass}>{item.payment ? <Badge status={item.payment.status} /> : <span className="text-xs text-on-surface-variant">—</span>}</td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
          <TableFooter total={total} rangeStart={rangeStart} rangeEnd={rangeEnd} noun="employees" page={page} totalPages={totalPages} onPageChange={setPage} compact />
        </div>
      )}

      {run.history.length > 0 && (
        <Card>
          <h2 className="text-section-heading text-on-surface">History</h2>
          <ol className="mt-4 text-sm">
            {run.history.map((entry, i) => (
              <li key={i} className="relative flex gap-3 pb-4 last:pb-0">
                {i < run.history.length - 1 && <span className="absolute left-[5px] top-3 h-full w-px bg-border-base" aria-hidden="true" />}
                <span className="relative mt-1.5 h-[11px] w-[11px] shrink-0 rounded-full border-2 border-primary bg-surface-container-lowest" />
                <div className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <span className="font-medium text-on-surface">{humanize(entry.action.replace(/^PAYROLL_(RUN_)?/, ''))}</span>
                  <span className="text-xs text-on-surface-variant">
                    {entry.by ?? 'System'} · {formatDateTime(entry.at)}
                  </span>
                </div>
              </li>
            ))}
          </ol>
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
