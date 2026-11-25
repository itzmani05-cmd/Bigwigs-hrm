import type { EmployeeBrief, Paginated } from './common'
import type { SalaryBreakdown } from './structures'
import { api } from '@/shared/api/client'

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
