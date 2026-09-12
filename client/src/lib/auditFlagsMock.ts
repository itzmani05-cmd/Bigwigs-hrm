/**
 * MOCK DATA LAYER — Audit Flags has no backend yet.
 *
 * Everything in this file simulates what a real `/audit-flags` API would return.
 * State lives in-memory (module scope) and resets on page reload; it is NOT
 * persisted anywhere. Replace this file's exports with real `api.get/patch`
 * calls once the backend below exists — the page and components that consume
 * it were written against these same shapes, so the swap should be a
 * find-and-replace of this module, not a UI rewrite.
 *
 * ---------------------------------------------------------------------------
 * REQUIRED BACKEND CONTRACT (none of this exists in server/src yet)
 * ---------------------------------------------------------------------------
 * Every flag type below is derivable from data that already exists in the
 * Attendance / WorkSession tables (see server/prisma/schema.prisma) — this is
 * a detection job over existing rows, not a new tracking mechanism:
 *
 *   MISSING_CHECK_OUT          Attendance.checkInAt set, checkOutAt null, for a past attendanceDate
 *   DUPLICATE_CHECK_IN         >1 checkIn write for the same employee+attendanceDate (e.g. retried request)
 *   SHORT_WORK_SESSION         WorkSession.durationMinutes below a configurable threshold
 *   OVERLAPPING_SESSIONS       Two WorkSession rows for the same employee with overlapping [startedAt, endedAt)
 *   SESSION_WITHOUT_ATTENDANCE WorkSession row with no matching Attendance row for that date
 *   ATTENDANCE_WITHOUT_SESSION Attendance.checkInAt set but zero WorkSession rows for that attendanceId
 *   ATTENDANCE_CORRECTION      Attendance.correctedBy / correctedAt is set (see AttendanceService.correct)
 *   MANUAL_ATTENDANCE_CHANGE   Attendance.source === 'MANUAL' (as opposed to check-in/out)
 *   INVALID_SESSION_DURATION   WorkSession.durationMinutes negative, zero-while-ended, or exceeding shift length
 *   ACTIVITY_INCONSISTENCY     ActivityPresence/PageVisit gap doesn't line up with an open WorkSession
 *
 * Suggested endpoints (NestJS, following this repo's existing module shape —
 * see server/src/attendance for the closest analog):
 *
 *   GET  /audit-flags                 list + filter + paginate (see AuditFlagFilters below)
 *   GET  /audit-flags/summary         counts for the 4 KPI cards
 *   GET  /audit-flags/:id             single flag with workSessions + timeline
 *   PATCH /audit-flags/:id/status     body: { status: 'UNDER_REVIEW' }
 *   POST /audit-flags/:id/resolve     body: { resolutionType: string, note: string }
 *   POST /audit-flags/:id/dismiss     body: { reason: string, note?: string }
 *   POST /audit-flags/:id/assign      body: { assigneeUserId: string }
 *
 * Permission: gate all of the above behind a new `audit-flags:read` /
 * `audit-flags:manage` permission pair (see server/prisma/seed.ts and
 * RequirePermissions) — the client currently gates the page on
 * `attendance:read-all` as the closest existing stand-in (Admin/HR/Super
 * Admin), since a dedicated permission doesn't exist server-side yet.
 * ---------------------------------------------------------------------------
 */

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
  SESSION_WITHOUT_ATTENDANCE: 'Session Without Attendance',
  ATTENDANCE_WITHOUT_SESSION: 'Attendance Without Work Session',
  ATTENDANCE_CORRECTION: 'Attendance Correction',
  MANUAL_ATTENDANCE_CHANGE: 'Manual Attendance Change',
  INVALID_SESSION_DURATION: 'Invalid Session Duration',
  ACTIVITY_INCONSISTENCY: 'Activity/Session Inconsistency',
}

export interface AuditFlagWorkSession {
  startedAt: string
  endedAt: string | null
  durationMinutes: number | null
}

export interface AuditFlagTimelineEntry {
  at: string
  label: string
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
  detectedAt: string
  detectedBy: string
  updatedAt: string
  attendanceDate: string
  checkInAt: string | null
  checkOutAt: string | null
  totalWorkMinutes: number
  attendanceStatus: string
  workSessions: AuditFlagWorkSession[]
  reason: string
  timeline: AuditFlagTimelineEntry[]
  resolution?: AuditFlagResolution
  dismissal?: AuditFlagDismissal
}

