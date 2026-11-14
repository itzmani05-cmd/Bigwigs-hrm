import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { toast } from 'sonner'
import OnboardingList from '../../components/checklist/OnboardingList'
import Tabs from '../../components/ui/Tabs'
import ChecklistCard, { type Checklist, type ChecklistItemStatus } from '../../components/checklist/ChecklistCard'
import NoteDialog from '../../components/exit/NoteDialog'
import HandoverCard from '../../components/exit/HandoverCard'
import LettersCard from '../../components/exit/LettersCard'
import SettlementCard from '../../components/exit/SettlementCard'
import Badge from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import Drawer from '../../components/ui/Drawer'
import { Modal } from '../../components/ui/Modal'
import PageHeader from '../../components/ui/PageHeader'
import { EmptyState, ErrorState } from '../../components/ui/States'
import { TableSkeleton } from '../../components/ui/Skeleton'
import { useAuth } from '../../context/AuthContext'
import { useConfirm } from '../../context/confirmContext'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import {
  approveExit,
  closeExit,
  EXIT_BADGE_STATUS,
  EXIT_STATUS_LABEL,
  EXIT_TYPE_LABEL,
  fetchExit,
  fetchExits,
  rejectExit,
  revokeExitAccess,
  type EmployeeExit,
  type EmployeeExitDetail,
  type ExitStatus,
} from '../../lib/exitApi'
import { formatDate } from '../../lib/format'
import { inputClass } from '../../components/ui/formStyles'

const FILTERS: Array<{ id: ExitStatus | 'ALL'; label: string }> = [
  { id: 'ALL', label: 'All' },
  { id: 'SUBMITTED', label: 'Awaiting manager' },
  { id: 'MANAGER_APPROVED', label: 'Awaiting HR' },
  { id: 'NOTICE_PERIOD', label: 'Notice period' },
  { id: 'CLEARED', label: 'Access revoked' },
  { id: 'CLOSED', label: 'Closed' },
]

