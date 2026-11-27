import { format } from 'date-fns'
import type { MemberStatus, WeekCell } from '@/features/team/api/team'

const parseKey = (isoDate: string) => new Date(`${isoDate}T00:00:00`)

export const formatShortDate = (isoDate: string) => format(parseKey(isoDate), 'd MMM')

export const formatWeekday = (isoDate: string) => format(parseKey(isoDate), 'EEE')

const daysFromToday = (isoDate: string) => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return Math.round((parseKey(isoDate).getTime() - today.getTime()) / 86_400_000)
}

export const dueLabel = (isoDate: string) => {
  const days = daysFromToday(isoDate)
  if (days < 0) return `${-days}d overdue`
  if (days === 0) return 'Due today'
  if (days === 1) return 'Due tomorrow'
  return `Due ${formatShortDate(isoDate)}`
}

export const dueTone = (isoDate: string) => {
  const days = daysFromToday(isoDate)
  if (days < 0) return 'text-danger-text'
  if (days <= 2) return 'text-warning-text'
  return 'text-on-surface-variant'
}

export const dateRangeLabel = (start: string, end: string) =>
  start === end ? formatShortDate(start) : `${formatShortDate(start)} – ${formatShortDate(end)}`

export const MEMBER_STATUS_LABEL: Record<MemberStatus, string> = {
  PRESENT: 'Present',
  LATE: 'Late',
  ON_LEAVE: 'On leave',
  ABSENT: 'Absent',
  NOT_CHECKED_IN: 'Not checked in',
  OFF: 'Day off',
}

export const isWorkingToday = (status: MemberStatus) => status === 'PRESENT' || status === 'LATE'

export const WEEK_CELL: Record<WeekCell, { label: string; short: string; className: string }> = {
  P: { label: 'Present', short: 'P', className: 'bg-success/15 text-success-text' },
  L: { label: 'Late', short: 'L', className: 'bg-warning/15 text-warning-text' },
  A: { label: 'Absent', short: 'A', className: 'bg-danger/15 text-danger-text' },
  LV: { label: 'Leave', short: 'LV', className: 'bg-info/15 text-info-text' },
  H: { label: 'Holiday', short: 'H', className: 'bg-secondary/15 text-secondary' },
  '-': { label: '—', short: '—', className: 'bg-surface-container-high text-on-surface-variant' },
}

export const seedFor = (id: string) => [...id].reduce((sum, char) => sum + char.charCodeAt(0), 0)

export const rateLabel = (rate: number | null) => (rate === null ? '—' : `${rate}%`)

export const rateTone = (rate: number | null) =>
  rate === null
    ? 'text-on-surface-variant'
    : rate >= 90
      ? 'text-success-text'
      : rate >= 75
        ? 'text-warning-text'
        : 'text-danger-text'
