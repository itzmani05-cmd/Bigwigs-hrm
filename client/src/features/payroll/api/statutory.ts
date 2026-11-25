import { api } from '@/shared/api/client'

// --- Statutory rules ------------------------------------------------------------

export type StatutoryType = 'PF' | 'ESI' | 'PROFESSIONAL_TAX' | 'TDS' | 'OTHER'

export type RuleStatus = 'ACTIVE' | 'EXPIRED' | 'INACTIVE' | 'UPCOMING'

export interface StatutoryRuleRow {
  id: string
  source: 'STATUTORY' | 'PROFESSIONAL_TAX'
  type: StatutoryType
  name: string
  ruleVersion: string | null
  employeeRate: number | null
  employerRate: number | null
  wageCeiling: number | null
  stateCode: string | null
  minimumSalary: number | null
  maximumSalary: number | null
  taxAmount: number | null
  frequency: string | null
  effectiveFrom: string
  effectiveTo: string | null
  isActive: boolean
  status: RuleStatus
  notes: string | null
}

export interface StatutoryRuleInput {
  type: Exclude<StatutoryType, 'PROFESSIONAL_TAX'>
  name: string
  ruleVersion: string
  effectiveFrom: string
  effectiveTo?: string | null
  employeeRate?: number | null
  employerRate?: number | null
  wageCeiling?: number | null
  isActive?: boolean
  notes?: string
}

export interface ProfessionalTaxInput {
  stateCode: string
  authorityName?: string
  effectiveFrom: string
  effectiveTo?: string | null
  minimumSalary: number
  maximumSalary?: number | null
  taxAmount: number
  frequency: 'MONTHLY' | 'HALF_YEARLY' | 'YEARLY'
  isActive?: boolean
}

export const fetchStatutoryRules = (params: { type?: string; status?: string; search?: string } = {}) =>
  api
    .get<{
      items: StatutoryRuleRow[]
      stats: { total: number; active: number; expiringSoon: number; inactive: number }
    }>('/payroll/statutory-rules', { params })
    .then((r) => r.data)

export const createStatutoryRule = (input: StatutoryRuleInput) => api.post('/payroll/statutory-rules', input)

export const updateStatutoryRule = (id: string, input: Partial<StatutoryRuleInput>) =>
  api.patch(`/payroll/statutory-rules/${id}`, input)

export const deleteStatutoryRule = (id: string) => api.delete(`/payroll/statutory-rules/${id}`)

export const createProfessionalTaxRule = (input: ProfessionalTaxInput) =>
  api.post('/payroll/professional-tax-rules', input)

export const updateProfessionalTaxRule = (id: string, input: Partial<ProfessionalTaxInput>) =>
  api.patch(`/payroll/professional-tax-rules/${id}`, input)

export const deleteProfessionalTaxRule = (id: string) => api.delete(`/payroll/professional-tax-rules/${id}`)
