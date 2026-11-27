import { todayKeyInCompanyZone } from '@/features/attendance/api/attendanceQueries'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { addDays, format } from 'date-fns'
import { useState } from 'react'
import { toast } from 'sonner'
import ChecklistCard from '@/features/onboarding/components/ChecklistCard'
import NoteDialog from '@/features/exit/components/NoteDialog'
import Badge from '@/shared/components/ui/Badge'
import { Card, CardHeader } from '@/shared/components/ui/Card'
import PageHeader from '@/shared/components/ui/PageHeader'
import { DetailPageSkeleton } from '@/shared/components/ui/Skeleton'
import { ErrorState } from '@/shared/components/ui/States'
import { useConfirm } from '@/shared/context/confirmContext'
import { getApiErrorMessage, toastApiError } from '@/shared/api/client'
import {
  EXIT_BADGE_STATUS,
  EXIT_STATUS_LABEL,
  fetchMyExit,
  fetchTeamExits,
  managerApproveExit,
  rejectExit,
  submitExit,
  withdrawExit,
  type EmployeeExit,
} from '@/features/exit/api/exit'
import { formatDate } from '@/shared/utils/format'
import { inputClass } from '@/shared/components/ui/formStyles'

const DEFAULT_NOTICE_DAYS = 30
const WITHDRAWABLE = ['SUBMITTED', 'MANAGER_APPROVED', 'NOTICE_PERIOD']

const ResignForm = ({ onDone }: { onDone: () => void }) => {
  const minDay = todayKeyInCompanyZone()
  const [reason, setReason] = useState('')
  const [lastDay, setLastDay] = useState(format(addDays(new Date(), DEFAULT_NOTICE_DAYS), 'yyyy-MM-dd'))

  const submit = useMutation({
    mutationFn: () => submitExit({ reason: reason.trim(), requestedLastDay: lastDay }),
    onSuccess: () => {
      toast.success('Your resignation was submitted.')
      onDone()
    },
    onError: (err) => toastApiError(err, 'Could not submit your resignation.'),
  })

  return (
    <Card>
      <CardHeader title="Submit your resignation" subtitle="Your manager and HR will review it." />
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault()
          submit.mutate()
        }}
      >
        <div>
          <label htmlFor="resign-reason" className="mb-1 block text-sm font-semibold text-on-surface">
            Reason
          </label>
          <textarea
            id="resign-reason"
            rows={4}
            maxLength={2000}
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            className={inputClass}
          />
        </div>
        <div className="max-w-xs">
          <label htmlFor="resign-last-day" className="mb-1 block text-sm font-semibold text-on-surface">
            Requested last working day
          </label>
          <input
            id="resign-last-day"
            type="date"
            min={minDay}
            value={lastDay}
            onChange={(event) => setLastDay(event.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-caption text-on-surface-variant">
            The standard notice period is {DEFAULT_NOTICE_DAYS} days. HR confirms the final date.
          </p>
        </div>
        <button
          type="submit"
          disabled={reason.trim().length < 3 || !lastDay || submit.isPending}
          className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary hover:bg-primary-container disabled:opacity-50"
        >
          {submit.isPending ? 'Submitting…' : 'Submit resignation'}
        </button>
      </form>
    </Card>
  )
}

