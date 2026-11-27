import { useMutation, useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { toast } from 'sonner'
import { toastApiError } from '@/shared/api/client'
import {
  assignAuditFlag,
  fetchAuditFlag,
  FLAG_TYPE_LABELS,
  updateAuditFlagStatus,
  type AuditFlag,
} from '@/features/auditFlags/api/auditFlags'
import { formatMinutes } from '@/shared/utils/duration'
import { formatDate, formatDateTime, formatTime } from '@/shared/utils/format'
import Badge from '@/shared/components/ui/Badge'
import Drawer from '@/shared/components/ui/Drawer'
import DismissFlagModal from './DismissFlagModal'
import PriorityIndicator from './PriorityIndicator'
import ResolveFlagModal from './ResolveFlagModal'

const time = (value: string | null) => (value ? formatTime(value) : '—')

const SectionLabel = ({ children }: { children: string }) => (
  <h3 className="text-label-caps mb-2 uppercase text-on-surface-variant">{children}</h3>
)

const selectClass =
  'w-full rounded-control border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

interface AuditFlagDetailDrawerProps {
  flag: AuditFlag
  canManage: boolean
  assignees: { id: string; name: string }[]
  onClose: () => void
  onUpdate: (flag: AuditFlag) => void
}

const AuditFlagDetailDrawer = ({
  flag: initial,
  canManage,
  assignees,
  onClose,
  onUpdate,
}: AuditFlagDetailDrawerProps) => {
  const [resolving, setResolving] = useState(false)
  const [dismissing, setDismissing] = useState(false)

  const { data: flag = initial } = useQuery({
    queryKey: ['audit-flags', 'detail', initial.id],
    queryFn: () => fetchAuditFlag(initial.id),
    initialData: initial,
  })

  const statusMutation = useMutation({
    mutationFn: (status: 'OPEN' | 'UNDER_REVIEW') => updateAuditFlagStatus(flag.id, status),
    onSuccess: (updated) => {
      onUpdate(updated)
      toast.success(updated.status === 'OPEN' ? 'Flag reopened' : 'Flag marked as under review')
    },
    onError: (error) => toastApiError(error, 'Could not update this flag.'),
  })

  const assignMutation = useMutation({
    mutationFn: (assigneeUserId: string | null) => assignAuditFlag(flag.id, assigneeUserId),
    onSuccess: (updated) => {
      onUpdate(updated)
      toast.success(updated.assignedTo ? `Assigned to ${updated.assignedTo}` : 'Flag unassigned')
    },
    onError: (error) => toastApiError(error, 'Could not assign this flag.'),
  })

  const isClosed = flag.status === 'RESOLVED' || flag.status === 'DISMISSED'
  const assigneeOptions =
    flag.assignee && !assignees.some((person) => person.id === flag.assignee!.id)
      ? [flag.assignee, ...assignees]
      : assignees

  const footer = !canManage ? null : isClosed ? (
    <div className="flex items-center justify-between gap-3">
      <p className="text-sm text-on-surface-variant">
        This flag is {flag.status === 'RESOLVED' ? 'resolved' : 'dismissed'}.
      </p>
      <button
        type="button"
        onClick={() => statusMutation.mutate('OPEN')}
        disabled={statusMutation.isPending}
        className="rounded-control border border-border-base px-3 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low disabled:opacity-50"
      >
        Reopen
      </button>
    </div>
  ) : (
    <div className="flex flex-wrap justify-end gap-2">
      <button
        type="button"
        onClick={() => statusMutation.mutate('UNDER_REVIEW')}
        disabled={statusMutation.isPending || flag.status === 'UNDER_REVIEW'}
        className="rounded-control border border-border-base px-3 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low disabled:opacity-50"
      >
        Mark Under Review
      </button>
      <button
        type="button"
        onClick={() => setDismissing(true)}
        className="rounded-control border border-border-base px-3 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
      >
        Dismiss
      </button>
      <button
        type="button"
        onClick={() => setResolving(true)}
        className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
      >
        Resolve Flag
      </button>
    </div>
  )

  return (
    <>
      <Drawer
        title={
          <span className="flex items-center gap-2">
            Audit Flag
            <span className="text-on-surface-variant">{flag.reference}</span>
          </span>
        }
        subtitle={
          <span className="flex items-center gap-2">
            <PriorityIndicator priority={flag.priority} />
            <Badge status={flag.status} />
          </span>
        }
        onClose={onClose}
        footer={footer ?? undefined}
      >
        <div className="flex flex-col gap-5">
          <div>
            <SectionLabel>Employee</SectionLabel>
            <p className="text-body-semibold text-on-surface">{flag.employeeName}</p>
            <p className="text-sm text-on-surface-variant">
              {[flag.employeeCode, flag.designation, flag.departmentName].filter(Boolean).join(' · ')}
            </p>
          </div>

          <div className="border-t border-border-base pt-4">
            <SectionLabel>Flag Type</SectionLabel>
            <p className="text-sm text-on-surface">{FLAG_TYPE_LABELS[flag.flagType]}</p>
            <p className="mt-1 text-xs text-on-surface-variant">
              For {formatDate(flag.attendanceDate)} · detected {formatDateTime(flag.detectedAt)}
            </p>
          </div>

          <div className="border-t border-border-base pt-4">
            <SectionLabel>Why was this flagged?</SectionLabel>
            <p className="text-sm text-on-surface">{flag.reason}</p>
          </div>

          <div className="border-t border-border-base pt-4">
            <SectionLabel>Attendance Details</SectionLabel>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              <dt className="text-on-surface-variant">Check In</dt>
              <dd className="text-right text-on-surface">{time(flag.checkInAt)}</dd>
              <dt className="text-on-surface-variant">Check Out</dt>
              <dd className="text-right text-on-surface">{time(flag.checkOutAt)}</dd>
              <dt className="text-on-surface-variant">Total Worked</dt>
              <dd className="text-right text-on-surface">{formatMinutes(flag.totalWorkMinutes)}</dd>
              <dt className="text-on-surface-variant">Attendance Status</dt>
              <dd className="text-right">{flag.attendanceStatus ? <Badge status={flag.attendanceStatus} /> : '—'}</dd>
            </dl>
          </div>

          <div className="border-t border-border-base pt-4">
            <SectionLabel>Related Work Sessions</SectionLabel>
            {flag.workSessions.length === 0 ? (
              <p className="text-sm text-on-surface-variant">No work sessions recorded.</p>
            ) : (
              <ul className="flex flex-col gap-1.5">
                {flag.workSessions.map((session) => (
                  <li
                    key={session.id}
                    className="flex items-center justify-between rounded-control border border-border-base bg-surface-container-lowest px-3 py-2 text-sm"
                  >
                    <span className="text-on-surface">
                      {time(session.startedAt)} → {session.endedAt ? time(session.endedAt) : 'still running'}
                    </span>
                    <span className="text-on-surface-variant">
                      {session.durationMinutes != null ? formatMinutes(session.durationMinutes) : '—'}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {flag.resolution && (
            <div className="border-t border-border-base pt-4">
              <SectionLabel>Resolution</SectionLabel>
              <p className="text-sm font-semibold text-on-surface">{flag.resolution.type}</p>
              {flag.resolution.note && <p className="mt-1 text-sm text-on-surface">{flag.resolution.note}</p>}
              <p className="mt-1 text-xs text-on-surface-variant">
                {flag.resolution.resolvedBy} · {formatDateTime(flag.resolution.resolvedAt)}
              </p>
            </div>
          )}

          {flag.dismissal && (
            <div className="border-t border-border-base pt-4">
              <SectionLabel>Dismissal</SectionLabel>
              <p className="text-sm font-semibold text-on-surface">{flag.dismissal.reason}</p>
              {flag.dismissal.note && <p className="mt-1 text-sm text-on-surface">{flag.dismissal.note}</p>}
              <p className="mt-1 text-xs text-on-surface-variant">
                {flag.dismissal.dismissedBy} · {formatDateTime(flag.dismissal.dismissedAt)}
              </p>
            </div>
          )}

          <div className="border-t border-border-base pt-4">
            <SectionLabel>Assignment</SectionLabel>
            {canManage && !isClosed ? (
              <select
                value={flag.assignee?.id ?? ''}
                onChange={(event) => assignMutation.mutate(event.target.value || null)}
                disabled={assignMutation.isPending}
                className={selectClass}
                aria-label="Assign flag"
              >
                <option value="">Unassigned</option>
                {assigneeOptions.map((person) => (
                  <option key={person.id} value={person.id}>
                    {person.name}
                  </option>
                ))}
              </select>
            ) : (
              <p className="text-sm text-on-surface">{flag.assignedTo ?? 'Unassigned'}</p>
            )}
          </div>

          <div className="border-t border-border-base pt-4">
            <SectionLabel>Timeline</SectionLabel>
            <ul className="flex flex-col gap-3">
              {flag.timeline.map((entry, index) => (
                <li key={`${entry.at}-${index}`} className="flex gap-3 text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <div>
                    <p className="text-on-surface">{entry.label}</p>
                    <p className="text-xs text-on-surface-variant">
                      {entry.actor} · {formatDateTime(entry.at)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Drawer>

      {resolving && (
        <ResolveFlagModal
          flag={flag}
          onClose={() => setResolving(false)}
          onResolved={(updated) => {
            onUpdate(updated)
            onClose()
          }}
        />
      )}
      {dismissing && (
        <DismissFlagModal
          flag={flag}
          onClose={() => setDismissing(false)}
          onDismissed={(updated) => {
            onUpdate(updated)
            onClose()
          }}
        />
      )}
    </>
  )
}

export default AuditFlagDetailDrawer
