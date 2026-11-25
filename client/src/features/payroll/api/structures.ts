import type { Paginated } from './common'
import type { CalculationType, ComponentType } from './components'
import { api } from '@/shared/api/client'

// --- Structures ---------------------------------------------------------------

export interface StructureSummary {
  id: string
  name: string
  code: string
  description: string | null
  effectiveFrom: string
  effectiveTo: string | null
  isActive: boolean
  status: 'ACTIVE' | 'INACTIVE'
  totalComponents: number
  employees: number
  departments: string[]
  employmentTypes: string[]
}

export interface StructureComponentInput {
  componentId: string
  calculation: CalculationType
  baseComponentId?: string
  fixedAmount?: number
  percentage?: number
  displayOrder?: number
}

export interface StructureDetail {
  id: string
  name: string
  code: string
  description: string | null
  effectiveFrom: string
  effectiveTo: string | null
  isActive: boolean
  components: Array<
    StructureComponentInput & {
      id: string
      code: string
      name: string
      type: ComponentType
      baseComponentId: string | null
      fixedAmount: number | null
      percentage: number | null
    }
  >
}

export interface StructureInput {
  name: string
  code: string
  description?: string
  effectiveFrom: string
  effectiveTo?: string | null
  isActive?: boolean
  components: StructureComponentInput[]
}

export interface SalaryBreakdown {
  monthlyGross: number
  lines: Array<{ componentId: string; code: string; name: string; type: ComponentType; calculation: CalculationType; amount: number }>
  totals: { earnings: number; deductions: number; employerContributions: number }
}

export interface StructureList extends Paginated<StructureSummary> {
  stats: { total: number; active: number; inactive: number; assignedEmployees: number }
}

export const fetchStructures = (params: { search?: string; status?: string; page?: number; limit?: number } = {}) =>
  api.get<StructureList>('/payroll/salary-structures', { params }).then((r) => r.data)

export const fetchStructure = (id: string) =>
  api.get<StructureDetail>(`/payroll/salary-structures/${id}`).then((r) => r.data)

export const previewStructure = (id: string, monthlyGross: number) =>
  api
    .get<SalaryBreakdown>(`/payroll/salary-structures/${id}/preview`, { params: { monthlyGross } })
    .then((r) => r.data)

export const createStructure = (input: StructureInput) =>
  api.post<StructureDetail>('/payroll/salary-structures', input).then((r) => r.data)

export const updateStructure = (id: string, input: Partial<StructureInput>) =>
  api.patch<StructureDetail>(`/payroll/salary-structures/${id}`, input).then((r) => r.data)

export const deleteStructure = (id: string) => api.delete(`/payroll/salary-structures/${id}`)
