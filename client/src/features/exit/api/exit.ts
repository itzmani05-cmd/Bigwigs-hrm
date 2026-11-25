import type { Checklist } from '@/features/onboarding/components/ChecklistCard'
import { api } from '@/shared/api/client'

export type ExitStatus =
  | 'SUBMITTED'
  | 'MANAGER_APPROVED'
  | 'REJECTED'
  | 'WITHDRAWN'
  | 'NOTICE_PERIOD'
  | 'CLEARED'
  | 'CLOSED'

export type ExitType = 'RESIGNATION' | 'TERMINATION' | 'RETIREMENT' | 'END_OF_CONTRACT'

export interface EmployeeExit {
  id: string
  employeeId: string
  type: ExitType
  status: ExitStatus
  reason: string
  submittedAt: string
  noticeDays: number
  requestedLastDay: string
  approvedLastDay: string | null
  decisionNote: string | null
  managerApprovedAt: string | null
  approvedAt: string | null
  accessRevokedAt: string | null
  employee: {
    id: string
    employeeCode: string
    name: string
    department: string | null
    designation: string | null
    reportingManager: { id: string; name: string } | null
  }
}

export interface EmployeeExitDetail extends EmployeeExit {
  checklist: Checklist | null
}

export const EXIT_STATUS_LABEL: Record<ExitStatus, string> = {
  SUBMITTED: 'Awaiting manager',
  MANAGER_APPROVED: 'Awaiting HR',
  REJECTED: 'Rejected',
  WITHDRAWN: 'Withdrawn',
  NOTICE_PERIOD: 'Notice period',
  CLEARED: 'Access revoked',
  CLOSED: 'Closed',
}

/** Maps an exit status to a colour in the shared Badge. */
export const EXIT_BADGE_STATUS: Record<ExitStatus, string> = {
  SUBMITTED: 'PENDING',
  MANAGER_APPROVED: 'UNDER_REVIEW',
  REJECTED: 'REJECTED',
  WITHDRAWN: 'CANCELLED',
  NOTICE_PERIOD: 'IN_PROGRESS',
  CLEARED: 'RESOLVED',
  CLOSED: 'COMPLETED',
}

export const EXIT_TYPE_LABEL: Record<ExitType, string> = {
  RESIGNATION: 'Resignation',
  TERMINATION: 'Termination',
  RETIREMENT: 'Retirement',
  END_OF_CONTRACT: 'End of contract',
}

export const fetchMyExit = async () => (await api.get<EmployeeExitDetail | null>('/exits/mine')).data
export const fetchTeamExits = async () => (await api.get<EmployeeExit[]>('/exits/team')).data
export const fetchExits = async (status?: ExitStatus) =>
  (await api.get<EmployeeExit[]>('/exits', { params: status ? { status } : undefined })).data
export const fetchExit = async (id: string) => (await api.get<EmployeeExitDetail>(`/exits/${id}`)).data

export const submitExit = async (body: { reason: string; requestedLastDay?: string }) =>
  (await api.post<EmployeeExit>('/exits', body)).data
export const managerApproveExit = async (id: string) => (await api.post<EmployeeExit>(`/exits/${id}/manager-approve`)).data
export const approveExit = async (id: string, body: { lastWorkingDay?: string; noticeDays?: number }) =>
  (await api.post<EmployeeExitDetail>(`/exits/${id}/approve`, body)).data
export const rejectExit = async (id: string, note: string) => (await api.post<EmployeeExit>(`/exits/${id}/reject`, { note })).data
export const withdrawExit = async (id: string) => (await api.post<EmployeeExit>(`/exits/${id}/withdraw`)).data
export const revokeExitAccess = async (id: string, early: boolean) =>
  (await api.post<EmployeeExitDetail>(`/exits/${id}/revoke-access`, { early })).data
export const changeExitLastDay = async (id: string, lastWorkingDay: string) =>
  (await api.patch<EmployeeExitDetail>(`/exits/${id}/last-day`, { lastWorkingDay })).data
export const closeExit = async (id: string) => (await api.post<EmployeeExitDetail>(`/exits/${id}/close`)).data

