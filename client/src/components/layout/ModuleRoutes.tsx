import type { ReactNode } from 'react'
import { useAuth } from '../../context/AuthContext'
import { canManageAssets, canUseBilling } from '../../lib/access'
import RequireAccess from './RequireAccess'

/** Route guards matching the sidebar's visibility rules (lib/access.ts). */
export const BillingRoute = ({ children }: { children: ReactNode }) => {
  const { profile } = useAuth()
  return <RequireAccess allowed={canUseBilling(profile)}>{children}</RequireAccess>
}

export const AssetsRoute = ({ children }: { children: ReactNode }) => {
  const { hasPermission } = useAuth()
  return <RequireAccess allowed={canManageAssets(hasPermission)}>{children}</RequireAccess>
}
