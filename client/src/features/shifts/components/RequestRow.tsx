import { formatDate } from '@/shared/utils/format'
import Badge from '@/shared/components/ui/Badge'
import { STATUS_LABEL, type ShiftRequest } from '@/features/shifts/api/shiftPlannerApi'

const BADGE: Record<ShiftRequest['status'], string> = {
  PENDING_PARTNER: 'PENDING',
  PENDING_APPROVAL: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  CANCELLED: 'CANCELLED',
}

/** One shift request: what is asked, for when, and where it stands. Actions go in `children`. */
const RequestRow = ({ request, children }: { request: ShiftRequest; children?: React.ReactNode }) => {
  const period = request.effectiveTo
    ? `${formatDate(request.effectiveFrom)} – ${formatDate(request.effectiveTo)}`
    : `from ${formatDate(request.effectiveFrom)}`
  const what =
    request.type === 'SWAP'
      ? `${request.requester.name} ⇄ ${request.partner?.name ?? 'colleague'}: swap shifts`
      : `${request.requester.name}: ${request.shift?.name ?? 'shift'} change`

  return (
    <li className="flex flex-col gap-2 border-b border-border-base/60 py-3 last:border-0 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-on-surface">{what}</p>
        <p className="text-sm text-on-surface-variant tabular-nums">{period}</p>
        {request.reason && <p className="mt-0.5 text-xs text-on-surface-variant">“{request.reason}”</p>}
        {request.decisionNote && <p className="mt-0.5 text-xs text-on-surface-variant">Note: {request.decisionNote}</p>}
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-2">
        <Badge status={BADGE[request.status]} label={STATUS_LABEL[request.status]} />
        {children}
      </div>
    </li>
  )
}

export default RequestRow
