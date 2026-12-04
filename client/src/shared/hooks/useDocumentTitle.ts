import { useQuery } from '@tanstack/react-query'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useAuth } from '@/shared/context/AuthContext'
import { fetchUnreadCount, NOTIFICATIONS_UNREAD_KEY } from '@/features/notifications/api/notifications'

const APP = 'Bigwigs WorkOS'

// Longest matching prefix wins, so list specific paths freely.
const TITLES: Array<[string, string]> = [
  ['/login', 'Sign in'],
  ['/signup', 'Sign up'],
  ['/terms', 'Terms & Conditions'],
  ['/privacy', 'Privacy Policy'],
  ['/forgot-password', 'Forgot password'],
  ['/reset-password', 'Reset password'],
  ['/dashboard', 'Dashboard'],
  ['/attendance/shifts', 'Shift planner'],
  ['/attendance/team', 'Team attendance'],
  ['/attendance', 'Attendance'],
  ['/employees/new', 'New employee'],
  ['/employees', 'People'],
  ['/leave/approvals', 'Leave approvals'],
  ['/leave', 'Leave'],
  ['/my-team', 'My team'],
  ['/notifications', 'Notifications'],
  ['/signup-requests', 'Sign-up requests'],
  ['/company-setup', 'Company setup'],
  ['/invoice-billing/clients', 'Clients'],
  ['/invoice-billing/invoices', 'Invoices'],
  ['/invoice-billing/payments', 'Payments'],
  ['/invoice-billing/reports', 'Billing reports'],
  ['/invoice-billing', 'Billing'],
  ['/calendar', 'Holidays & events'],
  ['/onboarding', 'Onboarding'],
  ['/exit-tasks', 'Exit tasks'],
  ['/exit', 'Exit'],
  ['/offboarding', 'Onboarding & offboarding'],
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
  ['/payroll/reports', 'Payroll reports'],
  ['/payroll', 'Payroll'],
  ['/spreadsheet', 'Spreadsheet'],
  ['/settings', 'Settings'],
  ['/audit-flags', 'Audit flags'],
]

export function titleForPath(pathname: string, unread = 0): string {
  let best: [string, string] | null = null
  for (const entry of TITLES) {
    const [prefix] = entry
    if ((pathname === prefix || pathname.startsWith(prefix + '/')) && (!best || prefix.length > best[0].length)) {
      best = entry
    }
  }
  const title = best ? `${best[1]} | ${APP}` : APP
  return unread > 0 ? `(${unread > 99 ? '99+' : unread}) ${title}` : title
}

export function useDocumentTitle() {
  const { pathname } = useLocation()
  const { profile } = useAuth()
  // Read-only: the bell keeps this count fresh; here we only follow the cached value.
  const { data: unread = 0 } = useQuery({
    queryKey: NOTIFICATIONS_UNREAD_KEY,
    queryFn: fetchUnreadCount,
    enabled: false,
  })
  const shown = profile ? unread : 0

  useEffect(() => {
    document.title = titleForPath(pathname, shown)
  }, [pathname, shown])
}
