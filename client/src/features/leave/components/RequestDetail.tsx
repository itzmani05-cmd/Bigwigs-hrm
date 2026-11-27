import DecisionForm from './DecisionForm'
import { PersonAvatar } from './PersonAvatar'
import RequestFacts from './RequestFacts'
import TeamAwayStrip from './TeamAwayStrip'
import type { LeaveDecision } from '@/features/leave/hooks/useLeaveDecisions'
import { firstNameOf, nameOf, type PendingRequest } from '@/features/leave/utils/pendingRequests'
import type { LeaveBalance, LeaveRequest } from '@/shared/types/api'
import { formatDate } from '@/shared/utils/format'
import { Link } from 'react-router-dom'

type Props = {
  request: PendingRequest
  canReadPeople: boolean
  balance: LeaveBalance | undefined
  clashes: LeaveRequest[]
  teamSize: number
  comment: string
  onCommentChange: (value: string) => void
  busy: boolean
  onDecide: (action: LeaveDecision) => void
}

/** The right-hand pane: who is asking, for what, who else is away, and the decision. */
const RequestDetail = ({
  request: selected,
  canReadPeople,
  balance,
  clashes,
  teamSize,
  comment,
  onCommentChange,
  busy,
  onDecide,
}: Props) => (
  <section
    aria-label="Request details"
    className="rounded-surface border border-border-base bg-surface-container-lowest p-5 shadow-sm sm:p-6"
  >
    <div className="flex items-start gap-3.5">
      <PersonAvatar employee={selected.employee} size="lg" />
      <div className="min-w-0 flex-1">
        <h2 className="text-lg font-semibold text-on-surface">{nameOf(selected.employee)}</h2>
        <p className="text-sm text-on-surface-variant">
          {[
            selected.employee.employeeCode,
            selected.employee.designation?.name,
            `requested ${formatDate(selected.appliedAt).replace(/ \d{4}$/, '')}`,
          ]
            .filter(Boolean)
            .join(' · ')}
        </p>
      </div>
      {canReadPeople && (
        <Link
          to={`/employees/${selected.employeeId}`}
          className="shrink-0 text-sm font-semibold text-accent hover:underline"
        >
          View profile →
        </Link>
      )}
    </div>

    <RequestFacts request={selected} balance={balance} />

    <div className="mt-5">
      <h3 className="text-[11px] font-semibold uppercase tracking-wide text-on-surface-variant">Reason</h3>
      <p className="mt-1.5 rounded-control bg-page px-4 py-3 text-sm text-on-surface">
        {selected.reason || <span className="text-on-surface-variant">No reason given.</span>}
      </p>
    </div>

    {selected.employee.department && (
      <TeamAwayStrip
        request={selected}
        departmentName={selected.employee.department.name}
        clashes={clashes}
        teamSize={teamSize}
      />
    )}

    <DecisionForm
      firstName={firstNameOf(selected.employee)}
      comment={comment}
      onCommentChange={onCommentChange}
      busy={busy}
      onDecide={onDecide}
    />
  </section>
)

export default RequestDetail
