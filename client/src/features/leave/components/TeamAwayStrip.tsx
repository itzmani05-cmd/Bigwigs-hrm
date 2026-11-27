import { PersonAvatar } from './PersonAvatar'
import {
  clashDays,
  dayKey,
  endOf,
  firstNameOf,
  startOf,
  type PendingRequest,
} from '@/features/leave/utils/pendingRequests'
import type { LeaveRequest } from '@/shared/types/api'
import { eachDayOfInterval, format } from 'date-fns'

type Props = {
  request: PendingRequest
  departmentName: string
  /** Other people in the same team who are away during the request. */
  clashes: LeaveRequest[]
  teamSize: number
}

const TeamAwayStrip = ({ request: selected, departmentName, clashes, teamSize }: Props) => (
  <div className="mt-5">
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      <h3 className="text-[11px] font-semibold uppercase tracking-wide text-on-surface-variant">
        Who else is away · {departmentName}
      </h3>
      {clashes.length > 0 && (
        <span className="text-xs font-semibold text-warning-text">
          {clashDays(selected, clashes)} {clashDays(selected, clashes) === 1 ? 'day' : 'days'} overlap with{' '}
          {clashes
            .slice(0, 2)
            .map((other) => firstNameOf(other.employee))
            .join(' and')}
        </span>
      )}
    </div>
    <ul className="mt-2 flex gap-2 overflow-x-auto pb-1">
      {eachDayOfInterval({ start: startOf(selected), end: endOf(selected) })
        .slice(0, 10)
        .map((day) => {
          const key = format(day, 'yyyy-MM-dd')
          const others = clashes.filter((other) => dayKey(other.startDate) <= key && key <= dayKey(other.endDate))
          const away = [selected, ...others]
          return (
            <li
              key={key}
              className={`min-w-[88px] flex-1 rounded-control border px-3 py-2 ${others.length ? 'border-warning-dot/40 bg-warning-bg' : 'border-border-base'}`}
            >
              <p className="text-xs font-medium text-on-surface">{format(day, 'EEE d')}</p>
              <div className="mt-1.5 flex -space-x-1.5">
                {away.slice(0, 3).map((request) => (
                  <PersonAvatar key={request.id} employee={request.employee} size="xs" />
                ))}
              </div>
              <p className="mt-1.5 text-[11px] text-on-surface-variant">
                {away.length}
                {teamSize ? ` of ${teamSize}` : ''} away
              </p>
            </li>
          )
        })}
    </ul>
  </div>
)

export default TeamAwayStrip
