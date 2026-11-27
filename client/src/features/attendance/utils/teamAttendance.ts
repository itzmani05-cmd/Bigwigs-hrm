import type { AttendanceReportRow } from '@/features/attendance/api/attendanceReport'
import { endOfWeek, format, startOfWeek } from 'date-fns'

export const PAGE_SIZE = 15

/** The"not checked in" list can hold hundreds of people; show it in batches. */
export const NOT_CHECKED_IN_STEP = 50

export const STATUS_OPTIONS = [
  { value: '', label: 'All statuses' },
  { value: 'PRESENT', label: 'Present' },
  { value: 'LATE', label: 'Late' },
  { value: 'EARLY_CHECKOUT', label: 'Early checkout' },
  { value: 'ABSENT', label: 'Absent' },
]

/** Which of a week row's day counts a status filter keeps. */
export const WEEK_STATUS_COUNT: Record<string, keyof AttendanceReportRow> = {
  PRESENT: 'present',
  LATE: 'late',
  EARLY_CHECKOUT: 'earlyCheckout',
  ABSENT: 'absent',
}

export const selectClass =
  'h-10 min-w-[9rem] flex-1 cursor-pointer rounded-full border border-border-base bg-surface-container-lowest px-4 text-sm font-medium text-on-surface-variant transition hover:border-outline hover:text-on-surface focus:border-primary focus:outline-none focus:ring-[3px] focus:ring-primary/15 sm:flex-none'

export const STATUS_VIEW: Record<string, { label: string; className: string; dot: string }> = {
  PRESENT: { label: 'On time', className: 'bg-success/10 text-success-text', dot: 'var(--success-dot)' },
  LATE: { label: 'Late', className: 'bg-warning/15 text-warning-text', dot: 'var(--warning-dot)' },
  ABSENT: { label: 'Absent', className: 'bg-danger/10 text-danger-text', dot: 'var(--danger-dot)' },
  EARLY_CHECKOUT: {
    label: 'Early checkout',
    className: 'bg-on-surface-variant/10 text-on-surface-variant',
    dot: 'var(--neutral-dot)',
  },
}

export const ATTENTION_RANK: Record<string, number> = { ABSENT: 0, LATE: 1, EARLY_CHECKOUT: 2 }

export const shortName = (employee: { firstName: string; lastName: string | null; displayName?: string | null }) => {
  const first = (employee.displayName || employee.firstName).split(' ')[0]
  const last = employee.lastName?.[0] ?? ''
  return last ? `${first} ${last}.` : first
}

export const employeeName = (employee: { firstName: string; lastName: string | null; displayName?: string | null }) =>
  employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' ')

export type ViewMode = 'day' | 'week' | 'month'

export const weekRange = (date: Date) => ({
  fromDate: format(startOfWeek(date, { weekStartsOn: 1 }), 'yyyy-MM-dd'),
  toDate: format(endOfWeek(date, { weekStartsOn: 1 }), 'yyyy-MM-dd'),
})
