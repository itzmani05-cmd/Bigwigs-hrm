import type { EmployeeExit, ExitStatus } from '@/features/exit/api/exit'
import { differenceInCalendarDays, format, parseISO } from 'date-fns'

export const FILTERS: Array<{ id: ExitStatus | 'ALL'; label: string }> = [
  { id: 'ALL', label: 'All' },
  { id: 'SUBMITTED', label: 'Awaiting manager' },
  { id: 'MANAGER_APPROVED', label: 'Awaiting HR' },
  { id: 'NOTICE_PERIOD', label: 'Notice period' },
  { id: 'CLEARED', label: 'Access revoked' },
  { id: 'CLOSED', label: 'Closed' },
]

export const OPEN_STATUSES: ExitStatus[] = ['SUBMITTED', 'MANAGER_APPROVED', 'NOTICE_PERIOD']

export const isOpen = (exit: EmployeeExit) => OPEN_STATUSES.includes(exit.status)

export const STATUS_PILL: Record<ExitStatus, { className: string; dot: string }> = {
  SUBMITTED: { className: 'bg-warning/15 text-warning-text', dot: 'var(--warning-dot)' },
  MANAGER_APPROVED: { className: 'bg-info/10 text-info-text', dot: 'var(--info-dot)' },
  NOTICE_PERIOD: { className: 'bg-primary/10 text-primary', dot: 'var(--accent)' },
  CLEARED: { className: 'bg-success/10 text-success-text', dot: 'var(--success-dot)' },
  CLOSED: { className: 'bg-on-surface-variant/10 text-on-surface-variant', dot: 'var(--neutral-dot)' },
  REJECTED: { className: 'bg-danger/10 text-danger-text', dot: 'var(--danger-dot)' },
  WITHDRAWN: { className: 'bg-on-surface-variant/10 text-on-surface-variant', dot: 'var(--neutral-dot)' },
}

export const ROLE_LABEL: Record<string, string> = {
  HR: 'HR',
  IT: 'IT',
  MANAGER: 'Manager',
  EMPLOYEE: 'Employee',
  FINANCE: 'Payroll',
}

export const day = (value: string) => parseISO(value.slice(0, 10))

export const shortDate = (value: string | null | undefined) => (value ? format(day(value), 'd MMM') : '')

export const lastDayOf = (exit: EmployeeExit) => exit.approvedLastDay ?? exit.requestedLastDay

export const today = () => new Date(new Date().setHours(0, 0, 0, 0))

export const daysLeftLabel = (exit: EmployeeExit) => {
  const days = differenceInCalendarDays(day(lastDayOf(exit)), today())
  if (days < 0) return `${-days} ${-days === 1 ? 'day' : 'days'} ago`
  if (days === 0) return 'today'
  return `${days} ${days === 1 ? 'day' : 'days'} left`
}

type StepState = 'done' | 'current' | 'todo' | 'skipped'

interface Step {
  label: string
  state: StepState
  sub: string
}

/** The five stages of an exit, from the resignation to access being revoked. */
export const stepsOf = (exit: EmployeeExit): Step[] => {
  const status = exit.status
  const afterManager = status !== 'SUBMITTED' && status !== 'REJECTED' && status !== 'WITHDRAWN'
  const approved = status === 'NOTICE_PERIOD' || status === 'CLEARED' || status === 'CLOSED'
  const revoked = status === 'CLEARED' || status === 'CLOSED'
  return [
    { label: 'Resigned', state: 'done', sub: shortDate(exit.submittedAt) },
    {
      label: 'Manager',
      state: status === 'SUBMITTED' ? 'current' : exit.managerApprovedAt ? 'done' : approved ? 'skipped' : 'todo',
      sub:
        status === 'SUBMITTED'
          ? 'Waiting'
          : exit.managerApprovedAt
            ? `Approved ${shortDate(exit.managerApprovedAt)}`
            : approved
              ? 'Skipped'
              : '',
    },
    {
      label: 'HR',
      state: status === 'MANAGER_APPROVED' ? 'current' : approved ? 'done' : 'todo',
      sub: status === 'MANAGER_APPROVED' ? 'Waiting' : approved ? `Approved ${shortDate(exit.approvedAt)}`.trim() : '',
    },
    {
      label: 'Notice',
      state: status === 'NOTICE_PERIOD' ? 'current' : revoked ? 'done' : 'todo',
      sub: approved ? `Until ${shortDate(lastDayOf(exit))}` : afterManager ? '' : '',
    },
    {
      label: 'Access revoked',
      state: revoked ? 'done' : 'todo',
      sub: revoked ? shortDate(exit.accessRevokedAt) : 'On last day',
    },
  ]
}

export const SEGMENT_COLOR: Record<StepState, string> = {
  done: 'var(--success-dot)',
  current: 'var(--accent)',
  todo: 'var(--chart-track)',
  skipped: 'var(--neutral-dot)',
}

export const pillButton = 'h-11 rounded-full px-5 text-sm font-semibold transition disabled:opacity-60'