const ApproveDialog = ({
  exit,
  pending,
  onSubmit,
  onClose,
}: {
  exit: EmployeeExitDetail
  pending: boolean
  onSubmit: (body: { lastWorkingDay: string }) => void
  onClose: () => void
}) => {
  const [lastDay, setLastDay] = useState(exit.requestedLastDay.slice(0, 10))
  return (
    <Modal title={`Approve ${exit.employee.name}'s exit`} onClose={onClose}>
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit({ lastWorkingDay: lastDay })
        }}
      >
        <div>
          <label htmlFor="approve-last-day" className="mb-1 block text-sm font-semibold text-on-surface">
            Last working day
          </label>
          <input
            id="approve-last-day"
            type="date"
            value={lastDay}
            onChange={(event) => setLastDay(event.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-caption text-on-surface-variant">
            Requested {formatDate(exit.requestedLastDay)}. Approving starts the offboarding checklist and sets their
            exit date for payroll.
          </p>
        </div>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-control px-4 py-2 text-sm font-semibold text-on-surface-variant hover:bg-surface-container-low"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!lastDay || pending}
            className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary hover:bg-primary-container disabled:opacity-50"
          >
            {pending ? 'Approving…' : 'Approve'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

const ExitDrawer = ({ exitId, onClose }: { exitId: string; onClose: () => void }) => {
  const queryClient = useQueryClient()
  const confirm = useConfirm()
  const { hasPermission } = useAuth()
  const [dialog, setDialog] = useState<'approve' | 'reject' | null>(null)
  const queryKey = ['exit', exitId]

  const { data: exit, isLoading, error } = useQuery({ queryKey, queryFn: () => fetchExit(exitId) })

  const refresh = () => {
    void queryClient.invalidateQueries({ queryKey: ['exit'] })
  }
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
  const updateItem = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: ChecklistItemStatus }) =>
      (await api.patch<Checklist>(`/checklist-items/${id}`, { status })).data,
    onSuccess: refresh,
    onError: (err) => toastApiError(err, 'Could not update the checklist item.'),
  })

  const handleRevoke = async () => {
    if (!exit) return
    const early = Boolean(exit.approvedLastDay) && new Date(exit.approvedLastDay!) > new Date()
    const ok = await confirm({
      title: `Revoke ${exit.employee.name}'s access?`,
      message: `${early ? 'Their last working day has not arrived yet. ' : ''}They will be signed out, unable to log in, and removed from teams and projects. This cannot be undone from here.`,
      confirmLabel: 'Revoke access',
      tone: 'danger',
    })
    if (ok) revoke.mutate(early)
  }

  return (
    <Drawer
      title={exit?.employee.name ?? 'Exit'}
      subtitle={exit ? `${exit.employee.employeeCode} · ${exit.employee.designation ?? 'No designation'}` : undefined}
      onClose={onClose}
      widthClassName="max-w-2xl"
    >
      {isLoading && <TableSkeleton />}
      {error && <ErrorState message={getApiErrorMessage(error, 'Could not load this exit.')} />}
      {exit && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <Badge status={EXIT_BADGE_STATUS[exit.status]} label={EXIT_STATUS_LABEL[exit.status]} />
            <span className="text-sm text-on-surface-variant">{EXIT_TYPE_LABEL[exit.type]}</span>
          </div>

          <dl className="grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-label-caps text-outline">Last working day</dt>
              <dd className="mt-0.5 text-on-surface">
                {formatDate(exit.approvedLastDay ?? exit.requestedLastDay)}
                {!exit.approvedLastDay && <span className="text-on-surface-variant"> (requested)</span>}
              </dd>
            </div>
            <div>
              <dt className="text-label-caps text-outline">Reporting manager</dt>
              <dd className="mt-0.5 text-on-surface">{exit.employee.reportingManager?.name ?? '—'}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-label-caps text-outline">Reason</dt>
              <dd className="mt-0.5 whitespace-pre-wrap text-on-surface">{exit.reason}</dd>
            </div>
            {exit.decisionNote && (
              <div className="sm:col-span-2">
                <dt className="text-label-caps text-outline">Decision note</dt>
                <dd className="mt-0.5 whitespace-pre-wrap text-on-surface">{exit.decisionNote}</dd>
              </div>
            )}
          </dl>

          <div className="flex flex-wrap gap-2">
            {(exit.status === 'SUBMITTED' || exit.status === 'MANAGER_APPROVED') && (
              <>
                <button
                  type="button"
                  onClick={() => setDialog('approve')}
                  className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary hover:bg-primary-container"
                >
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => setDialog('reject')}
                  className="rounded-control border border-border-base px-4 py-2 text-sm font-semibold text-danger-text hover:bg-danger/10"
                >
                  Reject
                </button>
              </>
            )}
            {exit.status === 'NOTICE_PERIOD' && (
              <button
                type="button"
                disabled={revoke.isPending}
                onClick={() => void handleRevoke()}
                className="rounded-control bg-danger px-4 py-2 text-sm font-semibold text-on-primary hover:opacity-90 disabled:opacity-50"
              >
                Revoke access
              </button>
            )}
            {exit.status === 'CLEARED' && (
              <button
                type="button"
                disabled={close.isPending}
                onClick={() => close.mutate()}
                className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary hover:bg-primary-container disabled:opacity-50"
              >
                Close exit
              </button>
            )}
          </div>
          {exit.status === 'SUBMITTED' && exit.employee.reportingManager && (
            <p className="text-caption text-on-surface-variant">
              The manager has not signed off yet. You can approve directly if they are unavailable.
            </p>
          )}

          {(exit.status === 'MANAGER_APPROVED' || exit.status === 'NOTICE_PERIOD') && (
            <HandoverCard exitId={exit.id} employeeId={exit.employeeId} />
          )}

          {(exit.status === 'NOTICE_PERIOD' || exit.status === 'CLEARED' || exit.status === 'CLOSED') && (
            <SettlementCard exitId={exit.id} canPrepare={exit.status !== 'CLOSED'} />
          )}

          {(exit.status === 'CLEARED' || exit.status === 'CLOSED') && (
            <LettersCard exitId={exit.id} canIssue={exit.status === 'CLEARED'} />
          )}

          {exit.checklist && (
            <ChecklistCard
              title="Offboarding checklist"
              checklist={exit.checklist}
              canUpdate={hasPermission('checklists:update')}
              updating={updateItem.isPending}
              onUpdate={(id, status) => updateItem.mutate({ id, status })}
            />
          )}
        </div>
      )}

      {exit && dialog === 'approve' && (
        <ApproveDialog
          exit={exit}
          pending={approve.isPending}
          onClose={() => setDialog(null)}
          onSubmit={(body) => approve.mutate(body)}
        />
      )}
      {exit && dialog === 'reject' && (
        <NoteDialog
          title={`Reject ${exit.employee.name}'s exit`}
          label="Reason for rejecting"
          confirmLabel="Reject"
          pending={reject.isPending}
          onClose={() => setDialog(null)}
          onSubmit={(note) => reject.mutate(note)}
        />
      )}
    </Drawer>
  )
}