const iso = (offsetDays: number, hour: number, minute = 0) => {
  const date = new Date()
  date.setDate(date.getDate() - offsetDays)
  date.setHours(hour, minute, 0, 0)
  return date.toISOString()
}

const dateOnly = (offsetDays: number) => iso(offsetDays, 0).slice(0, 10)

let flagSeq = 0
const nextId = () => `AF-${String(++flagSeq).padStart(3, '0')}`

const seedFlag = (partial: Omit<AuditFlag, 'id'>): AuditFlag => ({ id: nextId(), ...partial })

let FLAGS: AuditFlag[] = [
  seedFlag({
    employeeId: 'emp-1024',
    employeeName: 'Arun Kumar',
    employeeCode: 'EMP-1024',
    designation: 'Software Engineer',
    departmentId: 'dept-eng',
    departmentName: 'Engineering',
    flagType: 'MISSING_CHECK_OUT',
    priority: 'HIGH',
    status: 'OPEN',
    assignedTo: 'HR Admin',
    detectedAt: iso(1, 18, 48),
    detectedBy: 'Attendance validation',
    updatedAt: iso(1, 18, 48),
    attendanceDate: dateOnly(1),
    checkInAt: iso(1, 9, 12),
    checkOutAt: null,
    totalWorkMinutes: 516,
    attendanceStatus: 'PRESENT',
    workSessions: [
      { startedAt: iso(1, 9, 12), endedAt: iso(1, 13, 4), durationMinutes: 232 },
      { startedAt: iso(1, 14, 2), endedAt: iso(1, 18, 48), durationMinutes: 286 },
    ],
    reason: 'The attendance record does not contain a check-out time.',
    timeline: [{ at: iso(1, 18, 48), label: 'Flag detected' }],
  }),
  seedFlag({
    employeeId: 'emp-1031',
    employeeName: 'Priya S',
    employeeCode: 'EMP-1031',
    designation: 'Product Designer',
    departmentId: 'dept-design',
    departmentName: 'Design',
    flagType: 'OVERLAPPING_SESSIONS',
    priority: 'MEDIUM',
    status: 'UNDER_REVIEW',
    assignedTo: 'Admin',
    detectedAt: iso(1, 10, 15),
    detectedBy: 'Attendance validation',
    updatedAt: iso(1, 10, 40),
    attendanceDate: dateOnly(1),
    checkInAt: iso(1, 9, 0),
    checkOutAt: iso(1, 17, 30),
    totalWorkMinutes: 480,
    attendanceStatus: 'PRESENT',
    workSessions: [
      { startedAt: iso(1, 9, 0), endedAt: iso(1, 13, 20), durationMinutes: 260 },
      { startedAt: iso(1, 13, 0), endedAt: iso(1, 17, 30), durationMinutes: 270 },
    ],
    reason: 'Two work sessions overlap between 1:00 PM and 1:20 PM.',
    timeline: [
      { at: iso(1, 10, 15), label: 'Flag detected' },
      { at: iso(1, 10, 40), label: 'Marked Under Review' },
    ],
  }),
  seedFlag({
    employeeId: 'emp-1018',
    employeeName: 'Rahul M',
    employeeCode: 'EMP-1018',
    designation: 'HR Executive',
    departmentId: 'dept-hr',
    departmentName: 'Human Resources',
    flagType: 'MANUAL_ATTENDANCE_CHANGE',
    priority: 'LOW',
    status: 'RESOLVED',
    assignedTo: 'HR',
    detectedAt: iso(2, 17, 42),
    detectedBy: 'Attendance validation',
    updatedAt: iso(2, 18, 5),
    attendanceDate: dateOnly(2),
    checkInAt: iso(2, 9, 5),
    checkOutAt: iso(2, 18, 10),
    totalWorkMinutes: 545,
    attendanceStatus: 'PRESENT',
    workSessions: [{ startedAt: iso(2, 9, 5), endedAt: iso(2, 18, 10), durationMinutes: 545 }],
    reason: 'Attendance record was corrected manually after the original check-in.',
    timeline: [
      { at: iso(2, 17, 42), label: 'Flag detected' },
      { at: iso(2, 17, 50), label: 'Assigned to HR' },
      { at: iso(2, 18, 5), label: 'Resolved' },
    ],
    resolution: {
      type: 'Corrected attendance',
      note: 'Employee confirmed the correction matched their actual hours.',
      resolvedBy: 'HR',
      resolvedAt: iso(2, 18, 5),
    },
  }),
  seedFlag({
    employeeId: 'emp-1042',
    employeeName: 'Divya N',
    employeeCode: 'EMP-1042',
    designation: 'QA Engineer',
    departmentId: 'dept-eng',
    departmentName: 'Engineering',
    flagType: 'SHORT_WORK_SESSION',
    priority: 'MEDIUM',
    status: 'OPEN',
    assignedTo: null,
    detectedAt: iso(0, 11, 5),
    detectedBy: 'Attendance validation',
    updatedAt: iso(0, 11, 5),
    attendanceDate: dateOnly(0),
    checkInAt: iso(0, 9, 30),
    checkOutAt: iso(0, 9, 42),
    totalWorkMinutes: 12,
    attendanceStatus: 'PRESENT',
    workSessions: [{ startedAt: iso(0, 9, 30), endedAt: iso(0, 9, 42), durationMinutes: 12 }],
    reason: 'Work session lasted only 12 minutes, well below the expected minimum.',
    timeline: [{ at: iso(0, 11, 5), label: 'Flag detected' }],
  }),
  seedFlag({
    employeeId: 'emp-1007',
    employeeName: 'Karthik R',
    employeeCode: 'EMP-1007',
    designation: 'Sales Executive',
    departmentId: 'dept-sales',
    departmentName: 'Sales',
    flagType: 'DUPLICATE_CHECK_IN',
    priority: 'LOW',
    status: 'DISMISSED',
    assignedTo: 'Admin',
    detectedAt: iso(3, 9, 20),
    detectedBy: 'Attendance validation',
    updatedAt: iso(3, 9, 50),
    attendanceDate: dateOnly(3),
    checkInAt: iso(3, 9, 2),
    checkOutAt: iso(3, 18, 0),
    totalWorkMinutes: 538,
    attendanceStatus: 'PRESENT',
    workSessions: [{ startedAt: iso(3, 9, 2), endedAt: iso(3, 18, 0), durationMinutes: 538 }],
    reason: 'A second check-in request was recorded 40 seconds after the first.',
    timeline: [
      { at: iso(3, 9, 20), label: 'Flag detected' },
      { at: iso(3, 9, 50), label: 'Dismissed' },
    ],
    dismissal: {
      reason: 'Not an issue',
      note: 'Duplicate request from a slow network retry — no impact on hours.',
      dismissedBy: 'Admin',
      dismissedAt: iso(3, 9, 50),
    },
  }),
  seedFlag({
    employeeId: 'emp-1055',
    employeeName: 'Meera V',
    employeeCode: 'EMP-1055',
    designation: 'Backend Engineer',
    departmentId: 'dept-eng',
    departmentName: 'Engineering',
    flagType: 'SESSION_WITHOUT_ATTENDANCE',
    priority: 'HIGH',
    status: 'OPEN',
    assignedTo: 'HR Admin',
    detectedAt: iso(0, 14, 10),
    detectedBy: 'Attendance validation',
    updatedAt: iso(0, 14, 10),
    attendanceDate: dateOnly(0),
    checkInAt: null,
    checkOutAt: null,
    totalWorkMinutes: 96,
    attendanceStatus: 'ABSENT',
    workSessions: [{ startedAt: iso(0, 10, 0), endedAt: iso(0, 11, 36), durationMinutes: 96 }],
    reason: 'A work session exists for today but there is no matching attendance record.',
    timeline: [{ at: iso(0, 14, 10), label: 'Flag detected' }],
  }),
  seedFlag({
    employeeId: 'emp-1063',
    employeeName: 'Sanjay P',
    employeeCode: 'EMP-1063',
    designation: 'Team Lead',
    departmentId: 'dept-eng',
    departmentName: 'Engineering',
    flagType: 'ATTENDANCE_WITHOUT_SESSION',
    priority: 'MEDIUM',
    status: 'UNDER_REVIEW',
    assignedTo: 'HR',
    detectedAt: iso(1, 19, 0),
    detectedBy: 'Attendance validation',
    updatedAt: iso(1, 19, 20),
    attendanceDate: dateOnly(1),
    checkInAt: iso(1, 9, 15),
    checkOutAt: iso(1, 18, 0),
    totalWorkMinutes: 525,
    attendanceStatus: 'PRESENT',
    workSessions: [],
    reason: 'Attendance shows a full day present but no work sessions were recorded.',
    timeline: [
      { at: iso(1, 19, 0), label: 'Flag detected' },
      { at: iso(1, 19, 20), label: 'Marked Under Review' },
    ],
  }),
  seedFlag({
    employeeId: 'emp-1071',
    employeeName: 'Neha T',
    employeeCode: 'EMP-1071',
    designation: 'HR Executive',
    departmentId: 'dept-hr',
    departmentName: 'Human Resources',
    flagType: 'ATTENDANCE_CORRECTION',
    priority: 'LOW',
    status: 'RESOLVED',
    assignedTo: 'HR',
    detectedAt: iso(4, 16, 0),
    detectedBy: 'Attendance validation',
    updatedAt: iso(4, 16, 30),
    attendanceDate: dateOnly(4),
    checkInAt: iso(4, 9, 0),
    checkOutAt: iso(4, 17, 45),
    totalWorkMinutes: 525,
    attendanceStatus: 'PRESENT',
    workSessions: [{ startedAt: iso(4, 9, 0), endedAt: iso(4, 17, 45), durationMinutes: 525 }],
    reason: 'Check-out time was corrected by an admin after the original entry.',
    timeline: [
      { at: iso(4, 16, 0), label: 'Flag detected' },
      { at: iso(4, 16, 30), label: 'Resolved' },
    ],
    resolution: {
      type: 'Corrected attendance',
      note: 'Correction matched the employee’s reported hours.',
      resolvedBy: 'HR',
      resolvedAt: iso(4, 16, 30),
    },
  }),
  seedFlag({
    employeeId: 'emp-1088',
    employeeName: 'Vikram S',
    employeeCode: 'EMP-1088',
    designation: 'DevOps Engineer',
    departmentId: 'dept-eng',
    departmentName: 'Engineering',
    flagType: 'INVALID_SESSION_DURATION',
    priority: 'HIGH',
    status: 'OPEN',
    assignedTo: null,
    detectedAt: iso(0, 8, 5),
    detectedBy: 'Attendance validation',
    updatedAt: iso(0, 8, 5),
    attendanceDate: dateOnly(0),
    checkInAt: iso(0, 8, 0),
    checkOutAt: iso(0, 8, 1),
    totalWorkMinutes: 660,
    attendanceStatus: 'PRESENT',
    workSessions: [{ startedAt: iso(0, 8, 0), endedAt: iso(0, 8, 1), durationMinutes: 660 }],
    reason: 'Recorded session duration (660m) exceeds the elapsed time between its start and end.',
    timeline: [{ at: iso(0, 8, 5), label: 'Flag detected' }],
  }),
  seedFlag({
    employeeId: 'emp-1094',
    employeeName: 'Anita J',
    employeeCode: 'EMP-1094',
    designation: 'Marketing Associate',
    departmentId: 'dept-marketing',
    departmentName: 'Marketing',
    flagType: 'ACTIVITY_INCONSISTENCY',
    priority: 'MEDIUM',
    status: 'OPEN',
    assignedTo: 'Admin',
    detectedAt: iso(2, 15, 30),
    detectedBy: 'Attendance validation',
    updatedAt: iso(2, 15, 30),
    attendanceDate: dateOnly(2),
    checkInAt: iso(2, 9, 10),
    checkOutAt: iso(2, 18, 0),
    totalWorkMinutes: 530,
    attendanceStatus: 'PRESENT',
    workSessions: [{ startedAt: iso(2, 9, 10), endedAt: iso(2, 18, 0), durationMinutes: 530 }],
    reason: 'No in-app activity was recorded for over 3 hours during an open work session.',
    timeline: [{ at: iso(2, 15, 30), label: 'Flag detected' }],
  }),
]

