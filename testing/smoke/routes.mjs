/** The pages each role is smoke-tested and screenshotted on. */
export const ROLES = ['superadmin', 'admin', 'hr', 'pm', 'teamlead', 'employee']

const page = (name, path) => ({ name, path })

const self = [
  page('dashboard', '/dashboard'),
  page('attendance-mine', '/attendance'),
  page('leave', '/leave'),
  page('my-team', '/my-team'),
  page('notifications', '/notifications'),
  page('projects', '/projects'),
  page('calendar', '/calendar'),
  page('chat', '/chat'),
  page('my-assets', '/my-assets'),
  page('policies', '/policies'),
  page('settings-personal', '/settings?tab=personal-info'),
  page('onboarding', '/onboarding'),
]

const projectTabs = (ids) =>
  ['overview', 'tasks', 'chat', 'members'].map((tab) => page(`project-${tab}`, `/projects/${ids.project}?tab=${tab}`))

const management = (ids) => [
  page('attendance-team', '/attendance/team'),
  page('attendance-shifts', '/attendance/shifts'),
  page('leave-approvals', '/leave/approvals'),
  page('employees', '/employees'),
  page('employee-detail', `/employees/${ids.employee}`),
  page('employee-new', '/employees/new'),
  page('offboarding', '/offboarding'),
  page('exit-tasks', '/exit-tasks'),
  page('assets', '/assets'),
  page('audit-flags', '/audit-flags'),
  page('signup-requests', '/signup-requests'),
]

const finance = (ids) => [
  page('payroll', '/payroll'),
  page('payroll-runs', '/payroll/runs'),
  page('payroll-run-detail', `/payroll/runs/${ids.run}`),
  page('payroll-employees', '/payroll/employees'),
  page('payroll-structures', '/payroll/salary-structures'),
  page('payroll-components', '/payroll/components'),
  page('payroll-statutory', '/payroll/statutory-rules'),
  page('payroll-reports', '/payroll/reports'),
  page('billing-overview', '/invoice-billing'),
  page('billing-clients', '/invoice-billing/clients'),
  page('billing-client-detail', `/invoice-billing/clients/${ids.client}`),
  page('billing-invoices', '/invoice-billing/invoices'),
  page('billing-invoice-detail', `/invoice-billing/invoices/${ids.invoice}`),
  page('billing-payments', '/invoice-billing/payments'),
  page('billing-reports', '/invoice-billing/reports'),
]

export const routesFor = (role, ids) => {
  if (role === 'anonymous') {
    return [
      page('login', '/login'),
      page('signup', '/signup'),
      page('forgot-password', '/forgot-password'),
      page('reset-password', '/reset-password?token=invalid'),
      page('terms', '/terms'),
    ]
  }
  if (role === 'superadmin') {
    return [
      ...self,
      ...management(ids),
      ...finance(ids),
      ...projectTabs(ids),
      page('project-new', '/projects/new'),
      page('project-sheet', `/projects/${ids.project}?tab=sheet`),
      page('company-setup', '/company-setup'),
      page('company-setup-roles', '/company-setup?section=roles'),
      page('spreadsheet', '/spreadsheet'),
      page('not-found', '/definitely-not-a-page'),
    ]
  }
  if (role === 'admin' || role === 'hr') {
    return [...self, ...management(ids), ...(role === 'hr' ? finance(ids).slice(0, 8) : [])]
  }
  if (role === 'pm') return [...self, ...projectTabs(ids), page('leave-approvals', '/leave/approvals'), page('attendance-team', '/attendance/team')]
  if (role === 'teamlead') return [...self, page('leave-approvals', '/leave/approvals'), page('attendance-team', '/attendance/team')]
  return [
    ...self,
    page('settings-bank', '/settings?tab=bank-details'),
    page('settings-documents', '/settings?tab=documents'),
    page('settings-team', '/settings?tab=team'),
    page('settings-activity', '/settings?tab=activity'),
    page('settings-resignation', '/settings?tab=resignation'),
  ]
}
