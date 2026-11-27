import { DateDialog } from './DateDialog'
import {
  EXIT_TYPE_LABEL,
  approveExit,
  changeExitLastDay,
  closeExit,
  fetchExit,
  rejectExit,
  revokeExitAccess,
  withdrawExit,
} from '@/features/exit/api/exit'
import HandoverCard from '@/features/exit/components/HandoverCard'
import LettersCard from '@/features/exit/components/LettersCard'
import NoteDialog from '@/features/exit/components/NoteDialog'
import SettlementCard from '@/features/exit/components/SettlementCard'
import {
  ROLE_LABEL,
  SEGMENT_COLOR,
  day,
  daysLeftLabel,
  isOpen,
  lastDayOf,
  pillButton,
  shortDate,
  stepsOf,
  today,
} from '@/features/exit/utils/exitProgress'
import type { Checklist, ChecklistItemStatus } from '@/features/onboarding/components/ChecklistCard'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import Avatar from '@/shared/components/ui/Avatar'
import { SkeletonRegion, SkeletonText } from '@/shared/components/ui/Skeleton'
import { ErrorState } from '@/shared/components/ui/States'
import { useAuth } from '@/shared/context/AuthContext'
import { useConfirm } from '@/shared/context/confirmContext'
import { formatDate } from '@/shared/utils/format'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { differenceInCalendarDays, format } from 'date-fns'
import { Check, Circle } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

