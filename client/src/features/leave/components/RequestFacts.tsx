import { dayKey, endOf, rangeLabel, startOf, type PendingRequest } from '@/features/leave/utils/pendingRequests'
import type { LeaveBalance } from '@/shared/types/api'
import { format } from 'date-fns'

/** Leave type, dates and the balance that would be left. */
const RequestFacts = ({ request, balance }: { request: PendingRequest; balance: LeaveBalance | undefined }) => (
  <dl className="mt-5 grid grid-cols-1 overflow-hidden rounded-surface border border-border-base sm:grid-cols-3 sm:divide-x sm:divide-border-base">
    <div className="px-4 py-3">
      <dt className="text-[11px] font-semibold uppercase tracking-wide text-on-surface-variant">Leave</dt>
      <dd className="mt-1 text-sm font-semibold text-on-surface">{request.leaveType.name}</dd>
      <dd className="text-xs text-on-surface-variant">
        {Number(request.durationDays)} {Number(request.durationDays) === 1 ? 'day' : 'days'}
      </dd>
    </div>
    <div className="px-4 py-3">
      <dt className="text-[11px] font-semibold uppercase tracking-wide text-on-surface-variant">Dates</dt>
      <dd className="mt-1 text-sm font-semibold text-on-surface">{rangeLabel(request)}</dd>
      <dd className="text-xs text-on-surface-variant">
        {dayKey(request.startDate) === dayKey(request.endDate)
          ? `${format(startOf(request), 'EEEE')}${request.isHalfDay ? ', half day' : ''}`
          : `${format(startOf(request), 'EEE')} – ${format(endOf(request), 'EEE')}, ${Number(request.durationDays)} working days`}
      </dd>
    </div>
    <div className="px-4 py-3">
      <dt className="text-[11px] font-semibold uppercase tracking-wide text-on-surface-variant">Balance after</dt>
      <dd className="mt-1 text-sm font-semibold text-on-surface">
        {balance
          ? `${Number(balance.remainingDays)} of ${Number(balance.allocatedDays) + Number(balance.carriedForwardDays)}`
          : '—'}
      </dd>
      <dd className="text-xs text-on-surface-variant">{request.leaveType.name} left</dd>
    </div>
  </dl>
)

export default RequestFacts
