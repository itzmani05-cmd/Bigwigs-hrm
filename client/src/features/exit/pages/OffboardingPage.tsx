import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { differenceInCalendarDays, format, parseISO, startOfQuarter } from 'date-fns'
import { AlertTriangle, Check, Circle } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'
import OnboardingList from '@/features/onboarding/components/OnboardingList'
import type { Checklist, ChecklistItemStatus } from '@/features/onboarding/components/ChecklistCard'
import NoteDialog from '@/features/exit/components/NoteDialog'
import HandoverCard from '@/features/exit/components/HandoverCard'
import LettersCard from '@/features/exit/components/LettersCard'
import SettlementCard from '@/features/exit/components/SettlementCard'
import Avatar from '@/shared/components/ui/Avatar'
import { Modal } from '@/shared/components/ui/Modal'
import PageHeader from '@/shared/components/ui/PageHeader'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { SkeletonRegion, SkeletonText } from '@/shared/components/ui/Skeleton'
import StatStrip, { type StatItem } from '@/shared/components/ui/StatStrip'
import { inputClass } from '@/shared/components/ui/formStyles'
import { useAuth } from '@/shared/context/AuthContext'
import { useConfirm } from '@/shared/context/confirmContext'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import { fetchChecklists } from '@/features/onboarding/api/checklist'
import {
  approveExit,
  changeExitLastDay,
  closeExit,
  EXIT_STATUS_LABEL,
  EXIT_TYPE_LABEL,
  fetchExit,
  fetchExits,
  rejectExit,
  revokeExitAccess,
  withdrawExit,
  type EmployeeExit,
  type ExitStatus,
} from '@/features/exit/api/exit'
import { formatDate } from '@/shared/utils/format'
import SegmentedControl from '@/shared/components/anim/SegmentedControl'

const FILTERS: Array<{ id: ExitStatus | 'ALL'; label: string }> = [
  { id: 'ALL', label: 'All' },
  { id: 'SUBMITTED', label: 'Awaiting manager' },
  { id: 'MANAGER_APPROVED', label: 'Awaiting HR' },
  { id: 'NOTICE_PERIOD', label: 'Notice period' },
  { id: 'CLEARED', label: 'Access revoked' },
  { id: 'CLOSED', label: 'Closed' },
]

const OPEN_STATUSES: ExitStatus[] = ['SUBMITTED', 'MANAGER_APPROVED', 'NOTICE_PERIOD']
const isOpen = (exit: EmployeeExit) => OPEN_STATUSES.includes(exit.status)

const STATUS_PILL: Record<ExitStatus, { className: string; dot: string }> = {
  SUBMITTED: { className: 'bg-warning/15 text-warning-text', dot: 'var(--warning-dot)' },
  MANAGER_APPROVED: { className: 'bg-info/10 text-info-text', dot: 'var(--info-dot)' },
  NOTICE_PERIOD: { className: 'bg-primary/10 text-primary', dot: 'var(--accent)' },
  CLEARED: { className: 'bg-success/10 text-success-text', dot: 'var(--success-dot)' },
  CLOSED: { className: 'bg-on-surface-variant/10 text-on-surface-variant', dot: 'var(--neutral-dot)' },
  REJECTED: { className: 'bg-danger/10 text-danger-text', dot: 'var(--danger-dot)' },
  WITHDRAWN: { className: 'bg-on-surface-variant/10 text-on-surface-variant', dot: 'var(--neutral-dot)' },
}

const ROLE_LABEL: Record<string, string> = { HR: 'HR', IT: 'IT', MANAGER: 'Manager', EMPLOYEE: 'Employee', FINANCE: 'Payroll' }

const day = (value: string) => parseISO(value.slice(0, 10))
const shortDate = (value: string | null | undefined) => (value ? format(day(value), 'd MMM') : '')
const lastDayOf = (exit: EmployeeExit) => exit.approvedLastDay ?? exit.requestedLastDay
const today = () => new Date(new Date().setHours(0, 0, 0, 0))

const daysLeftLabel = (exit: EmployeeExit) => {
  const days = differenceInCalendarDays(day(lastDayOf(exit)), today())
  if (days < 0) return `${-days} ${-days === 1 ? 'day' : 'days'} ago`
  if (days === 0) return 'today'
  return `${days} ${days === 1 ? 'day' : 'days'} left`
}