export const ExitDetail = ({ exitId }: { exitId: string }) => {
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
    mutationFn: async ({ id, status }: { id: string; status: ChecklistItemStatus }) =>
      (await api.patch<Checklist>(`/checklist-items/${id}`, { status })).data,
    onSuccess: refresh,
    onError: (err) => toastApiError(err, 'Could not update the checklist item.'),
  })

  if (isLoading) {
    return (
      <SkeletonRegion
        label="Loading exit"
        className="rounded-surface border border-border-base bg-surface-container-lowest p-6"
      >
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
      message:
        exit.status === 'NOTICE_PERIOD'
          ? 'The offboarding checklist is cancelled and their exit date is cleared. They stay on the payroll.'
          : 'The request is closed and no offboarding starts.',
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
    <section
      aria-label="Exit details"
      className="rounded-surface border border-border-base bg-surface-container-lowest p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-wrap items-start gap-4">
        <Avatar name={exit.employee.name} size="lg" />
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-semibold text-on-surface">{exit.employee.name}</h2>
          <p className="text-sm text-on-surface-variant">
            {[
              exit.employee.employeeCode,
              exit.employee.designation ?? exit.employee.department,
              `${exit.type === 'RESIGNATION' ? 'resigned' : EXIT_TYPE_LABEL[exit.type].toLowerCase()} ${shortDate(exit.submittedAt)}`,
            ]
              .filter(Boolean)
              .join(' · ')}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-on-surface-variant">
            {exit.approvedLastDay ? 'Last working day' : 'Requested last day'}
          </p>
          <p className="text-2xl font-semibold tracking-tight text-on-surface">
            {format(day(lastDayOf(exit)), 'd MMM yyyy')}
          </p>
          {exit.status !== 'CLOSED' && exit.status !== 'REJECTED' && exit.status !== 'WITHDRAWN' && (
            <p className="text-sm text-on-surface-variant">{daysLeftLabel(exit)}</p>
          )}
        </div>
      </div>

      <ol className="mt-5 grid grid-cols-2 gap-3 rounded-surface bg-page p-3 sm:grid-cols-5" aria-label="Progress">
        {steps.map((step) => (
          <li key={step.label}>
            <span
              className="mb-2 block h-1 rounded-full"
              style={{
                backgroundColor:
                  step.state === 'current' && !(exit.status === 'NOTICE_PERIOD')
                    ? 'var(--warning-dot)'
                    : SEGMENT_COLOR[step.state],
              }}
            />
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
        <p className="mt-4 rounded-control bg-danger/10 px-4 py-3 text-sm text-danger-text">
          This resignation was rejected{exit.decisionNote ? `: ${exit.decisionNote}` : '.'}
        </p>
      )}
      {exit.status === 'WITHDRAWN' && (
        <p className="mt-4 rounded-control bg-page px-4 py-3 text-sm text-on-surface-variant">
          This resignation was withdrawn.
        </p>
      )}

      {exit.reason && (
        <div className="mt-5">
          <h3 className="text-[11px] font-semibold uppercase tracking-wide text-on-surface-variant">Reason</h3>
          <p className="mt-1.5 whitespace-pre-wrap rounded-control bg-page px-4 py-3 text-sm text-on-surface">
            {exit.reason}
          </p>
        </div>
      )}

      {exit.checklist ? (
        <div className="mt-5">
          <div className="flex items-baseline justify-between">
            <h3 className="text-sm font-semibold text-on-surface">Exit checklist</h3>
            <span className="text-xs font-semibold text-on-surface-variant">
              {items.filter((item) => item.status === 'DONE' || item.status === 'SKIPPED').length} of {items.length}{' '}
              done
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
                    onChange={() =>
                      updateItem.mutate({ id: item.id, status: item.status === 'DONE' ? 'PENDING' : 'DONE' })
                    }
                    aria-label={`${item.status === 'DONE' ? 'Reopen' : 'Mark done'}: ${item.title}`}
                    className="h-5 w-5 shrink-0 cursor-pointer rounded accent-success-dot disabled:cursor-not-allowed"
                  />
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-sm font-semibold ${closed ? 'text-on-surface-variant line-through' : 'text-on-surface'}`}
                    >
                      {item.title}
                    </p>
                    {item.description && <p className="text-xs text-on-surface-variant">{item.description}</p>}
                    {item.overdue && !closed && (
                      <p className="text-xs font-semibold text-danger-text">Overdue · due {formatDate(item.dueDate)}</p>
                    )}
                  </div>
                  {item.assigneeRole && (
                    <span className="shrink-0 text-xs text-on-surface-variant">
                      {ROLE_LABEL[item.assigneeRole] ?? item.assigneeRole}
                    </span>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      ) : (
        waiting && (
          <p className="mt-5 rounded-control bg-page px-4 py-3 text-sm text-on-surface-variant">
            The exit checklist starts once HR approves the resignation.
          </p>
        )
      )}

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border-base pt-5">
        {waiting && (
          <>
            <button
              type="button"
              onClick={() => setDialog('approve')}
              className={`${pillButton} bg-accent text-on-accent hover:bg-accent-hover`}
            >
              Approve
            </button>
            <button
              type="button"
              onClick={() => setDialog('reject')}
              className={`${pillButton} border border-danger-text/40 text-danger-text hover:bg-danger-text/10`}
            >
              Reject
            </button>
          </>
        )}
        {exit.status === 'NOTICE_PERIOD' && (
          <>
            <button
              type="button"
              disabled={revoke.isPending}
              onClick={() => void handleRevoke()}
              className={`${pillButton} bg-accent text-on-accent hover:bg-accent-hover`}
            >
              {days > 0 ? 'Revoke access early' : 'Revoke access'}
            </button>
            <button
              type="button"
              onClick={() => setDialog('last-day')}
              className={`${pillButton} border border-border-base text-on-surface hover:bg-page`}
            >
              Change last day
            </button>
          </>
        )}
        {exit.status === 'CLEARED' && (
          <button
            type="button"
            disabled={close.isPending}
            onClick={() => close.mutate()}
            className={`${pillButton} bg-accent text-on-accent hover:bg-accent-hover`}
          >
            Close exit
          </button>
        )}
        {isOpen(exit) && (
          <button
            type="button"
            disabled={withdraw.isPending}
            onClick={() => void handleWithdraw()}
            className={`${pillButton} px-4 text-danger-text hover:bg-danger-text/10`}
          >
            Withdraw resignation
          </button>
        )}
      </div>
      {exit.status === 'NOTICE_PERIOD' && (
        <p className="mt-2 text-xs text-on-surface-variant">
          Access is also revoked automatically once the last working day has passed.
        </p>
      )}
      {exit.status === 'SUBMITTED' && exit.employee.reportingManager && (
        <p className="mt-2 text-xs text-on-surface-variant">
          The manager has not signed off yet. You can approve directly if they are unavailable.
        </p>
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
