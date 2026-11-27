import {
  dayKey,
  firstNameOf,
  rangeLabel,
  rangeLabelOverlap,
  soonLabel,
  startOf,
  type PendingRequest,
} from './pendingRequests'
import type { StatItem } from '@/shared/components/ui/StatStrip'
import type { LeaveRequest } from '@/shared/types/api'
import { differenceInCalendarDays, format, parseISO } from 'date-fns'

type Options = {
  pending: PendingRequest[]
  today: Date
  clashesWith: (request: LeaveRequest) => LeaveRequest[]
  /** Everyone's leave requests; only loaded for people who may read them. */
  all: { data: LeaveRequest[] | undefined; isLoading: boolean }
  canReadAll: boolean
}

/** The four figures above the approvals board. */
export const buildPendingStats = ({ pending, today, clashesWith, all, canReadAll }: Options): StatItem[] => {
  const oldestDays = pending.length
    ? Math.max(...pending.map((request) => differenceInCalendarDays(today, parseISO(dayKey(request.appliedAt)))))
    : 0
  const soon = pending.filter((request) => {
    const days = differenceInCalendarDays(startOf(request), today)
    return days >= 0 && days <= 7
  })
  const clashPairs = new Map<string, { a: LeaveRequest; b: LeaveRequest }>()
  for (const request of pending) {
    for (const other of clashesWith(request)) {
      clashPairs.set([request.id, other.id].sort().join('|'), { a: request, b: other })
    }
  }
  const firstClash = [...clashPairs.values()][0]
  const thisMonth = format(today, 'yyyy-MM')
  const decidedAt = (request: LeaveRequest) =>
    request.approvals
      .map((approval) => approval.actionedAt)
      .filter(Boolean)
      .sort()
      .at(-1) ?? null
  const decidedThisMonth = (all.data ?? []).filter(
    (request) => request.status !== 'PENDING' && decidedAt(request)?.startsWith(thisMonth),
  )
  const approvedCount = decidedThisMonth.filter((request) => request.status === 'APPROVED').length
  const rejectedCount = decidedThisMonth.filter((request) => request.status === 'REJECTED').length
  const replyDays = decidedThisMonth.map(
    (request) => (new Date(decidedAt(request)!).getTime() - new Date(request.appliedAt).getTime()) / 86_400_000,
  )
  const avgReply = replyDays.length
    ? Math.round((replyDays.reduce((sum, value) => sum + value, 0) / replyDays.length) * 10) / 10
    : null

  return [
    {
      label: 'Pending',
      value: pending.length,
      chip: pending.length
        ? { text: `oldest ${oldestDays} ${oldestDays === 1 ? 'day' : 'days'}`, tone: 'neutral' }
        : undefined,
      note: 'waiting for your decision',
    },
    {
      label: 'Starting soon',
      value: soon.length,
      chip: soon.length ? { text: soonLabel(soon[0], today).text, tone: 'warn' } : undefined,
      note: soon.length
        ? `${soon
            .slice(0, 2)
            .map((request) => firstNameOf(request.employee))
            .join(', ')}${soon.length > 2 ? ` +${soon.length - 2}` : ''} · ${rangeLabel(soon[0]).split(' –')[0]}`
        : 'nothing in the next 7 days',
    },
    {
      label: 'Overlaps',
      value: clashPairs.size,
      chip: firstClash ? { text: rangeLabelOverlap(firstClash.a, firstClash.b), tone: 'warn' } : undefined,
      note: firstClash
        ? `${firstNameOf(firstClash.a.employee)} and ${firstNameOf(firstClash.b.employee)}, ${firstClash.a.employee.department?.name ?? 'same team'}`
        : 'no one in a team is away together',
    },
    {
      label: 'Approved this month',
      value: canReadAll ? approvedCount : '—',
      loading: canReadAll && all.isLoading,
      note: canReadAll
        ? `${rejectedCount} rejected${avgReply !== null ? ` · avg reply ${avgReply} days` : ''}`
        : undefined,
    },
  ]
}
