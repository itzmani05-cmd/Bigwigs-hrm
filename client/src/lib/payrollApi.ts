import { api } from './api'

// Typed client for the payroll processing API (server/src/payroll). Reports
// and self-service payslips live separately under /payroll/reports.

export const formatInr = (value: number) =>
  `₹${value.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`

export const avatarPalette = [
  'bg-primary/10 text-primary',
  'bg-secondary/10 text-secondary',
  'bg-success/10 text-success-text',
  'bg-warning/10 text-warning-text',
  'bg-danger/10 text-danger-text',
  'bg-info/10 text-info-text',
]

export const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase()

export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

/** "2026-2027" for the financial year (Apr–Mar) a date falls in. */
export const financialYearOf = (date = new Date()) => {
  const start = date.getMonth() >= 3 ? date.getFullYear() : date.getFullYear() - 1
  return `${start}-${start + 1}`
}

export const recentFinancialYears = (count = 4) => {
  const start = Number(financialYearOf().slice(0, 4))
  return Array.from({ length: count }, (_, i) => `${start + 1 - i}-${start + 2 - i}`)
}

/** "2026-2027" -> "FY 2026-27" */
export const fyLabel = (fy: string) => `FY ${fy.slice(0, 4)}-${fy.slice(7, 9)}`

export const humanize = (value: string) =>
  value.charAt(0) + value.slice(1).toLowerCase().replace(/_/g, ' ')

export interface Paginated<T> {
  items: T[]
  total: number
  page: number
  limit: number
}

export interface IdName {
  id: string
  name: string
}

export interface EmployeeBrief {
  id: string
  employeeCode: string
  name: string
  email: string
  profilePhotoUrl: string | null
  employmentType: string | null
  employmentStatus: string
  department: IdName | null
  designation: IdName | null
}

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

// --- Employees & salaries ---------------------------------------------------------

export interface SalarySummary {
  id: string
  salaryStructure: { id: string; name: string; code: string }
  monthlyGross: number
  annualGross: number
  monthlyCtc: number | null
  annualCtc: number | null
  effectiveFrom: string
  effectiveTo: string | null
  reason: string | null
  isActive: boolean
}

export interface PayrollEmployeeRow extends EmployeeBrief {
  salary: SalarySummary | null
  grossSalary: number | null
  inPayroll: boolean
}

export interface PayrollEmployeeList extends Paginated<PayrollEmployeeRow> {
  stats: { total: number; inPayroll: number; notInPayroll: number; active: number; onLeave: number; inactive: number }
}

export interface PayrollEmployeeDetail extends EmployeeBrief {
  joiningDate: string
  exitDate: string | null
  currentSalary: (SalarySummary & { breakdown: SalaryBreakdown | null }) | null
  salaryHistory: SalarySummary[]
  recentPayroll: Array<{
    payrollItemId: string
    payrollRunId: string
    payrollMonth: number
    payrollYear: number
    runStatus: string
    itemStatus: string
    grossEarnings: number
    totalDeductions: number
    netSalary: number
  }>
}

export interface AssignSalaryInput {
  salaryStructureId: string
  monthlyGross: number
  monthlyCtc?: number
  effectiveFrom: string
  reason?: string
}

export const fetchPayrollEmployees = (params: {
  search?: string
  status?: string
  departmentId?: string
  inPayroll?: string
  page?: number
  limit?: number
}) => api.get<PayrollEmployeeList>('/payroll/employees', { params }).then((r) => r.data)
export const fetchPayrollEmployee = (id: string) =>
  api.get<PayrollEmployeeDetail>(`/payroll/employees/${id}`).then((r) => r.data)
export const assignSalary = (employeeId: string, input: AssignSalaryInput) =>
  api.post<PayrollEmployeeDetail>(`/payroll/employees/${employeeId}/salary`, input).then((r) => r.data)
export const endSalary = (employeeId: string, input: { effectiveTo: string; reason?: string }) =>
  api.post<PayrollEmployeeDetail>(`/payroll/employees/${employeeId}/salary/end`, input).then((r) => r.data)
export const removeSalary = (employeeId: string, salaryId: string) =>
  api.delete<PayrollEmployeeDetail>(`/payroll/employees/${employeeId}/salary/${salaryId}`).then((r) => r.data)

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
export const fetchRunItem = (id: string, itemId: string) =>
  api.get<RunItemDetail>(`/payroll/runs/${id}/items/${itemId}`).then((r) => r.data)
