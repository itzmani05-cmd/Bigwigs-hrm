import type { Checklist, ChecklistItemStatus } from '../components/checklist/ChecklistCard'
import { api } from './api'

export const MY_ONBOARDING_KEY = ['checklist', 'mine'] as const

export const fetchMyOnboarding = async () => (await api.get<Checklist | null>('/checklists/mine')).data
export const updateMyOnboardingItem = async (itemId: string, status: ChecklistItemStatus) =>
  (await api.patch<Checklist>(`/checklists/mine/items/${itemId}`, { status })).data

export type TemplateType = 'ONBOARDING' | 'OFFBOARDING'
export type AssigneeRole = 'HR' | 'IT' | 'MANAGER' | 'EMPLOYEE' | 'FINANCE'

export interface TemplateItem {
  title: string
  description: string | null
  kind: 'MANUAL' | 'AUTO'
  autoCheckKey: string | null
  assigneeRole: AssigneeRole | null
  dueOffsetDays: number | null
  isRequired: boolean
}

export interface ChecklistTemplate {
  id: string
  type: TemplateType
  name: string
  items: TemplateItem[]
}


export interface ChecklistSummary {
  id: string
  status: 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
  startedAt: string
  completedAt: string | null
  progress: { done: number; total: number; percent: number }
  overdueCount: number
  employee: {
    id: string
    employeeCode: string
    name: string
    department: string | null
    designation: string | null
    joiningDate: string
  }
}

/** Everyone's checklist of one type, for HR. */
export const fetchChecklists = async (type: TemplateType) =>
  (await api.get<ChecklistSummary[]>('/checklists', { params: { type } })).data
