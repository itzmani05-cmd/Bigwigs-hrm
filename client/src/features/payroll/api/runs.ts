import type { EmployeeBrief, Paginated } from './common'
import { api } from '@/shared/api/client'

// --- Runs -----------------------------------------------------------------------

export type RunStatus = 'DRAFT' | 'CALCULATED' | 'APPROVED' | 'FINALIZED' | 'CANCELLED'

export const RUN_STATUSES: RunStatus[] = ['DRAFT', 'CALCULATED', 'APPROVED', 'FINALIZED', 'CANCELLED']

export type LopMethod = 'CALENDAR_DAYS' | 'WORKING_DAYS' | 'FIXED_30_DAYS'

export const LOP_METHOD_LABEL: Record<LopMethod, string> = {
  CALENDAR_DAYS: 'Calendar days',
  WORKING_DAYS: 'Working days',
  FIXED_30_DAYS: 'Fixed 30 days',
}

export const TIMELINE_LABEL: Record<string, { label: string; description: string }> = {
  PREPARATION: { label: 'Preparation', description: 'Create the run and check salaries and attendance' },
  CALCULATION: { label: 'Calculation', description: 'Calculate salary, deductions and contributions' },
  APPROVAL: { label: 'Approval', description: 'Review and approve payroll' },
  FINALIZATION: { label: 'Finalization', description: 'Finalize and lock payroll' },
  PAYMENT: { label: 'Payment', description: 'Process salary payments' },
  PAYSLIP: { label: 'Payslip', description: 'Publish payslips to employees' },
}

export interface RunTotals {
  employees: number
  grossEarnings: number
  totalEarnings: number
  totalDeductions: number
  totalEmployerContributions: number
  netSalary: number
  employerCost: number
}

export interface RunSummary extends RunTotals {
  id: string
  payrollMonth: number
  payrollYear: number
  label: string
  periodStart: string
  periodEnd: string
  payDate: string | null
  status: RunStatus
  calculatedAt: string | null
  approvedAt: string | null
  finalizedAt: string | null
  createdAt: string
  createdBy?: string | null
}

export interface Timeline {
  steps: string[]
  current: string
}

export interface MissingSalary {
  employeeId: string
  employeeCode: string
  name: string
}

export interface RunDetail extends RunSummary {
  lopCalculationMethod: LopMethod
  statutoryRuleVersion: string | null
  notes: string | null
  itemCounts: { calculated: number; hold: number }
  payments: { pending: number; failed: number; paid: number; pendingAmount: number; paidAmount: number }
  payslips: { generated: number; published: number }
  timeline: Timeline
  history: Array<{ action: string; at: string; by: string | null }>
  readiness: { eligibleEmployees: number; missingSalary: MissingSalary[] } | null
}

export interface RunItemRow {
  id: string
  employee: EmployeeBrief
  status: string
  monthlyGross: number
  paidDays: number
  lopDays: number
  grossEarnings: number
  totalEarnings: number
  totalDeductions: number
  totalEmployerContributions: number
  netSalary: number
  adjustmentCount: number
  payment: { id: string; status: string } | null
  payslip: { id: string; status: string; payslipNumber: string } | null
}

export interface ItemLine {
  id: string
  code: string
  name: string
  type: string
  quantity: number | null
  rate: number | null
  baseAmount: number | null
  amount: number
  description: string | null
}

export interface RunItemDetail {
  id: string
  payrollRunId: string
  employee: EmployeeBrief & { state: string | null }
  status: string
  monthlyGross: number
  monthlyCtc: number | null
  attendance: {
    calendarDays: number
    workingDays: number
    paidDays: number
    presentDays: number
    absentDays: number
    paidLeaveDays: number
    unpaidLeaveDays: number
    halfDays: number
  }
  lop: {
    days: number
    baseAmount: number
    dailyRate: number
    amount: number
    entries: Array<{ date: string; days: number; source: string; reason: string | null; amount: number }>
  }
  earnings: ItemLine[]
  deductions: ItemLine[]
  employerContributions: ItemLine[]
  adjustments: Array<{
    id: string
    type: string
    name: string
    amount: number
    isEarning: boolean
    taxable: boolean
    status: string
    reason: string | null
  }>
  statutoryContributions: Array<{
    type: string
    side: string
    subType: string | null
    wageBase: number
    rate: number
    amount: number
    description: string | null
  }>
  tds: {
    amount: number
    financialYear: string
    taxableIncomeYtd: number
    taxDeductedYtd: number
    description: string | null
    computation: {
      regime: string
      annualGross: number
      exemptions: number
      deductions: number
      taxableIncome: number
      totalTax: number
      remainingTax: number
    } | null
  } | null
  totals: {
    grossEarnings: number
    totalEarnings: number
    totalDeductions: number
    totalEmployerContributions: number
    netSalary: number
    employerCost: number
    pfWage: number
    esiWage: number
    taxableIncome: number
  }
  payments: Array<{
    id: string
    amount: number
    method: string
    status: string
    transactionRef: string | null
    paidAt: string | null
    failedAt: string | null
    failureReason: string | null
  }>
  payslip: { id: string; payslipNumber: string; status: string; publishedAt: string | null } | null
}

