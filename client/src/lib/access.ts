import type { CurrentUserProfile } from '../types/api'

// Modules that have no permissions in the RBAC seed yet decide access here, so
// the sidebar and the page guards always agree.

/** Company asset register — whoever manages employee records (Super Admin, Admin, HR). */
export const canManageAssets = (hasPermission: (key: string) => boolean) => hasPermission('employees:update')

/** Invoice & Billing — company finance, limited to Super Admin and Admin until finance permissions exist. */
export const canUseBilling = (profile: CurrentUserProfile | null | undefined) =>
  Boolean(profile?.roles?.some((role) => role === 'Super Admin' || role === 'Admin'))

/** Company Setup (departments, designations, shifts, leave policy, roles) — Super Admin only. */
export const canUseCompanySetup = (profile: CurrentUserProfile | null | undefined) =>
  Boolean(profile?.roles?.includes('Super Admin'))
