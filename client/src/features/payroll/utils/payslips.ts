import { api } from '@/shared/api/client'

export { formatDate } from '@/shared/utils/format'
// Shared types/helpers for the self-service "My Payroll" experience. Backed
// by the real `/payroll/reports/payslips` endpoint (self-service scoped —
// PayrollReportAccessService restricts non-elevated callers to their own,
// published payslips). Payroll processing itself lives in lib/payrollApi.ts.

interface PayslipLine {
  code: string
  name: string
  amount: number
  description: string | null
}

export interface PayslipRow {
  /** What the PDF payslip is fetched by. */
  payrollItemId: string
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

/**
 * Opens (or saves) the PDF salary slip. The tab is opened before the request
 * so popup blockers allow it; the file itself comes with the session cookie.
 */
export const openPayslipPdf = async (payrollItemId: string, options: { download?: boolean } = {}) => {
  const download = options.download ?? false
  const tab = download ? null : window.open('', '_blank')
  try {
    const res = await api.get<Blob>(`/payroll/reports/payslips/${payrollItemId}/pdf`, {
      params: download ? { download: 'true' } : undefined,
      responseType: 'blob',
    })
    const url = URL.createObjectURL(res.data)
    if (download) {
      const link = document.createElement('a')
      link.href = url
      link.download = fileNameFrom(res.headers['content-disposition']) ?? 'payslip.pdf'
      link.click()
    } else if (tab) {
      tab.opener = null
      tab.location.href = url
    } else {
      window.location.assign(url)
    }
    setTimeout(() => URL.revokeObjectURL(url), 60_000)
  } catch (error) {
    tab?.close()
    throw error
  }
}

const fileNameFrom = (header: unknown) =>
  typeof header === 'string' ? /filename="([^"]+)"/.exec(header)?.[1] : undefined

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

export const monthLabel = (payrollMonth: number, payrollYear: number) =>
  `${MONTH_NAMES[payrollMonth - 1]} ${payrollYear}`

/** FY start year for a given date, e.g. Sep 2026 -> 2026 (FY Apr 2026 - Mar 2027). */
const fyStartYearFor = (date: Date) => (date.getMonth() >= 3 ? date.getFullYear() : date.getFullYear() - 1)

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
