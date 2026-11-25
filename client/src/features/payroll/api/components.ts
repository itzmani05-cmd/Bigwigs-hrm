import type { Paginated } from './common'
import { api } from '@/shared/api/client'

// --- Components ---------------------------------------------------------------

export type ComponentType = 'EARNING' | 'DEDUCTION' | 'EMPLOYER_CONTRIBUTION' | 'REIMBURSEMENT'

export type CalculationType =
  | 'FIXED'
  | 'PERCENTAGE_OF_BASIC'
  | 'PERCENTAGE_OF_GROSS'
  | 'PERCENTAGE_OF_COMPONENT'
  | 'BALANCE'
  | 'MANUAL'

export const COMPONENT_TYPES: ComponentType[] = ['EARNING', 'DEDUCTION', 'EMPLOYER_CONTRIBUTION', 'REIMBURSEMENT']

export const CALCULATION_TYPES: CalculationType[] = [
  'FIXED',
  'PERCENTAGE_OF_GROSS',
  'PERCENTAGE_OF_BASIC',
  'PERCENTAGE_OF_COMPONENT',
  'BALANCE',
  'MANUAL',
]

export interface SalaryComponent {
  id: string
  code: string
  name: string
  type: ComponentType
  taxable: boolean
  pfApplicable: boolean
  esiApplicable: boolean
  professionalTaxable: boolean
  tdsApplicable: boolean
  lopApplicable: boolean
  isRecurring: boolean
  isActive: boolean
  description: string | null
  isStatutory: boolean
  calculations: CalculationType[]
  structureCount: number
}

export type SalaryComponentInput = Partial<
  Pick<
    SalaryComponent,
    | 'code'
    | 'name'
    | 'type'
    | 'taxable'
    | 'pfApplicable'
    | 'esiApplicable'
    | 'professionalTaxable'
    | 'tdsApplicable'
    | 'lopApplicable'
    | 'isRecurring'
    | 'isActive'
  >
> & { description?: string }

export interface ComponentList extends Paginated<SalaryComponent> {
  stats: { total: number; earning: number; deduction: number; employerContribution: number; reimbursement: number }
}

export const fetchComponents = (params: { search?: string; type?: string; active?: string; limit?: number } = {}) =>
  api.get<ComponentList>('/payroll/components', { params: { limit: 100, ...params } }).then((r) => r.data)

export const createComponent = (input: SalaryComponentInput) =>
  api.post<SalaryComponent>('/payroll/components', input).then((r) => r.data)

export const updateComponent = (id: string, input: SalaryComponentInput) =>
  api.patch<SalaryComponent>(`/payroll/components/${id}`, input).then((r) => r.data)

export const deleteComponent = (id: string) => api.delete(`/payroll/components/${id}`)
