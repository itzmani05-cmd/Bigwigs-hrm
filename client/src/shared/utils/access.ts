import type { CurrentUserProfile } from '@/shared/types/api'

// Modules that have no permissions in the RBAC seed yet decide access here, so
// the sidebar and the page guards always agree.

/** Company asset register (Super Admin, Admin and HR in the seed). */
export const canManageAssets = (hasPermission: (key: string) => boolean) => hasPermission('assets:read')

/** My Assets — anyone with an employee profile and the self-service permission. */
export const canUseMyAssets = (
  hasPermission: (key: string) => boolean,
  profile: CurrentUserProfile | null | undefined,
) => Boolean(profile?.employeeId) && hasPermission('my-assets:read')

/**
 * Invoice & Billing pages and the permission each needs (granted per role on
 * the Roles page; Super Admin and Admin get all of them from the seed).
 */
export const BILLING_PAGE_PERMISSIONS = {
  overview: 'billing-reports:read',
  clients: 'clients:read',
  invoices: 'invoices:read',
  payments: 'payments:read',
  reports: 'billing-reports:read',
} as const

/** Invoice & Billing shows in the sidebar when any of its pages can be opened. */
export const canUseBilling = (hasPermission: (key: string) => boolean) =>
  Object.values(BILLING_PAGE_PERMISSIONS).some((permission) => hasPermission(permission))

/** Invoice & Billing tabs, in display order, that the user may open. */
export const billingTabs = (hasPermission: (key: string) => boolean) =>
  [
    { to: '/invoice-billing', label: 'Overview', end: true, page: 'overview' },
    { to: '/invoice-billing/clients', label: 'Clients', end: false, page: 'clients' },
    { to: '/invoice-billing/invoices', label: 'Invoices', end: false, page: 'invoices' },
    { to: '/invoice-billing/payments', label: 'Payments', end: false, page: 'payments' },
    { to: '/invoice-billing/reports', label: 'Reports', end: false, page: 'reports' },
  ].filter((tab) => hasPermission(BILLING_PAGE_PERMISSIONS[tab.page as keyof typeof BILLING_PAGE_PERMISSIONS]))

/** Payroll admin tabs (shown only to users who can see every employee's payroll). */
export const PAYROLL_TABS = [
  { to: '/payroll', label: 'Overview', end: true },
  { to: '/payroll/runs', label: 'Payroll Runs', end: false },
  { to: '/payroll/employees', label: 'Employees', end: false },
  { to: '/payroll/salary-structures', label: 'Salary Structures', end: false },
  { to: '/payroll/components', label: 'Components', end: false },
  { to: '/payroll/statutory-rules', label: 'Statutory Rules', end: false },
  { to: '/payroll/reports', label: 'Reports', end: false },
]

/** Company Setup (departments, designations, shifts, leave policy, roles) — Super Admin only. */
export const canUseCompanySetup = (profile: CurrentUserProfile | null | undefined) =>
  Boolean(profile?.roles?.includes('Super Admin'))

/** My Profile / Settings page — not for the Super Admin or Admin accounts. */
export const canUseProfileSettings = (profile: CurrentUserProfile | null | undefined) =>
  !profile?.roles?.some((role) => role === 'Super Admin' || role === 'Admin')
