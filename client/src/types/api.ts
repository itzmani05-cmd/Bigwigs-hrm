export interface SafeUser {
  id: string
  email: string
  fullName: string | null
  isActive: boolean
  isVerified: boolean
  lastLoginAt: string | null
  createdAt: string
  updatedAt: string
}

export interface CurrentUserProfile {
  user: SafeUser
  employeeId: string | null
  permissions: string[]
  /** Names of the user's active roles, e.g. "Project Manager", "Team Leader". */
  roles?: string[]
  /** Linked employee's name, when the account has an employee profile. */
  displayName?: string | null
  /** Storage key of the linked employee's profile photo, if any. */
  profilePhotoUrl?: string | null
}

export interface Department {
  id: string
  name: string
  code: string
  description: string | null
  isActive: boolean
}

export interface Designation {
  id: string
  name: string
  code: string
  description: string | null
  isActive: boolean
}

export interface Shift {
  id: string
  name: string
  code: string
  startTime: string
  endTime: string
  breakDurationMinutes: number
  lateGraceMinutes: number
  isOvernight: boolean
  isActive: boolean
}

export interface EmployeeUserRef {
  id: string
  email: string
  isActive: boolean
  /** Active role grants (returned by the employees API). */
  userRoles?: Array<{ role: { name: string } }>
}

export interface Employee {
  id: string
  userId: string
  employeeCode: string
  firstName: string
  lastName: string | null
  displayName: string | null
  profilePhotoUrl: string | null
  departmentId: string | null
  designationId: string | null
  shiftId: string | null
  employmentType: string | null
  employmentStatus: string
  joiningDate: string
  exitDate: string | null
  reportingManagerId: string | null
  workLocation: string | null
  department: Department | null
  designation: Designation | null
  shift: Shift | null
  reportingManager: Employee | null
  user: EmployeeUserRef
}

export interface PaginatedResult<T> {
  items: T[]
  total: number
  page: number
  limit: number
}

export interface PersonalInfo {
  employeeId: string
  dateOfBirth: string | null
  gender: string | null
  maritalStatus: string | null
  personalEmail: string | null
  phone: string | null
  alternatePhone: string | null
  addressLine1: string | null
  addressLine2: string | null
  city: string | null
  state: string | null
  country: string | null
  postalCode: string | null
}

export interface EmergencyContact {
  id: string
  employeeId: string
  name: string
  relationship: string
  phone: string
  alternatePhone: string | null
  address: string | null
  isPrimary: boolean
}

export interface EmployeeDocument {
  id: string
  employeeId: string
  documentType: string
  documentName: string
  storagePath: string
  fileSize: number | null
  mimeType: string | null
  isVerified: boolean
  verifiedBy: string | null
  verifiedAt: string | null
  uploadedBy: string
  uploadedAt: string
  expiresAt: string | null
}

export interface LeaveType {
  id: string
  name: string
  code: string
  description: string | null
  defaultDaysPerYear: number
  isPaid: boolean
  allowHalfDay: boolean
  requiresAttachment: boolean
  isActive: boolean
}

export interface LeaveBalance {
  id: string
  employeeId: string
  leaveTypeId: string
  year: number
  allocatedDays: number
  carriedForwardDays: number
  usedDays: number
  pendingDays: number
  remainingDays: number
  leaveType: LeaveType
}

export interface LeaveApproval {
  id: string
  leaveRequestId: string
  approverId: string
  approvalLevel: number
  status: string
  actionedAt: string | null
  comments: string | null
}

export interface LeaveRequest {
  id: string
  employeeId: string
  leaveTypeId: string
  startDate: string
  endDate: string
  durationDays: number
  isHalfDay: boolean
  halfDayType: string | null
  reason: string | null
  attachmentId: string | null
  status: string
  appliedAt: string
  employee: Employee
  leaveType: LeaveType
  approvals: LeaveApproval[]
}

export interface Holiday {
  id: string
  name: string
  description: string | null
  holidayDate: string
  holidayType: string
  isOptional: boolean
  isActive: boolean
  createdBy: string
}

export interface EventAttendee {
  id: string
  eventId: string
  employeeId: string
  employee?: Employee
}

export interface CompanyEvent {
  id: string
  title: string
  description: string | null
  startAt: string
  endAt: string | null
  location: string | null
  isActive: boolean
  createdBy: string
  attendees?: EventAttendee[]
}

/** Employee birthday as month (1-12) and day; the birth year is never sent. */
export interface Birthday {
  employeeId: string
  name: string
  month: number
  day: number
}

export interface ProjectPersonRef {
  id: string
  employeeCode: string
  firstName: string
  lastName: string | null
  displayName: string | null
  profilePhotoUrl: string | null
}

