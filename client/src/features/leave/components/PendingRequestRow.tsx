import { PersonAvatar } from './PersonAvatar'
import {
  durationLabel,
  nameOf,
  rangeLabel,
  shortType,
  soonLabel,
  type PendingRequest,
  typeTone,
} from '@/features/leave/utils/pendingRequests'

type Props = {
  request: PendingRequest
  today: Date
  isSelected: boolean
  isChecked: boolean
  hasClash: boolean
  onToggle: () => void
  onSelect: () => void
}

/** The tick box and summary of one request; the list owns the animated row around it. */
const PendingRequestRow = ({ request, today, isSelected, isChecked, hasClash, onToggle, onSelect }: Props) => {
  const soonInfo = soonLabel(request, today)

  return (
    <>
      <input
        type="checkbox"
        checked={isChecked}
        onChange={onToggle}
        aria-label={`Select ${nameOf(request.employee)}`}
        className="mt-3 h-4 w-4 shrink-0 accent-accent"
      />
      <button
        type="button"
        onClick={onSelect}
        aria-current={isSelected}
        className="flex min-w-0 flex-1 items-start gap-3 text-left"
      >
        <PersonAvatar employee={request.employee} />
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline justify-between gap-2">
            <span className="truncate text-sm font-semibold text-on-surface">{nameOf(request.employee)}</span>
            <span
              className={`shrink-0 text-xs font-semibold ${soonInfo.tone === 'later' ? 'text-on-surface-variant' : soonInfo.tone === 'late' ? 'text-danger-text' : 'text-warning-text'}`}
            >
              {soonInfo.text}
            </span>
          </span>
          <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-on-surface-variant">
            <span className={`rounded-full px-2 py-0.5 font-semibold ${typeTone(request.leaveType.name)}`}>
              {shortType(request.leaveType.name)}
            </span>
            <span>
              {rangeLabel(request)}
              {request.isHalfDay && request.halfDayType
                ? ` · ${request.halfDayType.toLowerCase().replace('_', '')}`
                : ''}
              {' · '}
              <span className="font-semibold text-on-surface">{durationLabel(request)}</span>
            </span>
          </span>
          {(request.reason || hasClash) && (
            <span className="mt-1 flex flex-wrap items-center gap-2 text-xs text-on-surface-variant">
              {request.reason && <span className="truncate italic">“{request.reason}”</span>}
              {hasClash && (
                <span className="rounded-full bg-warning/15 px-2 py-0.5 font-semibold not-italic text-warning-text">
                  Overlap
                </span>
              )}
            </span>
          )}
        </span>
      </button>
    </>
  )
}

export default PendingRequestRow