type SettlementStatus = 'DRAFT' | 'APPROVED' | 'PAID'

interface SettlementLine {
  id: string
  type: 'EARNING' | 'DEDUCTION'
  code: string
  label: string
  amount: number
  note: string | null
  isAuto: boolean
}

export interface Settlement {
  id: string
  exitId: string
  status: SettlementStatus
  netAmount: number
  approvedAt: string | null
  paidAt: string | null
  paymentReference: string | null
  lines: SettlementLine[]
}

export const fetchSettlement = async (exitId: string) =>
  (await api.get<Settlement | null>(`/exits/${exitId}/settlement`)).data
export const generateSettlement = async (exitId: string) =>
  (await api.post<Settlement>(`/exits/${exitId}/settlement`)).data
export const recalculateSettlement = async (exitId: string) =>
  (await api.post<Settlement>(`/exits/${exitId}/settlement/recalculate`)).data
export const addSettlementLine = async (
  exitId: string,
  body: { type: 'EARNING' | 'DEDUCTION'; label: string; amount: number },
) => (await api.post<Settlement>(`/exits/${exitId}/settlement/lines`, body)).data
export const updateSettlementLine = async (lineId: string, body: { label?: string; amount?: number }) =>
  (await api.patch<Settlement>(`/exits/settlement-lines/${lineId}`, body)).data
export const removeSettlementLine = async (lineId: string) =>
  (await api.delete<Settlement>(`/exits/settlement-lines/${lineId}`)).data
export const approveSettlement = async (exitId: string) =>
  (await api.post<Settlement>(`/exits/${exitId}/settlement/approve`)).data
export const markSettlementPaid = async (exitId: string, reference: string) =>
  (await api.post<Settlement>(`/exits/${exitId}/settlement/pay`, { reference })).data

export type ExitTaskRole = 'MANAGER' | 'IT' | 'FINANCE' | 'HR'

export const EXIT_TASK_ROLE_LABEL: Record<ExitTaskRole, { title: string; hint: string }> = {
  MANAGER: { title: 'Manager', hint: 'Handover and knowledge transfer' },
  IT: { title: 'IT', hint: 'Revoke access and collect devices' },
  FINANCE: { title: 'Finance', hint: 'Settlement and dues' },
  HR: { title: 'HR', hint: 'Documents and exit closure' },
}

export interface ExitTask {
  itemId: string
  title: string
  description: string | null
  role: ExitTaskRole
  dueDate: string | null
  overdue: boolean
  isRequired: boolean
  status: string
  kind: 'MANUAL' | 'AUTO'
  exit: {
    id: string
    status: ExitStatus
    lastWorkingDay: string | null
    employeeId: string
    employeeName: string
  }
}

export interface ExitTasksSummary {
  roles: ExitTaskRole[]
  tasks: Record<ExitTaskRole, ExitTask[]>
  overdue: number
  total: number
}

export const EXIT_TASKS_KEY = ['exit-tasks'] as const
export const fetchExitTasks = async () => (await api.get<ExitTasksSummary>('/exits/tasks')).data
export const updateExitTask = async (itemId: string, status: 'DONE' | 'PENDING') =>
  (await api.patch(`/exits/tasks/${itemId}`, { status })).data

export interface HandoverPreview {
  reports: Array<{ id: string; name: string }>
  teams: Array<{ id: string; name: string }>
  projects: Array<{ id: string; name: string }>
  openTasks: number
  pendingApprovals: number
}

export type HandoverKind = 'reports' | 'teams' | 'projects' | 'tasks' | 'approvals'

export interface HandoverResult {
  reports: number
  teams: number
  projects: number
  tasks: number
  approvals: number
  skippedApprovals: number
  newManager: string
}

export const fetchHandover = async (exitId: string) =>
  (await api.get<HandoverPreview>(`/exits/${exitId}/handover`)).data
export const handoverExit = async (
  exitId: string,
  body: { newManagerId: string; include: Record<HandoverKind, boolean> },
) => (await api.post<HandoverResult>(`/exits/${exitId}/handover`, body)).data