export const ADJUSTMENT_TYPES = [
  'ARREAR',
  'RECOVERY',
  'BONUS',
  'INCENTIVE',
  'OVERTIME',
  'REIMBURSEMENT',
  'ADVANCE',
  'LOAN',
  'OTHER',
] as const

export interface AdjustmentInput {
  type: (typeof ADJUSTMENT_TYPES)[number]
  name: string
  amount: number
  isEarning: boolean
  taxable?: boolean
  reason?: string
}

export interface RunList extends Paginated<RunSummary> {
  stats: { total: number; draft: number; calculated: number; approved: number; finalized: number; cancelled: number }
}

export const fetchRuns = (params: { search?: string; status?: string; year?: number; page?: number; limit?: number }) =>
  api.get<RunList>('/payroll/runs', { params }).then((r) => r.data)

export const fetchRun = (id: string) => api.get<RunDetail>(`/payroll/runs/${id}`).then((r) => r.data)

export const fetchRunItems = (id: string, params: { search?: string; status?: string; page?: number; limit?: number }) =>
  api.get<Paginated<RunItemRow>>(`/payroll/runs/${id}/items`, { params }).then((r) => r.data)

export const exportRun = async (id: string, fileName: string) => {
  const { data } = await api.get<Blob>(`/payroll/runs/${id}/export`, { responseType: 'blob' })
  const url = URL.createObjectURL(data)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  link.click()
  URL.revokeObjectURL(url)
}

export const fetchRunItem = (id: string, itemId: string) =>
  api.get<RunItemDetail>(`/payroll/runs/${id}/items/${itemId}`).then((r) => r.data)

export const createRun = (input: {
  payrollMonth: number
  payrollYear: number
  payDate?: string
  lopCalculationMethod?: LopMethod
  notes?: string
}) => api.post<RunDetail>('/payroll/runs', input).then((r) => r.data)

export const deleteRun = (id: string) => api.delete(`/payroll/runs/${id}`)

export const calculateRun = (id: string) =>
  api
    .post<{ run: RunDetail; calculated: number; skipped: Array<MissingSalary & { reason: string }> }>(
      `/payroll/runs/${id}/calculate`,
    )
    .then((r) => r.data)

export const runAction = (id: string, action: 'approve' | 'reopen' | 'finalize' | 'cancel') =>
  api.post<RunDetail>(`/payroll/runs/${id}/${action}`, {}).then((r) => r.data)

export const holdItem = (id: string, itemId: string) =>
  api.post<RunItemDetail>(`/payroll/runs/${id}/items/${itemId}/hold`).then((r) => r.data)

export const releaseItem = (id: string, itemId: string) =>
  api.post<RunItemDetail>(`/payroll/runs/${id}/items/${itemId}/release`).then((r) => r.data)

export const addAdjustment = (id: string, itemId: string, input: AdjustmentInput) =>
  api.post<RunItemDetail>(`/payroll/runs/${id}/items/${itemId}/adjustments`, input).then((r) => r.data)

export const removeAdjustment = (id: string, itemId: string, adjustmentId: string) =>
  api.delete<RunItemDetail>(`/payroll/runs/${id}/items/${itemId}/adjustments/${adjustmentId}`).then((r) => r.data)

export const markPaymentsPaid = (id: string, input: { transactionRef?: string; paidAt?: string } = {}) =>
  api.post<{ updated: number; run: RunDetail }>(`/payroll/runs/${id}/payments/mark-paid`, input).then((r) => r.data)

export const failPayment = (id: string, paymentId: string, reason: string) =>
  api.post<RunDetail>(`/payroll/runs/${id}/payments/${paymentId}/fail`, { reason }).then((r) => r.data)

export const publishPayslips = (id: string) =>
  api.post<{ published: number; run: RunDetail }>(`/payroll/runs/${id}/payslips/publish`, {}).then((r) => r.data)
