export { formatDate } from './format'
// Shared types/helpers for the self-service "My Payroll" experience. Backed
// by the real `/payroll/reports/payslips` endpoint (self-service scoped —
// PayrollReportAccessService restricts non-elevated callers to their own,
// published payslips), unlike the rest of the Payroll module which still
// renders mock data (see lib/payrollMockData.ts) until that backend lands.

export interface PayslipLine {
  code: string
  name: string
  amount: number
  description: string | null
}

export interface PayslipRow {
  employeeId: string
  employeeCode: string
  employeeName: string
  department: string | null
  designation: string | null
  payPeriod: {
    payrollRunId: string
    payrollMonth: number
    payrollYear: number
    periodStart: string
    periodEnd: string
    payDate: string | null
  }
  payslip: {
    payslipNumber: string
    status: string
    generatedAt: string
    publishedAt: string | null
    filePath: string | null
  } | null
  earnings: PayslipLine[]
  reimbursements: PayslipLine[]
  deductions: PayslipLine[]
  employerContributions: PayslipLine[]
  lop: { days: number; amount: number }
  grossEarnings: number
  totalEarnings: number
  totalDeductions: number
  totalEmployerContributions: number
  netSalary: number
  monthlyCtc: number
}

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

export const monthLabel = (payrollMonth: number, payrollYear: number) =>
  `${MONTH_NAMES[payrollMonth - 1]} ${payrollYear}`

/** FY start year for a given date, e.g. Sep 2026 -> 2026 (FY Apr 2026 - Mar 2027). */
export const fyStartYearFor = (date: Date) => (date.getMonth() >= 3 ? date.getFullYear() : date.getFullYear() - 1)

export const fyLabel = (startYear: number) => `Apr ${startYear} - Mar ${startYear + 1}`

/** Most recent financial years first, current one included. */
export const recentFyStartYears = (count = 4) => {
  const current = fyStartYearFor(new Date())
  return Array.from({ length: count }, (_, i) => current - i)
}

export const sortByPeriodDesc = (rows: PayslipRow[]) =>
  [...rows].sort((a, b) => {
    if (a.payPeriod.payrollYear !== b.payPeriod.payrollYear) return b.payPeriod.payrollYear - a.payPeriod.payrollYear
    return b.payPeriod.payrollMonth - a.payPeriod.payrollMonth
  })
