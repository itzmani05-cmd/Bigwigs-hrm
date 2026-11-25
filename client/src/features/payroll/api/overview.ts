import type { RunSummary, Timeline } from './runs'
import { api } from '@/shared/api/client'

// --- Overview -------------------------------------------------------------------

export interface PayrollOverview {
  month: number
  year: number
  label: string
  stats: {
    totalEmployees: number
    activeEmployees: number
    inactiveEmployees: number
    employeesInPayroll: number
    payrollThisMonth: number
    totalDeductions: number
    employerContribution: number
    pendingPayments: number
    pendingPaymentAmount: number
  }
  currentRun: RunSummary | null
  timeline: Timeline
  chart: PayrollChartPoint[]
  recentRuns: RunSummary[]
  reminders: Array<{ type: string; label: string; description: string; count?: number }>
}

export interface PayrollChartPoint {
  month: number
  year: number
  label: string
  netSalary: number
  deductions: number
  employerContribution: number
}

export const fetchOverview = (month: number, year: number) =>
  api.get<PayrollOverview>('/payroll/overview', { params: { month, year } }).then((r) => r.data)