const OffboardingPage = () => {
  const { hasPermission } = useAuth()
  const canSeeOnboarding = hasPermission('checklists:read')
  const [view, setView] = useState<'offboarding' | 'onboarding'>('offboarding')
  const [filter, setFilter] = useState<ExitStatus | 'ALL'>('ALL')
  const [openId, setOpenId] = useState<string | null>(null)

  const {
    data: exits = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ['exit', 'list', filter],
    queryFn: () => fetchExits(filter === 'ALL' ? undefined : filter),
  })

  return (
    <div className="space-y-6">
      <PageHeader
        title="Onboarding & Offboarding"
        subtitle="New joiner checklists, resignations, notice periods and exit checklists."
      />

      {canSeeOnboarding && (
        <Tabs
          tabs={[
            { id: 'offboarding' as const, label: 'Offboarding' },
            { id: 'onboarding' as const, label: 'Onboarding' },
          ]}
          value={view}
          onChange={setView}
        />
      )}

      {view === 'onboarding' && canSeeOnboarding ? (
        <OnboardingList />
      ) : (
        <>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by status">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={filter === item.id}
                onClick={() => setFilter(item.id)}
                className={`rounded-full border px-3 py-1 text-caption font-semibold transition ${
                  filter === item.id
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border-base text-on-surface-variant hover:bg-surface-container-low'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <Card className="p-0">
            {isLoading ? (
              <div className="p-5">
                <TableSkeleton />
              </div>
            ) : error ? (
              <div className="p-5">
                <ErrorState message={getApiErrorMessage(error, 'Could not load exits.')} />
              </div>
            ) : exits.length === 0 ? (
              <EmptyState message="No exits to show." hint="Resignations and exits that are started appear here." />
            ) : (
              <div className="overflow-x-auto table-scroll">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-border-base bg-surface-container-low text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                    <tr>
                      <th className="px-5 py-3">Employee</th>
                      <th className="px-5 py-3">Type</th>
                      <th className="px-5 py-3">Last working day</th>
                      <th className="px-5 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-base">
                    {exits.map((exit: EmployeeExit) => (
                      <tr
                        key={exit.id}
                        tabIndex={0}
                        onClick={() => setOpenId(exit.id)}
                        onKeyDown={(event) => event.key === 'Enter' && setOpenId(exit.id)}
                        className="cursor-pointer hover:bg-surface-container-low"
                      >
                        <td className="px-5 py-3">
                          <p className="font-semibold text-on-surface">{exit.employee.name}</p>
                          <p className="text-caption text-on-surface-variant">
                            {exit.employee.employeeCode}
                            {exit.employee.department ? ` · ${exit.employee.department}` : ''}
                          </p>
                        </td>
                        <td className="px-5 py-3 text-on-surface-variant">{EXIT_TYPE_LABEL[exit.type]}</td>
                        <td className="px-5 py-3 text-on-surface-variant">
                          {formatDate(exit.approvedLastDay ?? exit.requestedLastDay)}
                        </td>
                        <td className="px-5 py-3">
                          <Badge status={EXIT_BADGE_STATUS[exit.status]} label={EXIT_STATUS_LABEL[exit.status]} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>

          {openId && <ExitDrawer exitId={openId} onClose={() => setOpenId(null)} />}
        </>
      )}
    </div>
  )
}

export default OffboardingPage