const TeamExits = () => {
  const queryClient = useQueryClient()
  const [rejecting, setRejecting] = useState<EmployeeExit | null>(null)
  const { data: exits = [] } = useQuery({ queryKey: ['exit', 'team'], queryFn: fetchTeamExits })

  const refresh = () => queryClient.invalidateQueries({ queryKey: ['exit'] })
  const approve = useMutation({
    mutationFn: managerApproveExit,
    onSuccess: () => {
      toast.success('Approved. HR will give the final approval.')
      void refresh()
    },
    onError: (err) => toastApiError(err, 'Could not approve.'),
  })
  const reject = useMutation({
    mutationFn: ({ id, note }: { id: string; note: string }) => rejectExit(id, note),
    onSuccess: () => {
      setRejecting(null)
      void refresh()
    },
    onError: (err) => toastApiError(err, 'Could not reject.'),
  })

  if (exits.length === 0) return null

  return (
    <Card>
      <CardHeader title="Your team" subtitle="Resignations from people who report to you." />
      <ul className="divide-y divide-border-base">
        {exits.map((exit) => (
          <li key={exit.id} className="flex flex-wrap items-center gap-3 py-3">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-on-surface">{exit.employee.name}</p>
              <p className="text-caption text-on-surface-variant">
                Requested last day {formatDate(exit.requestedLastDay)} · {exit.reason}
              </p>
            </div>
            <Badge status={EXIT_BADGE_STATUS[exit.status]} label={EXIT_STATUS_LABEL[exit.status]} />
            {exit.status === 'SUBMITTED' && (
              <div className="flex gap-1">
                <button
                  type="button"
                  disabled={approve.isPending}
                  onClick={() => approve.mutate(exit.id)}
                  className="rounded-control px-2.5 py-1 text-caption font-semibold text-primary hover:bg-primary/10 disabled:opacity-50"
                >
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => setRejecting(exit)}
                  className="rounded-control px-2.5 py-1 text-caption font-semibold text-danger-text hover:bg-danger/10"
                >
                  Reject
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
      {rejecting && (
        <NoteDialog
          title={`Reject ${rejecting.employee.name}'s resignation`}
          label="Reason for rejecting"
          confirmLabel="Reject"
          pending={reject.isPending}
          onClose={() => setRejecting(null)}
          onSubmit={(note) => reject.mutate({ id: rejecting.id, note })}
        />
      )}
    </Card>
  )
}

/** `embedded` hides the page title when the page sits inside another page (the profile tab). */
const ExitPage = ({ embedded = false }: { embedded?: boolean }) => {
  const queryClient = useQueryClient()
  const confirm = useConfirm()
  const { data: mine, isLoading, error } = useQuery({ queryKey: ['exit', 'mine'], queryFn: fetchMyExit })

  const withdraw = useMutation({
    mutationFn: withdrawExit,
    onSuccess: () => {
      toast.success('Your resignation was withdrawn.')
      void queryClient.invalidateQueries({ queryKey: ['exit'] })
    },
    onError: (err) => toastApiError(err, 'Could not withdraw.'),
  })

  if (isLoading) return <DetailPageSkeleton />
  if (error) return <ErrorState message={getApiErrorMessage(error, 'Could not load your resignation.')} />

  const active = mine && !['REJECTED', 'WITHDRAWN', 'CLOSED'].includes(mine.status) ? mine : null

  const handleWithdraw = async () => {
    if (!mine) return
    const ok = await confirm({
      title: 'Withdraw your resignation?',
      message: 'Your exit process will be cancelled and you will stay on.',
      confirmLabel: 'Withdraw',
      tone: 'danger',
    })
    if (ok) withdraw.mutate(mine.id)
  }

  return (
    <div className="space-y-6">
      {!embedded && <PageHeader title="Resignation" subtitle="Submit or follow your exit from the company." />}

      {active ? (
        <Card>
          <CardHeader
            title={EXIT_STATUS_LABEL[active.status]}
            subtitle={`Submitted ${formatDate(active.submittedAt)}`}
            action={<Badge status={EXIT_BADGE_STATUS[active.status]} label={EXIT_STATUS_LABEL[active.status]} />}
          />
          <dl className="grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-label-caps text-outline">Last working day</dt>
              <dd className="mt-0.5 text-on-surface">
                {formatDate(active.approvedLastDay ?? active.requestedLastDay)}
                {!active.approvedLastDay && <span className="text-on-surface-variant"> (requested)</span>}
              </dd>
            </div>
            <div>
              <dt className="text-label-caps text-outline">Reason</dt>
              <dd className="mt-0.5 whitespace-pre-wrap text-on-surface">{active.reason}</dd>
            </div>
          </dl>
          {WITHDRAWABLE.includes(active.status) && (
            <button
              type="button"
              onClick={() => void handleWithdraw()}
              disabled={withdraw.isPending}
              className="mt-5 rounded-control border border-border-base px-4 py-2 text-sm font-semibold text-on-surface hover:bg-surface-container-low disabled:opacity-50"
            >
              Withdraw resignation
            </button>
          )}
        </Card>
      ) : (
        <>
          {mine && (mine.status === 'REJECTED' || mine.status === 'WITHDRAWN') && (
            <Card>
              <p className="text-sm text-on-surface">
                Your last resignation was {mine.status === 'REJECTED' ? 'not approved' : 'withdrawn'}.
                {mine.decisionNote && <span className="text-on-surface-variant"> Note: {mine.decisionNote}</span>}
              </p>
            </Card>
          )}
          <ResignForm onDone={() => void queryClient.invalidateQueries({ queryKey: ['exit'] })} />
        </>
      )}

      {active?.checklist && (
        <ChecklistCard
          title="Exit checklist"
          checklist={active.checklist}
          canUpdate={false}
          onUpdate={() => undefined}
        />
      )}

      <TeamExits />
    </div>
  )
}

export default ExitPage