type StepState = 'done' | 'current' | 'todo' | 'skipped'
interface Step {
  label: string
  state: StepState
  sub: string
}

/** The five stages of an exit, from the resignation to access being revoked. */
const stepsOf = (exit: EmployeeExit): Step[] => {
  const status = exit.status
  const afterManager = status !== 'SUBMITTED' && status !== 'REJECTED' && status !== 'WITHDRAWN'
  const approved = status === 'NOTICE_PERIOD' || status === 'CLEARED' || status === 'CLOSED'
  const revoked = status === 'CLEARED' || status === 'CLOSED'
  return [
    { label: 'Resigned', state: 'done', sub: shortDate(exit.submittedAt) },
    {
      label: 'Manager',
      state: status === 'SUBMITTED' ? 'current' : exit.managerApprovedAt ? 'done' : approved ? 'skipped' : 'todo',
      sub: status === 'SUBMITTED' ? 'Waiting' : exit.managerApprovedAt ? `Approved ${shortDate(exit.managerApprovedAt)}` : approved ? 'Skipped' : '',
    },
    {
      label: 'HR',
      state: status === 'MANAGER_APPROVED' ? 'current' : approved ? 'done' : 'todo',
      sub: status === 'MANAGER_APPROVED' ? 'Waiting' : approved ? `Approved ${shortDate(exit.approvedAt)}`.trim() : '',
    },
    {
      label: 'Notice',
      state: status === 'NOTICE_PERIOD' ? 'current' : revoked ? 'done' : 'todo',
      sub: approved ? `Until ${shortDate(lastDayOf(exit))}` : afterManager ? '' : '',
    },
    {
      label: 'Access revoked',
      state: revoked ? 'done' : 'todo',
      sub: revoked ? shortDate(exit.accessRevokedAt) : 'On last day',
    },
  ]
}

const SEGMENT_COLOR: Record<StepState, string> = { done: 'var(--success-dot)', current: 'var(--accent)', todo: 'var(--chart-track)', skipped: 'var(--neutral-dot)' }

const ProgressSegments = ({ exit }: { exit: EmployeeExit }) => {
  const steps = stepsOf(exit)
  return (
    <div className="flex gap-1" aria-hidden="true">
      {steps.map((step) => (
        <span
          key={step.label}
          className="h-1 flex-1 rounded-full"
          style={{ backgroundColor: step.state === 'current' && exit.status !== 'NOTICE_PERIOD' ? 'var(--warning-dot)' : SEGMENT_COLOR[step.state] }}
        />
      ))}
    </div>
  )
}

const pillButton = 'h-11 rounded-full px-5 text-sm font-semibold transition disabled:opacity-60'

const DateDialog = ({
  title,
  label,
  hint,
  initial,
  confirmLabel,
  pending,
  onSubmit,
  onClose,
}: {
  title: string
  label: string
  hint: string
  initial: string
  confirmLabel: string
  pending: boolean
  onSubmit: (date: string) => void
  onClose: () => void
}) => {
  const [value, setValue] = useState(initial.slice(0, 10))
  return (
    <Modal title={title} onClose={onClose}>
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit(value)
        }}
      >
        <div>
          <label htmlFor="exit-date" className="mb-1.5 block text-sm font-semibold text-on-surface">
            {label}
          </label>
          <input id="exit-date" type="date" value={value} onChange={(event) => setValue(event.target.value)} className={inputClass} />
          <p className="mt-1.5 text-caption text-on-surface-variant">{hint}</p>
        </div>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className={`${pillButton} text-on-surface-variant hover:bg-page`}>
            Cancel
          </button>
          <button type="submit" disabled={!value || pending} className={`${pillButton} bg-accent text-on-accent hover:bg-accent-hover`}>
            {pending ? 'Saving…' : confirmLabel}
          </button>
        </div>
      </form>
    </Modal>
  )
}

