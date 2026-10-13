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

export interface TemplatesResponse {
  templates: ChecklistTemplate[]
  autoChecks: Array<{ key: string; label: string }>
}

export const ASSIGNEE_OPTIONS: Array<{ value: AssigneeRole; label: string }> = [
  { value: 'HR', label: 'HR' },
  { value: 'IT', label: 'IT' },
  { value: 'MANAGER', label: 'Manager' },
  { value: 'EMPLOYEE', label: 'Employee' },
  { value: 'FINANCE', label: 'Finance' },
]

export const fetchTemplates = async () => (await api.get<TemplatesResponse>('/checklist-templates')).data
export const saveTemplateItems = async (id: string, items: TemplateItem[]) =>
  (
    await api.put<TemplatesResponse>(`/checklist-templates/${id}/items`, {
      items: items.map((item) => ({
        title: item.title.trim(),
        description: item.description?.trim() || undefined,
        kind: item.kind,
        autoCheckKey: item.kind === 'AUTO' ? (item.autoCheckKey ?? undefined) : undefined,
        assigneeRole: item.assigneeRole ?? undefined,
        dueOffsetDays: item.dueOffsetDays ?? undefined,
        isRequired: item.isRequired,
      })),
    })
  ).data
