import type { CurrentUserProfile } from '../types/api'

// Modules that have no permissions in the RBAC seed yet decide access here, so
// the sidebar and the page guards always agree.

/** Company asset register (Super Admin, Admin and HR in the seed). */
export const canManageAssets = (hasPermission: (key: string) => boolean) => hasPermission('assets:read')

/** My Assets — anyone with an employee profile and the self-service permission. */
export const canUseMyAssets = (hasPermission: (key: string) => boolean, profile: CurrentUserProfile | null | undefined) =>
  Boolean(profile?.employeeId) && hasPermission('my-assets:read')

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

/** Company Setup (departments, designations, shifts, leave policy, roles) — Super Admin only. */
export const canUseCompanySetup = (profile: CurrentUserProfile | null | undefined) =>
  Boolean(profile?.roles?.includes('Super Admin'))
