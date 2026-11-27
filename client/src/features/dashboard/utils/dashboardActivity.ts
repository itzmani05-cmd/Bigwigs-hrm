import {
  CalendarCheck2,
  CalendarClock,
  CalendarX2,
  FileText,
  History,
  Pencil,
  Plus,
  UserPlus,
  type LucideIcon,
} from 'lucide-react'

interface ActionMeta {
  title: string
  verb: string
  icon: LucideIcon
  iconClass: string
}

export const ACTION_META: Record<string, ActionMeta> = {
  ATTENDANCE_CHECKED_IN: {
    title: 'Attendance checked in',
    verb: 'checked in',
    icon: CalendarCheck2,
    iconClass: 'bg-info/10 text-info-text',
  },
  ATTENDANCE_CHECKED_OUT: {
    title: 'Attendance checked out',
    verb: 'checked out',
    icon: CalendarX2,
    iconClass: 'bg-danger/10 text-danger-text',
  },
  ATTENDANCE_CORRECTED: {
    title: 'Attendance corrected',
    verb: 'corrected an attendance record',
    icon: CalendarClock,
    iconClass: 'bg-warning/10 text-warning-text',
  },
  ATTENDANCE_MARKED: {
    title: 'Attendance marked',
    verb: 'marked attendance for an employee',
    icon: CalendarCheck2,
    iconClass: 'bg-success/10 text-success-text',
  },
  PROJECT_CREATED: {
    title: 'Project created',
    verb: 'created a new project',
    icon: Plus,
    iconClass: 'bg-success/10 text-success-text',
  },
  PROJECT_UPDATED: {
    title: 'Project updated',
    verb: 'updated a project',
    icon: Pencil,
    iconClass: 'bg-info/10 text-info-text',
  },
  WORK_SESSION_STARTED: {
    title: 'Work session started',
    verb: 'started a work session',
    icon: FileText,
    iconClass: 'bg-info/10 text-info-text',
  },
  WORK_SESSION_ENDED: {
    title: 'Work session ended',
    verb: 'ended a work session',
    icon: FileText,
    iconClass: 'bg-secondary/10 text-secondary',
  },
  LEAVE_REQUESTED: {
    title: 'Leave requested',
    verb: 'requested leave',
    icon: CalendarCheck2,
    iconClass: 'bg-warning/10 text-warning-text',
  },
  LEAVE_APPROVED: {
    title: 'Leave approved',
    verb: 'approved a leave request',
    icon: CalendarCheck2,
    iconClass: 'bg-success/10 text-success-text',
  },
  LEAVE_REJECTED: {
    title: 'Leave rejected',
    verb: 'rejected a leave request',
    icon: CalendarX2,
    iconClass: 'bg-danger/10 text-danger-text',
  },
  EMPLOYEE_CREATED: {
    title: 'Employee added',
    verb: 'added a new employee',
    icon: UserPlus,
    iconClass: 'bg-success/10 text-success-text',
  },
  EMPLOYEE_UPDATED: {
    title: 'Employee updated',
    verb: 'updated an employee record',
    icon: Pencil,
    iconClass: 'bg-info/10 text-info-text',
  },
}

export const DEFAULT_ACTION_META: Omit<ActionMeta, 'title' | 'verb'> = {
  icon: History,
  iconClass: 'bg-surface-container-high text-on-surface-variant',
}

export const humanizeAction = (action: string) => {
  const lower = action.replace(/_/g, ' ').toLowerCase()
  return lower.charAt(0).toUpperCase() + lower.slice(1)
}
