import type { LeaveDecision } from '@/features/leave/hooks/useLeaveDecisions'
import { Check } from 'lucide-react'

type Props = {
  firstName: string
  comment: string
  onCommentChange: (value: string) => void
  busy: boolean
  onDecide: (action: LeaveDecision) => void
}

/** Optional comment and the approve, reject and send back buttons. */
const DecisionForm = ({ firstName, comment, onCommentChange, busy, onDecide }: Props) => (
  <div className="mt-5 border-t border-border-base pt-5">
    <label htmlFor="leave-decision-comment" className="text-sm font-semibold text-on-surface">
      Comment <span className="font-normal text-on-surface-variant">· optional, shown to {firstName}</span>
    </label>
    <textarea
      id="leave-decision-comment"
      rows={2}
      value={comment}
      onChange={(event) => onCommentChange(event.target.value)}
        placeholder="Enjoy your break, or ask for a handover first"
        className="mt-2 w-full resize-y rounded-control border border-border-base bg-surface-container-lowest px-3 py-2.5 text-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
      />
    <div className="mt-3 flex flex-wrap items-center gap-2">
      <button
        type="button"
        disabled={busy}
        onClick={() => onDecide('approve')}
        className="flex h-11 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-on-accent transition hover:bg-accent-hover disabled:opacity-60"
      >
        <Check size={16} strokeWidth={2.5} aria-hidden="true" />
        Approve
      </button>
      <button
        type="button"
        disabled={busy}
        onClick={() => onDecide('reject')}
        className="h-11 rounded-full border border-danger-text/40 px-5 text-sm font-semibold text-danger-text transition hover:bg-danger-text/10 disabled:opacity-60"
      >
        Reject
      </button>
      <button
        type="button"
        disabled={busy}
        onClick={() => onDecide('send-back')}
        className="h-11 rounded-full px-4 text-sm font-semibold text-on-surface-variant transition hover:bg-page hover:text-on-surface disabled:opacity-60"
      >
        Send back for changes
      </button>
    </div>
  </div>
)

export default DecisionForm
