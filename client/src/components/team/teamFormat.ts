import type { TeamMemberStatus } from '../../lib/teamMockData'

/** "2026-10-24" -> "24 Oct" */
export const formatShortDate = (isoDate: string) =>
  new Date(`${isoDate}T00:00:00`).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })

export const daysFromToday = (isoDate: string) => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return Math.round((new Date(`${isoDate}T00:00:00`).getTime() - today.getTime()) / 86_400_000)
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

export const MEMBER_STATUS_LABEL: Record<TeamMemberStatus, string> = {
  PRESENT: 'Present',
  LATE: 'Late',
  ON_LEAVE: 'On leave',
  ABSENT: 'Absent',
  NOT_CHECKED_IN: 'Not checked in',
}

export const isWorkingToday = (status: TeamMemberStatus) => status === 'PRESENT' || status === 'LATE'