export interface Project {
  id: string
  name: string
  description: string | null
  projectCode: string
  status: string
  priority: string
  startDate: string | null
  endDate: string | null
  ownerId: string | null
  /** Billing client the project is delivered for (Invoice & Billing). */
  clientId: string | null
  client?: { id: string; name: string } | null
  isArchived: boolean
  createdBy: string
  updatedBy: string | null
  createdAt: string
  updatedAt: string
  owner: ProjectPersonRef | null
  _count: { members: number; boards: number; tasks: number; targets: number }
  taskProgress?: { total: number; completed: number; percent: number }
}

/** GET /projects/:id/summary — completion, timeline and per-member task load. */
export interface ProjectSummary {
  createdAt: string
  updatedAt: string
  createdBy: { name: string | null; email: string } | null
  lastCompletedAt: string | null
  tasks: {
    total: number
    completed: number
    percent: number
    open: number
    overdue: number
    dueNext7Days: number
    completedLast7Days: number
    unassignedOpen: number
  }
  byStatus: Array<{ name: string; isDone: boolean; color: string | null; count: number }>
  byPriority: Record<'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT', number>
  members: Array<{
    role: string
    joinedAt: string
    employee: ProjectPersonRef & { designation: { name: string } | null }
    assigned: number
    completed: number
    overdue: number
  }>
}

export interface ProjectMemberEmployee extends ProjectPersonRef {
  designation: { id: string; name: string } | null
  department: { id: string; name: string } | null
  user: { id: string; email: string }
}

export interface ProjectMember {
  id: string
  projectId: string
  employeeId: string
  role: string
  joinedAt: string
  leftAt: string | null
  isActive: boolean
  employee: ProjectMemberEmployee
}

export interface ProjectTarget {
  id: string
  projectId: string
  title: string
  description: string | null
  targetValue: number
  currentValue: number
  unit: string | null
  startDate: string | null
  dueDate: string | null
  status: string
  percentComplete: number
  createdBy: string
  createdAt: string
  updatedAt: string
}

export interface BoardGroup {
  id: string
  boardId: string
  name: string
  position: number
  color: string | null
  isDone: boolean
}

export interface Board {
  id: string
  projectId: string
  name: string
  description: string | null
  boardType: string | null
  position: number
  isArchived: boolean
  createdBy: string
  createdAt: string
  updatedAt: string
  _count: { tasks: number; groups: number }
  groups?: BoardGroup[]
}

export interface TaskAssignee {
  id: string
  taskId: string
  employeeId: string
  assignedAt: string
  employee: ProjectPersonRef
}

export interface TaskComment {
  id: string
  taskId: string
  authorId: string
  content: string
  createdAt: string
  updatedAt: string
  author: ProjectPersonRef
}

export interface TaskAttachment {
  id: string
  taskId: string
  uploadedBy: string
  fileName: string
  storageKey: string
  mimeType: string | null
  fileSize: number | null
  createdAt: string
  uploader: ProjectPersonRef
}

export interface Task {
  id: string
  groupId: string
  title: string
  description: string | null
  priority: string
  startDate: string | null
  dueDate: string | null
  position: number
  isArchived: boolean
  completedAt: string | null
  createdBy: string
  createdAt: string
  updatedAt: string
  assignees: TaskAssignee[]
  _count: { comments: number; attachments: number }
  group?: BoardGroup
  board?: { id: string; name: string; projectId: string }
}

export interface AttendanceEmployeeRef {
  id: string
  employeeCode: string
  firstName: string
  lastName: string | null
  displayName: string | null
  profilePhotoUrl?: string | null
  departmentId: string | null
  shiftId: string | null
}

export interface Attendance {
  id: string
  employeeId: string
  attendanceDate: string
  checkInAt: string | null
  checkOutAt: string | null
  status: string
  lateMinutes: number
  totalWorkMinutes: number
  totalBreakMinutes: number
  source: string
  correctionReason: string | null
  correctedBy: string | null
  correctedAt: string | null
  createdAt: string
  updatedAt: string
  employee?: AttendanceEmployeeRef
  correctedByUser?: { id: string; email: string } | null
}

export interface WorkSession {
  id: string
  employeeId: string
  attendanceId: string
  startedAt: string
  endedAt: string | null
  durationMinutes: number | null
  source: string
  createdAt: string
  updatedAt: string
}

export interface ActivityPresence {
  userId: string
  status: 'ONLINE' | 'OFFLINE'
  lastActiveAt: string | null
  currentPath: string | null
}

export interface Permission {
  id: string
  name: string
  module: string
  action: string
  description: string | null
}

export interface RolePermission {
  id: string
  roleId: string
  permissionId: string
  permission: Permission
}

export interface Role {
  id: string
  name: string
  description: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string
  rolePermissions: RolePermission[]
}

export interface UserRoleAssignment {
  id: string
  userId: string
  roleId: string
  assignedAt: string
  revokedAt: string | null
  role: Role
}

export interface AuditLog {
  id: string
  actorId: string | null
  action: string
  entityType: string
  entityId: string | null
  metadata: Record<string, unknown> | null
  createdAt: string
  actor: { id: string; email: string } | null
}
