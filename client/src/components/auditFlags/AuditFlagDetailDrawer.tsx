import { useState } from 'react'
import { toast } from 'sonner'
import { formatMinutes } from '../../lib/duration'
import { FLAG_TYPE_LABELS, updateAuditFlagStatus, type AuditFlag } from '../../lib/auditFlagsMock'
import Badge from '../ui/Badge'
import Drawer from '../ui/Drawer'
import DismissFlagModal from './DismissFlagModal'
import PriorityIndicator from './PriorityIndicator'
import ResolveFlagModal from './ResolveFlagModal'

const dateTime = (value: string) =>
  new Date(value).toLocaleString(undefined, { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })

const time = (value: string | null) =>
  value ? new Date(value).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—'

const SectionLabel = ({ children }: { children: string }) => (
  <h3 className="text-label-caps mb-2 uppercase text-on-surface-variant">{children}</h3>
)

const AuditFlagDetailDrawer = ({
  flag,
  onClose,
  onUpdate,
}: {
  flag: AuditFlag
  onClose: () => void
  onUpdate: (flag: AuditFlag) => void
}) => {
  const [resolving, setResolving] = useState(false)
  const [dismissing, setDismissing] = useState(false)
  const [markingReview, setMarkingReview] = useState(false)

  const isClosed = flag.status === 'RESOLVED' || flag.status === 'DISMISSED'

  const handleMarkUnderReview = async () => {
    setMarkingReview(true)
    try {
      const updated = await updateAuditFlagStatus(flag.id, 'UNDER_REVIEW', 'Marked Under Review')
      onUpdate(updated)
      toast.success('Flag marked as under review')
    } catch {
      toast.error('Could not update this flag.')
    } finally {
      setMarkingReview(false)
    }
  }

  return (
    <>
      <Drawer
        title={
          <span className="flex items-center gap-2">
            Audit Flag
            <span className="text-on-surface-variant">{flag.id}</span>
          </span>
        }
        subtitle={
          <span className="flex items-center gap-2">
            <PriorityIndicator priority={flag.priority} />
            <Badge status={flag.status} />
          </span>
        }
        onClose={onClose}
        footer={
          isClosed ? (
            <p className="text-center text-sm text-on-surface-variant">
              This flag is {flag.status === 'RESOLVED' ? 'resolved' : 'dismissed'} — no further action needed.
            </p>
          ) : (
            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={handleMarkUnderReview}
                disabled={markingReview || flag.status === 'UNDER_REVIEW'}
                className="rounded-lg border border-border-base px-3 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low disabled:opacity-50"
              >
                Mark Under Review
              </button>
              <button
                type="button"
                onClick={() => setDismissing(true)}
                className="rounded-lg border border-border-base px-3 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
              >
                Dismiss
              </button>
              <button
                type="button"
                onClick={() => setResolving(true)}
                className="rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
              >
                Resolve Flag
              </button>
            </div>
          )
        }
      >
        <div className="flex flex-col gap-5">
          <div>
            <SectionLabel>Employee</SectionLabel>
            <p className="text-body-semibold text-on-surface">{flag.employeeName}</p>
            <p className="text-sm text-on-surface-variant">
              {flag.employeeCode}
              {flag.designation ? ` · ${flag.designation}` : ''}
            </p>
          </div>

          <div className="border-t border-border-base pt-4">
            <SectionLabel>Flag Type</SectionLabel>
            <p className="text-sm text-on-surface">{FLAG_TYPE_LABELS[flag.flagType]}</p>
            <p className="mt-1 text-xs text-on-surface-variant">Detected {dateTime(flag.detectedAt)}</p>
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
              <dd className="text-right">
                <Badge status={flag.attendanceStatus} />
              </dd>
            </dl>
          </div>

          <div className="border-t border-border-base pt-4">
            <SectionLabel>Related Work Sessions</SectionLabel>
            {flag.workSessions.length === 0 ? (
              <p className="text-sm text-on-surface-variant">No work sessions recorded.</p>
            ) : (
              <ul className="flex flex-col gap-1.5">
                {flag.workSessions.map((session, index) => (
                  <li
                    key={index}
                    className="flex items-center justify-between rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm"
                  >
                    <span className="text-on-surface">
                      {time(session.startedAt)} → {time(session.endedAt)}
                    </span>
                    <span className="text-on-surface-variant">
                      {session.durationMinutes != null ? formatMinutes(session.durationMinutes) : '—'}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="border-t border-border-base pt-4">
            <SectionLabel>Why was this flagged?</SectionLabel>
            <p className="text-sm text-on-surface">{flag.reason}</p>
          </div>

          <div className="border-t border-border-base pt-4">
            <SectionLabel>Audit Information</SectionLabel>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              <dt className="text-on-surface-variant">Detected by</dt>
              <dd className="text-right text-on-surface">{flag.detectedBy}</dd>
              <dt className="text-on-surface-variant">Assigned to</dt>
              <dd className="text-right text-on-surface">{flag.assignedTo ?? '—'}</dd>
              <dt className="text-on-surface-variant">Created</dt>
              <dd className="text-right text-on-surface">{dateTime(flag.detectedAt)}</dd>
              <dt className="text-on-surface-variant">Last updated</dt>
              <dd className="text-right text-on-surface">{dateTime(flag.updatedAt)}</dd>
            </dl>
          </div>

          <div className="border-t border-border-base pt-4">
            <SectionLabel>Timeline</SectionLabel>
            <ul className="flex flex-col gap-3">
              {flag.timeline.map((entry, index) => (
                <li key={index} className="flex gap-3 text-sm">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <div>
                    <p className="text-on-surface">{entry.label}</p>
                    <p className="text-xs text-on-surface-variant">{dateTime(entry.at)}</p>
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