export const createRun = (input: {
  payrollMonth: number
  payrollYear: number
  payDate?: string
  lopCalculationMethod?: LopMethod
  notes?: string
}) => api.post<RunDetail>('/payroll/runs', input).then((r) => r.data)
export const updateRun = (id: string, input: { payDate?: string | null; lopCalculationMethod?: LopMethod; notes?: string | null }) =>
  api.patch<RunDetail>(`/payroll/runs/${id}`, input).then((r) => r.data)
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
  chart: Array<{ month: number; year: number; label: string; netSalary: number; deductions: number; employerContribution: number }>
  recentRuns: RunSummary[]
  reminders: Array<{ type: string; label: string; description: string; count?: number }>
}

export const fetchOverview = (month: number, year: number) =>
  api.get<PayrollOverview>('/payroll/overview', { params: { month, year } }).then((r) => r.data)

// --- Tax declarations -------------------------------------------------------------

export type DeclarationStatus = 'NOT_SUBMITTED' | 'DRAFT' | 'SUBMITTED' | 'VERIFIED' | 'REJECTED'

export const DECLARATION_FIELDS = [
  { key: 'rentPaid', label: 'Annual rent paid', hint: 'For the HRA exemption' },
  { key: 'investments', label: '80C investments', hint: 'PPF, ELSS, tuition fees… (₹1.5L cap incl. PF)' },
  { key: 'insurancePremium', label: 'Life insurance premium', hint: 'Counted under 80C' },
  { key: 'medicalInsurance', label: 'Health insurance (80D)', hint: 'Capped at ₹25,000' },
  { key: 'homeLoanInterest', label: 'Home loan interest (24b)', hint: 'Capped at ₹2,00,000' },
  { key: 'otherDeductions', label: 'Other deductions', hint: '80E, 80G, 80CCD(1B)…' },
  { key: 'otherExemptions', label: 'Other exemptions', hint: 'LTA and other exempt allowances' },
] as const

export type DeclarationAmountKey = (typeof DECLARATION_FIELDS)[number]['key']

export interface TaxDeclaration extends Record<DeclarationAmountKey, number> {
  id: string
  employeeId: string
  financialYear: string
  taxRegime: 'OLD' | 'NEW'
  status: Exclude<DeclarationStatus, 'NOT_SUBMITTED'>
  totalDeclared: number
  notes: string | null
  submittedAt: string | null
  verifiedAt: string | null
  review: { action: 'VERIFIED' | 'REJECTED'; by: string | null; at: string; reason: string | null } | null
  updatedAt: string
}

export type TaxDeclarationInput = Partial<Record<DeclarationAmountKey, number>> & {
  financialYear: string
  taxRegime: 'OLD' | 'NEW'
  notes?: string
}

export interface TaxDeclarationList extends Paginated<{
  employee: EmployeeBrief
  status: DeclarationStatus
  declaration: TaxDeclaration | null
}> {
  financialYear: string
  stats: {
    totalEmployees: number
    notSubmitted: number
    draft: number
    submitted: number
    verified: number
    rejected: number
  }
}

export const fetchTaxDeclarations = (params: {
  financialYear: string
  status?: string
  regime?: string
  search?: string
  page?: number
  limit?: number
}) => api.get<TaxDeclarationList>('/payroll/tax-declarations', { params }).then((r) => r.data)
export const saveDeclarationForEmployee = (employeeId: string, input: TaxDeclarationInput) =>
  api.put(`/payroll/tax-declarations/employees/${employeeId}`, input).then((r) => r.data)
export const fetchDeclaration = (id: string) =>
  api.get<TaxDeclaration & { employee: EmployeeBrief }>(`/payroll/tax-declarations/${id}`).then((r) => r.data)
export const verifyDeclaration = (id: string) => api.post(`/payroll/tax-declarations/${id}/verify`)
export const rejectDeclaration = (id: string, reason: string) =>
  api.post(`/payroll/tax-declarations/${id}/reject`, { reason })

export interface MyTaxDeclaration {
  financialYear: string
  editable: boolean
  declaration: TaxDeclaration | null
}

export const fetchMyDeclaration = (financialYear: string) =>
  api.get<MyTaxDeclaration>('/payroll/my/tax-declaration', { params: { financialYear } }).then((r) => r.data)
export const saveMyDeclaration = (input: TaxDeclarationInput) =>
  api.put<MyTaxDeclaration>('/payroll/my/tax-declaration', input).then((r) => r.data)
export const submitMyDeclaration = (financialYear: string) =>
  api.post<MyTaxDeclaration>('/payroll/my/tax-declaration/submit', { financialYear }).then((r) => r.data)

export const downloadCsv = (filename: string, header: string[], rows: Array<Array<string | number | null>>) => {
  const escape = (value: string | number | null) => {
    const text = value === null ? '' : String(value)
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
  }
  const csv = [header, ...rows].map((row) => row.map(escape).join(',')).join('\n')
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}