const ExitDetail = ({ exitId }: { exitId: string }) => {
  const queryClient = useQueryClient()
  const confirm = useConfirm()
  const { hasPermission } = useAuth()
  const [dialog, setDialog] = useState<'approve' | 'reject' | 'last-day' | null>(null)

  const { data: exit, isLoading, error } = useQuery({ queryKey: ['exit', exitId], queryFn: () => fetchExit(exitId) })

  const refresh = () => void queryClient.invalidateQueries({ queryKey: ['exit'] })
  const done = (message: string) => () => {
    toast.success(message)
    setDialog(null)
    refresh()
  }

  const approve = useMutation({
    mutationFn: (body: { lastWorkingDay: string }) => approveExit(exitId, body),
    onSuccess: done('Exit approved. Offboarding checklist started.'),
    onError: (err) => toastApiError(err, 'Could not approve.'),
  })
  const reject = useMutation({
    mutationFn: (note: string) => rejectExit(exitId, note),
    onSuccess: done('Exit rejected.'),
    onError: (err) => toastApiError(err, 'Could not reject.'),
  })
  const revoke = useMutation({
    mutationFn: (early: boolean) => revokeExitAccess(exitId, early),
    onSuccess: done('Access revoked.'),
    onError: (err) => toastApiError(err, 'Could not revoke access.'),
  })
  const close = useMutation({
    mutationFn: () => closeExit(exitId),
    onSuccess: done('Exit closed.'),
    onError: (err) => toastApiError(err, 'Could not close the exit.'),
  })
  const changeLastDay = useMutation({
    mutationFn: (date: string) => changeExitLastDay(exitId, date),
    onSuccess: done('Last working day updated.'),
    onError: (err) => toastApiError(err, 'Could not change the last working day.'),
  })
  const withdraw = useMutation({
    mutationFn: () => withdrawExit(exitId),
    onSuccess: done('Resignation withdrawn.'),
    onError: (err) => toastApiError(err, 'Could not withdraw the resignation.'),
  })
  const updateItem = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: ChecklistItemStatus }) => (await api.patch<Checklist>(`/checklist-items/${id}`, { status })).data,
    onSuccess: refresh,
    onError: (err) => toastApiError(err, 'Could not update the checklist item.'),
  })

  if (isLoading) {
    return (
      <SkeletonRegion label="Loading exit" className="rounded-surface border border-border-base bg-surface-container-lowest p-6">
        <SkeletonText lines={8} />
      </SkeletonRegion>
    )
  }
  if (error || !exit) return <ErrorState message={getApiErrorMessage(error, 'Could not load this exit.')} />

  const early = Boolean(exit.approvedLastDay) && new Date(exit.approvedLastDay!) > new Date()
  const handleRevoke = async () => {
    const ok = await confirm({
      title: `Revoke ${exit.employee.name}'s access?`,
      message: `${early ? 'Their last working day has not arrived yet. ' : ''}They will be signed out, unable to log in, and removed from teams and projects. This cannot be undone from here.`,
      confirmLabel: 'Revoke access',
      tone: 'danger',
    })
    if (ok) revoke.mutate(early)
  }
  const handleWithdraw = async () => {
    const ok = await confirm({
      title: `Withdraw ${exit.employee.name}'s resignation?`,
      message: exit.status === 'NOTICE_PERIOD' ? 'The offboarding checklist is cancelled and their exit date is cleared. They stay on the payroll.' : 'The request is closed and no offboarding starts.',
      confirmLabel: 'Withdraw resignation',
      tone: 'danger',
    })
    if (ok) withdraw.mutate()
  }

  const steps = stepsOf(exit)
  const items = exit.checklist?.items ?? []
  const canTick = hasPermission('checklists:update')
  const waiting = exit.status === 'SUBMITTED' || exit.status === 'MANAGER_APPROVED'
  const days = differenceInCalendarDays(day(lastDayOf(exit)), today())

  return (
    <section aria-label="Exit details" className="rounded-surface border border-border-base bg-surface-container-lowest p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-start gap-4">
        <Avatar name={exit.employee.name} size="lg" />
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-semibold text-on-surface">{exit.employee.name}</h2>
          <p className="text-sm text-on-surface-variant">
            {[exit.employee.employeeCode, exit.employee.designation ?? exit.employee.department, `${exit.type === 'RESIGNATION' ? 'resigned' : EXIT_TYPE_LABEL[exit.type].toLowerCase()} ${shortDate(exit.submittedAt)}`].filter(Boolean).join(' · ')}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-on-surface-variant">{exit.approvedLastDay ? 'Last working day' : 'Requested last day'}</p>
          <p className="text-2xl font-semibold tracking-tight text-on-surface">{format(day(lastDayOf(exit)), 'd MMM yyyy')}</p>
          {exit.status !== 'CLOSED' && exit.status !== 'REJECTED' && exit.status !== 'WITHDRAWN' && <p className="text-sm text-on-surface-variant">{daysLeftLabel(exit)}</p>}
        </div>
      </div>

      <ol className="mt-5 grid grid-cols-2 gap-3 rounded-surface bg-page p-3 sm:grid-cols-5" aria-label="Progress">
        {steps.map((step) => (
          <li key={step.label}>
            <span className="mb-2 block h-1 rounded-full" style={{ backgroundColor: step.state === 'current' && !(exit.status === 'NOTICE_PERIOD') ? 'var(--warning-dot)' : SEGMENT_COLOR[step.state] }} />
            <p className="flex items-center gap-1.5 text-sm font-semibold text-on-surface">
              {step.state === 'done' ? (
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-success text-on-accent">
                  <Check size={10} strokeWidth={3.5} />
                </span>
              ) : step.state === 'current' ? (
                <Circle size={16} strokeWidth={2.5} className="text-accent" />
              ) : (
                <Circle size={16} strokeWidth={1.75} className="text-outline" />
              )}
              <span className={step.state === 'todo' ? 'text-on-surface-variant' : ''}>{step.label}</span>
            </p>
            <p className="mt-0.5 pl-[22px] text-xs text-on-surface-variant">{step.sub}</p>
          </li>
        ))}
      </ol>

      {exit.status === 'REJECTED' && (
        <p className="mt-4 rounded-control bg-danger/10 px-4 py-3 text-sm text-danger-text">This resignation was rejected{exit.decisionNote ? `: ${exit.decisionNote}` : '.'}</p>
      )}
      {exit.status === 'WITHDRAWN' && <p className="mt-4 rounded-control bg-page px-4 py-3 text-sm text-on-surface-variant">This resignation was withdrawn.</p>}

      {exit.reason && (
        <div className="mt-5">
          <h3 className="text-[11px] font-semibold uppercase tracking-wide text-on-surface-variant">Reason</h3>
          <p className="mt-1.5 whitespace-pre-wrap rounded-control bg-page px-4 py-3 text-sm text-on-surface">{exit.reason}</p>
        </div>
      )}

      {exit.checklist ? (
        <div className="mt-5">
          <div className="flex items-baseline justify-between">
            <h3 className="text-sm font-semibold text-on-surface">Exit checklist</h3>
            <span className="text-xs font-semibold text-on-surface-variant">
              {items.filter((item) => item.status === 'DONE' || item.status === 'SKIPPED').length} of {items.length} done
            </span>
          </div>
          <ul className="mt-2 divide-y divide-border-base overflow-hidden rounded-surface border border-border-base">
            {items.map((item) => {
              const closed = item.status === 'DONE' || item.status === 'SKIPPED'
              const editable = canTick && item.kind === 'MANUAL'
              return (
                <li key={item.id} className="flex items-center gap-3 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={item.status === 'DONE'}
                    disabled={!editable || updateItem.isPending}
                    onChange={() => updateItem.mutate({ id: item.id, status: item.status === 'DONE' ? 'PENDING' : 'DONE' })}
                    aria-label={`${item.status === 'DONE' ? 'Reopen' : 'Mark done'}: ${item.title}`}
                    className="h-5 w-5 shrink-0 cursor-pointer rounded accent-success-dot disabled:cursor-not-allowed"
                  />
                  <div className="min-w-0 flex-1">
                    <p className={`text-sm font-semibold ${closed ? 'text-on-surface-variant line-through' : 'text-on-surface'}`}>{item.title}</p>
                    {item.description && <p className="text-xs text-on-surface-variant">{item.description}</p>}
                    {item.overdue && !closed && <p className="text-xs font-semibold text-danger-text">Overdue · due {formatDate(item.dueDate)}</p>}
                  </div>
                  {item.assigneeRole && <span className="shrink-0 text-xs text-on-surface-variant">{ROLE_LABEL[item.assigneeRole] ?? item.assigneeRole}</span>}
                </li>
              )
            })}
          </ul>
        </div>
      ) : (
        waiting && <p className="mt-5 rounded-control bg-page px-4 py-3 text-sm text-on-surface-variant">The exit checklist starts once HR approves the resignation.</p>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border-base pt-5">
        {waiting && (
          <>
            <button type="button" onClick={() => setDialog('approve')} className={`${pillButton} bg-accent text-on-accent hover:bg-accent-hover`}>
              Approve
            </button>
            <button type="button" onClick={() => setDialog('reject')} className={`${pillButton} border border-danger-text/40 text-danger-text hover:bg-danger-text/10`}>
              Reject
            </button>
          </>
        )}
        {exit.status === 'NOTICE_PERIOD' && (
          <>
            <button type="button" disabled={revoke.isPending} onClick={() => void handleRevoke()} className={`${pillButton} bg-accent text-on-accent hover:bg-accent-hover`}>
              {days > 0 ? 'Revoke access early' : 'Revoke access'}
            </button>
            <button type="button" onClick={() => setDialog('last-day')} className={`${pillButton} border border-border-base text-on-surface hover:bg-page`}>
              Change last day
            </button>
          </>
        )}
        {exit.status === 'CLEARED' && (
          <button type="button" disabled={close.isPending} onClick={() => close.mutate()} className={`${pillButton} bg-accent text-on-accent hover:bg-accent-hover`}>
            Close exit
          </button>
        )}
        {isOpen(exit) && (
          <button type="button" disabled={withdraw.isPending} onClick={() => void handleWithdraw()} className={`${pillButton} px-4 text-danger-text hover:bg-danger-text/10`}>
            Withdraw resignation
          </button>
        )}
      </div>
      {exit.status === 'NOTICE_PERIOD' && <p className="mt-2 text-xs text-on-surface-variant">Access is also revoked automatically once the last working day has passed.</p>}
      {exit.status === 'SUBMITTED' && exit.employee.reportingManager && (
        <p className="mt-2 text-xs text-on-surface-variant">The manager has not signed off yet. You can approve directly if they are unavailable.</p>
      )}

      {(exit.status === 'MANAGER_APPROVED' || exit.status === 'NOTICE_PERIOD') && (
        <div className="mt-5">
          <HandoverCard exitId={exit.id} employeeId={exit.employeeId} />
        </div>
      )}
      {(exit.status === 'NOTICE_PERIOD' || exit.status === 'CLEARED' || exit.status === 'CLOSED') && (
        <div className="mt-5">
          <SettlementCard exitId={exit.id} canPrepare={exit.status !== 'CLOSED'} />
        </div>
      )}
      {(exit.status === 'CLEARED' || exit.status === 'CLOSED') && (
        <div className="mt-5">
          <LettersCard exitId={exit.id} canIssue={exit.status === 'CLEARED'} />
        </div>
      )}

      {dialog === 'approve' && (
        <DateDialog
          title={`Approve ${exit.employee.name}'s exit`}
          label="Last working day"
          hint={`Requested ${formatDate(exit.requestedLastDay)}. Approving starts the offboarding checklist and sets their exit date for payroll.`}
          initial={exit.requestedLastDay}
          confirmLabel="Approve"
          pending={approve.isPending}
          onClose={() => setDialog(null)}
          onSubmit={(date) => approve.mutate({ lastWorkingDay: date })}
        />
      )}
      {dialog === 'last-day' && (
        <DateDialog
          title="Change last working day"
          label="New last working day"
          hint="This updates their exit date for payroll. It cannot be in the past."
          initial={lastDayOf(exit)}
          confirmLabel="Update"
          pending={changeLastDay.isPending}
          onClose={() => setDialog(null)}
          onSubmit={(date) => changeLastDay.mutate(date)}
        />
      )}
      {dialog === 'reject' && (
        <NoteDialog
          title={`Reject ${exit.employee.name}'s exit`}
          label="Reason for rejecting"
          confirmLabel="Reject"
          pending={reject.isPending}
          onClose={() => setDialog(null)}
          onSubmit={(note) => reject.mutate(note)}
        />
      )}
    </section>
  )
}

/** Keep one of several open resignations from the same person and withdraw the rest. */
const ResolveDuplicateDialog = ({ group, onClose }: { group: EmployeeExit[]; onClose: () => void }) => {
  const queryClient = useQueryClient()
  // The one furthest along is the natural keeper.
  const furthest = [...group].sort((a, b) => OPEN_STATUSES.indexOf(b.status) - OPEN_STATUSES.indexOf(a.status))[0]
  const [keepId, setKeepId] = useState(furthest.id)

  const resolve = useMutation({
    mutationFn: async () => {
      for (const exit of group.filter((item) => item.id !== keepId)) await withdrawExit(exit.id)
    },
    onSuccess: () => {
      toast.success('Duplicate withdrawn')
      onClose()
    },
    onError: (err) => toastApiError(err, 'Could not withdraw the duplicate.'),
    onSettled: () => void queryClient.invalidateQueries({ queryKey: ['exit'] }),
  })

  return (
    <Modal title="Resolve duplicate resignations" subtitle={`${group[0].employee.name} has ${group.length} open resignations. Choose the one to keep.`} onClose={onClose}>
      <div className="space-y-2" role="radiogroup" aria-label="Resignation to keep">
        {group.map((exit) => (
          <label
            key={exit.id}
            className={`flex cursor-pointer items-center gap-3 rounded-surface border px-4 py-3 transition ${keepId === exit.id ? 'border-accent bg-accent-tint-2' : 'border-border-base hover:border-outline'}`}
          >
            <input type="radio" name="keep-exit" checked={keepId === exit.id} onChange={() => setKeepId(exit.id)} className="h-4 w-4 accent-accent" />
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-on-surface">
                Last day {format(day(lastDayOf(exit)), 'd MMM yyyy')} · {EXIT_STATUS_LABEL[exit.status]}
              </span>
              <span className="block truncate text-xs text-on-surface-variant">Submitted {formatDate(exit.submittedAt)} · {exit.reason}</span>
            </span>
          </label>
        ))}
      </div>
      <div className="mt-5 flex justify-end gap-2">
        <button type="button" onClick={onClose} className={`${pillButton} text-on-surface-variant hover:bg-page`}>
          Cancel
        </button>
        <button type="button" disabled={resolve.isPending} onClick={() => resolve.mutate()} className={`${pillButton} bg-accent text-on-accent hover:bg-accent-hover`}>
          {resolve.isPending ? 'Withdrawing…' : `Keep this one, withdraw ${group.length - 1 === 1 ? 'the other' : 'the others'}`}
        </button>
      </div>
    </Modal>
  )
}

const OffboardingPage = () => {
  const { hasPermission } = useAuth()
  const canSeeOnboarding = hasPermission('checklists:read')
  const [view, setView] = useState<'offboarding' | 'onboarding'>('offboarding')
  const [filter, setFilter] = useState<ExitStatus | 'ALL'>('ALL')
  const [openId, setOpenId] = useState<string | null>(null)
  const [resolving, setResolving] = useState(false)

  // One list for the figures, the filter counts and the rows; filtering is done here.
  const { data: exits = [], isLoading, error } = useQuery({ queryKey: ['exit', 'list', 'ALL'], queryFn: () => fetchExits() })
  const onboarding = useQuery({ queryKey: ['checklists', 'list', 'ONBOARDING'], queryFn: () => fetchChecklists('ONBOARDING'), enabled: canSeeOnboarding })
  const onboardingOpen = (onboarding.data ?? []).filter((row) => row.status === 'IN_PROGRESS').length

  const open = useMemo(() => exits.filter(isOpen), [exits])
  const duplicates = useMemo(() => {
    const byEmployee = new Map<string, EmployeeExit[]>()
    for (const exit of open) byEmployee.set(exit.employeeId, [...(byEmployee.get(exit.employeeId) ?? []), exit])
    return [...byEmployee.values()].filter((group) => group.length > 1)
  }, [open])
  const duplicateIds = new Set(duplicates.flat().map((exit) => exit.id))

  const visible = useMemo(() => {
    const rows = filter === 'ALL' ? exits : exits.filter((exit) => exit.status === filter)
    return [...rows].sort((a, b) => Number(isOpen(b)) - Number(isOpen(a)) || lastDayOf(a).localeCompare(lastDayOf(b)))
  }, [exits, filter])
  const selected = visible.find((exit) => exit.id === openId) ?? visible[0] ?? null
  useEffect(() => {
    if (selected && selected.id !== openId) setOpenId(selected.id)
  }, [selected, openId])

  // ---- Figures
  const inNotice = exits.filter((exit) => exit.status === 'NOTICE_PERIOD').sort((a, b) => lastDayOf(a).localeCompare(lastDayOf(b)))
  const awaiting = exits.filter((exit) => exit.status === 'SUBMITTED' || exit.status === 'MANAGER_APPROVED').sort((a, b) => a.submittedAt.localeCompare(b.submittedAt))
  const quarterStart = startOfQuarter(new Date())
  const leftThisQuarter = exits.filter((exit) => (exit.status === 'CLEARED' || exit.status === 'CLOSED') && exit.accessRevokedAt && new Date(exit.accessRevokedAt) >= quarterStart).length
  const extraCopies = duplicates.reduce((sum, group) => sum + group.length - 1, 0)

  const stats: StatItem[] = [
    {
      label: 'Open cases',
      value: open.length,
      chip: extraCopies ? { text: `${extraCopies} duplicate`, tone: 'warn' } : undefined,
      note: duplicates.length === 1 && duplicates[0].length === open.length ? `both ${duplicates[0][0].employee.name}` : open.length ? 'resignations in progress' : 'nobody is leaving',
    },
    {
      label: 'In notice',
      value: inNotice.length,
      chip: inNotice.length ? { text: daysLeftLabel(inNotice[0]), tone: 'neutral' } : undefined,
      note: inNotice.length ? `last day ${shortDate(lastDayOf(inNotice[0]))}` : 'no one serving notice',
    },
    {
      label: 'Awaiting approval',
      value: awaiting.length,
      note: awaiting.length ? `with ${awaiting[0].status === 'SUBMITTED' ? 'the manager' : 'HR'} since ${shortDate(awaiting[0].submittedAt)}` : 'nothing to approve',
    },
    { label: 'Exits this quarter', value: leftThisQuarter, note: leftThisQuarter ? 'access revoked' : 'nobody has left yet' },
  ]

  const duplicate = duplicates[0]

  return (
    <div className="space-y-6">
      <PageHeader
        display
        eyebrow="People · Joiners & leavers"
        title="Onboarding & offboarding"
        subtitle="New joiner checklists, resignations, notice periods and exit checklists."
        actions={
          canSeeOnboarding && (
            <SegmentedControl
              ariaLabel="Joiners and leavers"
              value={view}
              onChange={setView}
              options={[
                { id: 'offboarding', label: 'Offboarding', count: open.length, accentCount: true },
                { id: 'onboarding', label: 'Onboarding', count: onboardingOpen },
              ]}
            />
          )
        }
      />

      {view === 'onboarding' && canSeeOnboarding ? (
        <OnboardingList />
      ) : (
        <>
          <StatStrip items={stats} loading={isLoading} />

          {duplicate && (
            <section role="alert" className="flex flex-col gap-3 rounded-surface border border-warning-dot/40 bg-warning-bg px-4 py-3 sm:flex-row sm:items-center">
              <AlertTriangle size={18} className="shrink-0 text-warning-text" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-on-surface">
                  {duplicate[0].employee.name} has {duplicate.length} open resignations
                </p>
                <p className="text-xs text-on-surface-variant">
                  Last working day{' '}
                  {duplicate.map((exit, index) => `${shortDate(lastDayOf(exit))} (${EXIT_STATUS_LABEL[exit.status] === 'Notice period' ? 'in notice' : EXIT_STATUS_LABEL[exit.status].toLowerCase()})${index < duplicate.length - 2 ? ', ' : index === duplicate.length - 2 ? ' and' : ''}`).join('')}. Keep one and withdraw the{' '}
                  {duplicate.length === 2 ? 'other' : 'others'}.
                </p>
              </div>
              <button type="button" onClick={() => setResolving(true)} className="h-10 shrink-0 rounded-full border border-border-base bg-surface-container-lowest px-5 text-sm font-semibold text-on-surface transition hover:bg-page">
                Resolve duplicate
              </button>
            </section>
          )}

          {isLoading ? (
            <SkeletonRegion label="Loading exits" className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <div className="rounded-surface border border-border-base bg-surface-container-lowest p-5">
                <SkeletonText lines={6} />
              </div>
              <div className="rounded-surface border border-border-base bg-surface-container-lowest p-5">
                <SkeletonText lines={8} />
              </div>
            </SkeletonRegion>
          ) : error ? (
            <ErrorState message={getApiErrorMessage(error, 'Could not load exits.')} />
          ) : exits.length === 0 ? (
            <div className="rounded-surface border border-dashed border-border-base bg-surface-container-lowest">
              <EmptyState message="No exits to show." hint="Resignations and exits that are started appear here." />
            </div>
          ) : (
            <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <section aria-label="Exits" className="overflow-hidden rounded-surface border border-border-base bg-surface-container-lowest shadow-sm">
                <div className="flex flex-wrap gap-2 border-b border-border-base bg-page/60 p-3" role="tablist" aria-label="Filter by status">
                  {FILTERS.map((item) => {
                    const count = item.id === 'ALL' ? exits.length : exits.filter((exit) => exit.status === item.id).length
                    const active = filter === item.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setFilter(item.id)}
                        className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition ${
                          active ? 'border-accent bg-accent-tint-2 text-accent-on-tint' : count === 0 ? 'border-border-base bg-surface-container-lowest text-outline' : 'border-border-base bg-surface-container-lowest text-on-surface hover:border-outline'
                        }`}
                      >
                        {item.label}
                        <span className="tabular-nums opacity-70">{count}</span>
                      </button>
                    )
                  })}
                </div>

                {visible.length === 0 ? (
                  <EmptyState message="No exits in this status." />
                ) : (
                  <ul className="divide-y divide-border-base">
                    {visible.map((exit) => {
                      const pill = STATUS_PILL[exit.status]
                      const isSelected = exit.id === selected?.id
                      return (
                        <li key={exit.id}>
                          <button
                            type="button"
                            onClick={() => setOpenId(exit.id)}
                            aria-current={isSelected}
                            className={`flex w-full items-start gap-3 border-l-[3px] px-4 py-3.5 text-left transition-colors ${isSelected ? 'border-accent bg-accent-tint-2' : 'border-transparent hover:bg-page/60'}`}
                          >
                            <Avatar name={exit.employee.name} size="sm" />
                            <span className="min-w-0 flex-1">
                              <span className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                                <span className="flex min-w-0 items-center gap-2">
                                  <span className="truncate text-sm font-semibold text-on-surface">{exit.employee.name}</span>
                                  {duplicateIds.has(exit.id) && <span className="rounded bg-warning/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-warning-text">Duplicate</span>}
                                </span>
                                <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${pill.className}`}>
                                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: pill.dot }} aria-hidden="true" />
                                  {EXIT_STATUS_LABEL[exit.status]}
                                </span>
                              </span>
                              <span className="mt-0.5 block text-xs text-on-surface-variant">
                                {[exit.employee.employeeCode, exit.employee.department, EXIT_TYPE_LABEL[exit.type]].filter(Boolean).join(' · ')}
                              </span>
                              <span className="mt-2.5 flex items-center gap-3">
                                <span className="flex-1">
                                  <ProgressSegments exit={exit} />
                                </span>
                                <span className="shrink-0 text-xs text-on-surface-variant">
                                  Last day <span className="font-semibold text-on-surface">{shortDate(lastDayOf(exit))}</span>
                                  {isOpen(exit) && ` · ${daysLeftLabel(exit)}`}
                                </span>
                              </span>
                            </span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </section>

              {selected && <ExitDetail key={selected.id} exitId={selected.id} />}
            </div>
          )}

          {resolving && duplicate && <ResolveDuplicateDialog group={duplicate} onClose={() => setResolving(false)} />}
        </>
      )}
    </div>
  )
}

export default OffboardingPage
