import type { Employee } from '@/shared/types/api'
import { format } from 'date-fns'

export const roleNames = (employee: Employee) => (employee.user.userRoles ?? []).map((grant) => grant.role.name)

export const PAGE_SIZES = [10, 30, 50]

export const STATUSES = ['ACTIVE', 'INACTIVE', 'ON_LEAVE', 'TERMINATED']

export const controlClass =
  'h-10 rounded-full border border-border-base bg-header px-4 text-[13px] text-on-surface transition-colors hover:border-outline focus:border-sidebar-accent focus:outline-none focus:ring-[3px] focus:ring-sidebar-active'

export const selectClass = `${controlClass} appearance-none pr-9 font-medium`

/** A pill for a role: Admin is solid dark, HR is purple, managers are blue, everyone else is grey. */
export const rolePillClass = (role: string) => {
  const name = role.toLowerCase()
  if (name.includes('admin')) return 'bg-ink text-on-accent'
  if (name === 'hr' || name.includes('human')) return 'bg-sidebar-active text-sidebar-accent'
  if (name.includes('manager') || name.includes('leader')) return 'bg-info/10 text-info-text'
  return 'bg-surface-container text-on-surface-variant'
}

export const STATUS_PILL: Record<string, string> = {
  ACTIVE: 'bg-success/10 text-success-text',
  ON_LEAVE: 'bg-warning/10 text-warning-text',
  INACTIVE: 'bg-surface-container text-on-surface-variant',
  TERMINATED: 'bg-danger/10 text-danger-text',
}

export const thCell = 'px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.07em] text-ink-muted'

export const tdCell = 'px-4 py-3.5 align-middle'

export const employeeName = (employee: Employee) =>
  employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' ')

export const formatStatusLabel = (status: string) =>
  status
    .toLowerCase()
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')

export const timeLabel = (iso: string | null | undefined) => (iso ? format(new Date(iso), 'HH:mm') : '')

/** The"Today" cell: a coloured dot and a short phrase. */
export const todayState = (employee: Employee, record: { status: string; checkInAt: string | null } | undefined) => {
  if (employee.employmentStatus === 'ON_LEAVE') return { dot: 'bg-outline', text: 'On leave' }
  if (employee.employmentStatus !== 'ACTIVE') return { dot: 'bg-outline-variant', text: '—' }
  if (!record) return { dot: 'bg-danger', text: 'Not checked in' }
  if (record.status === 'ABSENT') return { dot: 'bg-danger', text: 'Absent' }
  if (record.status === 'LATE') return { dot: 'bg-warning', text: `Late · ${timeLabel(record.checkInAt)}` }
  if (record.checkInAt) return { dot: 'bg-success', text: `Checked in ${timeLabel(record.checkInAt)}` }
  return { dot: 'bg-danger', text: 'Not checked in' }
}
