import { describe, expect, it } from 'vitest'
import type { CurrentUserProfile } from '@/shared/types/api'
import { BILLING_PAGE_PERMISSIONS, canManageAssets, canUseBilling, canUseCompanySetup, canUseMyAssets } from './access'

const has =
  (...keys: string[]) =>
  (key: string) =>
    keys.includes(key)
const profile = (over: Partial<CurrentUserProfile> = {}) =>
  ({ employeeId: 'emp-1', roles: ['Employee'], permissions: [], ...over }) as CurrentUserProfile

describe('access rules', () => {
  it('lets only people who can read assets manage them', () => {
    expect(canManageAssets(has('assets:read'))).toBe(true)
    expect(canManageAssets(has('my-assets:read'))).toBe(false)
  })

  it('requires an employee profile for My Assets', () => {
    expect(canUseMyAssets(has('my-assets:read'), profile())).toBe(true)
    expect(canUseMyAssets(has('my-assets:read'), profile({ employeeId: null }))).toBe(false)
    expect(canUseMyAssets(has('my-assets:read'), null)).toBe(false)
    expect(canUseMyAssets(has(), profile())).toBe(false)
  })

  it('shows Billing when any one billing page is allowed', () => {
    expect(canUseBilling(has())).toBe(false)
    for (const permission of Object.values(BILLING_PAGE_PERMISSIONS)) {
      expect(canUseBilling(has(permission))).toBe(true)
    }
  })

  it('limits Company Setup to Super Admin', () => {
    expect(canUseCompanySetup(profile({ roles: ['Super Admin'] }))).toBe(true)
    expect(canUseCompanySetup(profile({ roles: ['Admin', 'HR'] }))).toBe(false)
    expect(canUseCompanySetup(undefined)).toBe(false)
  })
})
