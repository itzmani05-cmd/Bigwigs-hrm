import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const APP = 'Bigwigs WorkOS'

// Longest matching prefix wins, so list specific paths freely.
const TITLES: Array<[string, string]> = [
  ['/login', 'Sign in'],
  ['/terms', 'Terms of Service'],
  ['/privacy', 'Privacy Policy'],
  ['/forgot-password', 'Forgot password'],
  ['/reset-password', 'Reset password'],
  ['/dashboard', 'Dashboard'],
  ['/attendance/team', 'Team attendance'],
  ['/attendance', 'Attendance'],
  ['/employees/new', 'New employee'],
  ['/employees', 'People'],
  ['/leave/approvals', 'Leave approvals'],
  ['/leave', 'Leave'],
  ['/my-team', 'My team'],
  ['/activity', 'Activity'],
  ['/company-setup', 'Company setup'],
  ['/invoice-billing/clients', 'Clients'],
  ['/invoice-billing/invoices', 'Invoices'],
  ['/invoice-billing/payments', 'Payments'],
  ['/invoice-billing/reports', 'Billing reports'],
  ['/invoice-billing', 'Billing'],
  ['/calendar', 'Holidays & events'],
  ['/onboarding', 'Onboarding'],
  ['/checklist-templates', 'Checklist templates'],
  ['/exit-tasks', 'Exit tasks'],
  ['/exit', 'Exit'],
  ['/offboarding', 'Offboarding'],
  ['/policies', 'Policies'],
  ['/chat', 'Chat'],
  ['/assets', 'Assets'],
  ['/my-assets', 'My assets'],
  ['/projects/new', 'New project'],
  ['/projects', 'Projects'],
  ['/payroll/runs', 'Payroll runs'],
  ['/payroll/employees', 'Payroll employees'],
  ['/payroll/salary-structures', 'Salary structures'],
  ['/payroll/components', 'Pay components'],
  ['/payroll/statutory-rules', 'Statutory rules'],
  ['/payroll/tax-declarations', 'Tax declarations'],
  ['/payroll/reports', 'Payroll reports'],
  ['/payroll', 'Payroll'],
  ['/spreadsheet', 'Spreadsheet'],
  ['/settings', 'Settings'],
  ['/audit-flags', 'Audit flags'],
]

export function titleForPath(pathname: string): string {
  let best: [string, string] | null = null
  for (const entry of TITLES) {
    const [prefix] = entry
    if ((pathname === prefix || pathname.startsWith(prefix + '/')) && (!best || prefix.length > best[0].length)) {
      best = entry
    }
  }
  return best ? `${best[1]} | ${APP}` : APP
}

export function useDocumentTitle() {
  const { pathname } = useLocation()
  useEffect(() => {
    document.title = titleForPath(pathname)
  }, [pathname])
}
