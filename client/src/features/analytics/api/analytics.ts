import { api } from '@/shared/api/client'

// --- Payroll ----------------------------------------------------------------

export interface PayrollTrendPoint {
  month: number
  year: number
  label: string
  hasRun: boolean
  employees: number
  gross: number
  net: number
  deductions: number
  employerContribution: number
  employerCost: number
}

export interface PayrollAnalytics {
  month: number
  year: number
  label: string
  runId: string | null
  runStatus: string | null
  trend: PayrollTrendPoint[]
  /** Percent change against the previous month; null when there is nothing to compare. */
  changes: Record<'gross' | 'net' | 'deductions' | 'employerCost' | 'employees', number | null>
  departments: Array<{
    department: string
    employees: number
    gross: number
    net: number
    deductions: number
    avgNet: number
  }>
  composition: Array<{ name: string; value: number }>
  distribution: Array<{ band: string; count: number }>
  topNet: Array<{ code: string; name: string; department: string | null; value: number }>
  topLop: Array<{ code: string; name: string; department: string | null; days: number; value: number }>
}

export const fetchPayrollAnalytics = (month: number, year: number) =>
  api.get<PayrollAnalytics>('/payroll/analytics', { params: { month, year } }).then((r) => r.data)