// Derived from the mock records above — a real implementation would filter by
// the actual /departments list instead of this fixed mock set.
export const MOCK_AUDIT_FLAG_DEPARTMENTS = [
  { id: 'dept-eng', name: 'Engineering' },
  { id: 'dept-design', name: 'Design' },
  { id: 'dept-hr', name: 'Human Resources' },
  { id: 'dept-sales', name: 'Sales' },
  { id: 'dept-marketing', name: 'Marketing' },
]

export interface AuditFlagFilters {
  search?: string
  flagType?: AuditFlagType
  priority?: AuditFlagPriority
  status?: AuditFlagStatus
  departmentId?: string
  fromDate?: string
  toDate?: string
  page: number
  limit: number
}

export interface AuditFlagListResult {
  items: AuditFlag[]
  total: number
  page: number
  limit: number
}

export interface AuditFlagSummary {
  openCount: number
  highPriorityOpenCount: number
  resolvedThisMonthCount: number
  employeesWithOpenFlagsCount: number
}

const delay = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms))

const matches = (flag: AuditFlag, filters: AuditFlagFilters): boolean => {
  if (filters.flagType && flag.flagType !== filters.flagType) return false
  if (filters.priority && flag.priority !== filters.priority) return false
  if (filters.status && flag.status !== filters.status) return false
  if (filters.departmentId && flag.departmentId !== filters.departmentId) return false
  if (filters.fromDate && flag.attendanceDate < filters.fromDate) return false
  if (filters.toDate && flag.attendanceDate > filters.toDate) return false
  if (filters.search) {
    const needle = filters.search.trim().toLowerCase()
    const haystack = `${flag.employeeName} ${flag.employeeCode} ${flag.id}`.toLowerCase()
    if (!haystack.includes(needle)) return false
  }
  return true
}

