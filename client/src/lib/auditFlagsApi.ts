import { api } from './api'
import type { PaginatedResult } from '../types/api'

export type AuditFlagType =
  | 'MISSING_CHECK_OUT'
  | 'DUPLICATE_CHECK_IN'
  | 'SHORT_WORK_SESSION'
  | 'OVERLAPPING_SESSIONS'
  | 'SESSION_WITHOUT_ATTENDANCE'
  | 'ATTENDANCE_WITHOUT_SESSION'
  | 'ATTENDANCE_CORRECTION'
  | 'MANUAL_ATTENDANCE_CHANGE'
  | 'INVALID_SESSION_DURATION'
  | 'ACTIVITY_INCONSISTENCY'

export type AuditFlagPriority = 'HIGH' | 'MEDIUM' | 'LOW'
export type AuditFlagStatus = 'OPEN' | 'UNDER_REVIEW' | 'RESOLVED' | 'DISMISSED'

export const FLAG_TYPE_LABELS: Record<AuditFlagType, string> = {
  MISSING_CHECK_OUT: 'Missing Check-Out',
  DUPLICATE_CHECK_IN: 'Duplicate Check-In',
  SHORT_WORK_SESSION: 'Unusually Short Work Session',
  OVERLAPPING_SESSIONS: 'Overlapping Work Sessions',
  SESSION_WITHOUT_ATTENDANCE: 'Session Outside Attendance Hours',
  ATTENDANCE_WITHOUT_SESSION: 'Attendance Without Work Session',
  ATTENDANCE_CORRECTION: 'Attendance Correction',
  MANUAL_ATTENDANCE_CHANGE: 'Manual Attendance Entry',
  INVALID_SESSION_DURATION: 'Invalid Session Duration',
  ACTIVITY_INCONSISTENCY: 'Activity/Session Inconsistency',
}

export interface AuditFlagWorkSession {
  id: string
  startedAt: string
  endedAt: string | null
  durationMinutes: number | null
}

export interface AuditFlagTimelineEntry {
  at: string
  label: string
  actor: string
}

export interface AuditFlagResolution {
  type: string
  note: string
  resolvedBy: string
  resolvedAt: string
}

export interface AuditFlagDismissal {
  reason: string
  note: string
  dismissedBy: string
  dismissedAt: string
}

export interface AuditFlag {
  id: string
  reference: string
  employeeId: string
  employeeName: string
  employeeCode: string
  designation: string | null
  departmentId: string | null
  departmentName: string | null
  flagType: AuditFlagType
  priority: AuditFlagPriority
  status: AuditFlagStatus
  assignedTo: string | null
  assignee: { id: string; name: string } | null
  detectedAt: string
  detectedBy: string
  updatedAt: string
  attendanceDate: string
  checkInAt: string | null
  checkOutAt: string | null
  totalWorkMinutes: number
  attendanceStatus: string | null
  workSessions: AuditFlagWorkSession[]
  reason: string
  timeline: AuditFlagTimelineEntry[]
  resolution?: AuditFlagResolution
  dismissal?: AuditFlagDismissal
}

export interface AuditFlagFilters {
  search?: string
  flagType?: AuditFlagType
  priority?: AuditFlagPriority
  status?: AuditFlagStatus
  departmentId?: string
  assigneeId?: string
  fromDate?: string
  toDate?: string
  page: number
  limit: number
}

export interface AuditScanResult {
  fromDate: string
  toDate: string
  attendanceRecords: number
  detected: number
  created: number
  autoResolved: number
  startedAt: string
  finishedAt: string
}

export interface AuditFlagSummary {
  openCount: number
  highPriorityOpenCount: number
  resolvedThisMonthCount: number
  employeesWithOpenFlagsCount: number
  lastScan: AuditScanResult | null
}

export interface AuditFlagFilterOptions {
  departments: { id: string; name: string }[]
  assignees: { id: string; name: string }[]
}

export const fetchAuditFlags = (filters: AuditFlagFilters) =>
  api.get<PaginatedResult<AuditFlag>>('/audit-flags', { params: filters }).then((res) => res.data)

export const fetchAuditFlagSummary = () =>
  api.get<AuditFlagSummary>('/audit-flags/summary').then((res) => res.data)

export const fetchAuditFlagFilterOptions = () =>
  api.get<AuditFlagFilterOptions>('/audit-flags/filters').then((res) => res.data)

export const fetchAuditFlag = (id: string) => api.get<AuditFlag>(`/audit-flags/${id}`).then((res) => res.data)

export const updateAuditFlagStatus = (id: string, status: 'OPEN' | 'UNDER_REVIEW') =>
  api.patch<AuditFlag>(`/audit-flags/${id}/status`, { status }).then((res) => res.data)

export const resolveAuditFlag = (id: string, input: { resolutionType: string; note?: string }) =>
  api.post<AuditFlag>(`/audit-flags/${id}/resolve`, input).then((res) => res.data)

export const dismissAuditFlag = (id: string, input: { reason: string; note?: string }) =>
  api.post<AuditFlag>(`/audit-flags/${id}/dismiss`, input).then((res) => res.data)

export const assignAuditFlag = (id: string, assigneeUserId: string | null) =>
  api.post<AuditFlag>(`/audit-flags/${id}/assign`, { assigneeUserId }).then((res) => res.data)

export const runAuditScan = (range: { fromDate?: string; toDate?: string } = {}) =>
  api.post<AuditScanResult>('/audit-flags/scan', range).then((res) => res.data)
