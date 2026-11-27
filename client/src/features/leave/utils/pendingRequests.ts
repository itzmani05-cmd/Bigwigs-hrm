import type { Employee, LeaveRequest } from '@/shared/types/api'
import { differenceInCalendarDays, eachDayOfInterval, format, parseISO } from 'date-fns'

export type PendingRequest = LeaveRequest & { isOverdue?: boolean }

export const PAGE = 6

export const nameOf = (employee: Pick<Employee, 'displayName' | 'firstName' | 'lastName'>) =>
  employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' ')

export const firstNameOf = (employee: Pick<Employee, 'displayName' | 'firstName'>) =>
  (employee.displayName || employee.firstName).split(' ')[0]

export const dayKey = (value: string) => value.slice(0, 10)

export const startOf = (request: LeaveRequest) => parseISO(dayKey(request.startDate))

export const endOf = (request: LeaveRequest) => parseISO(dayKey(request.endDate))

export const overlaps = (a: LeaveRequest, b: LeaveRequest) =>
  dayKey(a.startDate) <= dayKey(b.endDate) && dayKey(b.startDate) <= dayKey(a.endDate)

/**"30 Nov","2 – 3 Dec","28 Nov – 2 Dec". */
export const rangeLabel = (request: LeaveRequest) => {
  const start = startOf(request)
  const end = endOf(request)
  if (dayKey(request.startDate) === dayKey(request.endDate)) return format(start, 'd MMM')
  if (format(start, 'MMM yyyy') === format(end, 'MMM yyyy')) return `${format(start, 'd')} – ${format(end, 'd MMM')}`
  return `${format(start, 'd MMM')} – ${format(end, 'd MMM')}`
}

export const durationLabel = (request: LeaveRequest) => {
  if (request.isHalfDay) return 'Half day'
  const days = Number(request.durationDays)
  return `${days} day${days === 1 ? '' : 's'}`
}

/** How soon the leave starts, as a manager would say it. */
export const soonLabel = (request: LeaveRequest, today: Date) => {
  const days = differenceInCalendarDays(startOf(request), today)
  if (days < 0) return { text: 'Already started', tone: 'late' as const }
  if (days === 0) return { text: 'Today', tone: 'soon' as const }
  if (days === 1) return { text: 'Tomorrow', tone: 'soon' as const }
  if (days < 7) return { text: format(startOf(request), 'EEEE'), tone: 'soon' as const }
  if (days === 7) return { text: `Next ${format(startOf(request), 'EEE')}`, tone: 'soon' as const }
  if (days < 14) return { text: `In ${days} days`, tone: 'later' as const }
  return { text: `In ${Math.round(days / 7)} weeks`, tone: 'later' as const }
}

const TYPE_TONES = [
  'bg-primary/10 text-primary',
  'bg-success/10 text-success-text',
  'bg-warning/15 text-warning-text',
  'bg-info/10 text-info-text',
]

export const typeTone = (name: string) => {
  const lower = name.toLowerCase()
  if (lower.includes('casual')) return TYPE_TONES[0]
  if (lower.includes('sick') || lower.includes('medical')) return TYPE_TONES[1]
  if (lower.includes('earned') || lower.includes('annual') || lower.includes('privilege')) return TYPE_TONES[2]
  return TYPE_TONES[3]
}

/**"Earned Leave" reads as"Earned"; the word Leave is implied on this page. */
export const shortType = (name: string) => name.replace(/\s+leave$/i, '')

/**"8–10 Dec": the days two requests have in common. */
export function rangeLabelOverlap(a: LeaveRequest, b: LeaveRequest) {
  const start = dayKey(a.startDate) > dayKey(b.startDate) ? dayKey(a.startDate) : dayKey(b.startDate)
  const end = dayKey(a.endDate) < dayKey(b.endDate) ? dayKey(a.endDate) : dayKey(b.endDate)
  const from = parseISO(start)
  const to = parseISO(end)
  if (start === end) return format(from, 'd MMM')
  return format(from, 'MMM') === format(to, 'MMM')
    ? `${format(from, 'd')}–${format(to, 'd MMM')}`
    : `${format(from, 'd MMM')}–${format(to, 'd MMM')}`
}

/** Number of days of`request` on which at least one of`others` is also away. */
export function clashDays(request: LeaveRequest, others: LeaveRequest[]) {
  return eachDayOfInterval({ start: startOf(request), end: endOf(request) }).filter((day) => {
    const key = format(day, 'yyyy-MM-dd')
    return others.some((other) => dayKey(other.startDate) <= key && key <= dayKey(other.endDate))
  }).length
}