export async function fetchAuditFlags(filters: AuditFlagFilters): Promise<AuditFlagListResult> {
  await delay()
  const filtered = FLAGS.filter((flag) => matches(flag, filters)).sort(
    (a, b) => new Date(b.detectedAt).getTime() - new Date(a.detectedAt).getTime(),
  )
  const start = (filters.page - 1) * filters.limit
  return {
    items: filtered.slice(start, start + filters.limit),
    total: filtered.length,
    page: filters.page,
    limit: filters.limit,
  }
}

export async function fetchAuditFlagSummary(): Promise<AuditFlagSummary> {
  await delay(200)
  const startOfMonth = new Date()
  startOfMonth.setDate(1)
  startOfMonth.setHours(0, 0, 0, 0)

  const openFlags = FLAGS.filter((flag) => flag.status === 'OPEN' || flag.status === 'UNDER_REVIEW')
  return {
    openCount: openFlags.length,
    highPriorityOpenCount: openFlags.filter((flag) => flag.priority === 'HIGH').length,
    resolvedThisMonthCount: FLAGS.filter(
      (flag) => flag.status === 'RESOLVED' && flag.resolution && new Date(flag.resolution.resolvedAt) >= startOfMonth,
    ).length,
    employeesWithOpenFlagsCount: new Set(openFlags.map((flag) => flag.employeeId)).size,
  }
}

export async function fetchAuditFlag(id: string): Promise<AuditFlag | undefined> {
  await delay(150)
  return FLAGS.find((flag) => flag.id === id)
}

const touch = (flag: AuditFlag, label: string): AuditFlag => {
  const now = new Date().toISOString()
  flag.updatedAt = now
  flag.timeline = [...flag.timeline, { at: now, label }]
  return flag
}

export async function updateAuditFlagStatus(id: string, status: AuditFlagStatus, label: string): Promise<AuditFlag> {
  await delay(250)
  const flag = FLAGS.find((item) => item.id === id)
  if (!flag) throw new Error('Audit flag not found')
  flag.status = status
  touch(flag, label)
  FLAGS = [...FLAGS]
  return flag
}

export async function resolveAuditFlag(
  id: string,
  input: { resolutionType: string; note: string; actor: string },
): Promise<AuditFlag> {
  await delay(300)
  const flag = FLAGS.find((item) => item.id === id)
  if (!flag) throw new Error('Audit flag not found')
  flag.status = 'RESOLVED'
  flag.resolution = {
    type: input.resolutionType,
    note: input.note,
    resolvedBy: input.actor,
    resolvedAt: new Date().toISOString(),
  }
  touch(flag, 'Resolved')
  FLAGS = [...FLAGS]
  return flag
}

export async function dismissAuditFlag(
  id: string,
  input: { reason: string; note: string; actor: string },
): Promise<AuditFlag> {
  await delay(300)
  const flag = FLAGS.find((item) => item.id === id)
  if (!flag) throw new Error('Audit flag not found')
  flag.status = 'DISMISSED'
  flag.dismissal = {
    reason: input.reason,
    note: input.note,
    dismissedBy: input.actor,
    dismissedAt: new Date().toISOString(),
  }
  touch(flag, 'Dismissed')
  FLAGS = [...FLAGS]
  return flag
}
