import type { ReactNode } from 'react'
import { useAuth } from '../../context/AuthContext'
import { BILLING_PAGE_PERMISSIONS, canManageAssets, canUseMyAssets } from '../../lib/access'
import RequireAccess from './RequireAccess'

/** Route guards matching the sidebar's visibility rules (lib/access.ts). */
export const BillingRoute = ({
  page,
  children,
}: {
  page: keyof typeof BILLING_PAGE_PERMISSIONS
  children: ReactNode
}) => {
  const { hasPermission } = useAuth()
  return <RequireAccess allowed={hasPermission(BILLING_PAGE_PERMISSIONS[page])}>{children}</RequireAccess>
}

export const AssetsRoute = ({ children }: { children: ReactNode }) => {
  const { hasPermission } = useAuth()
  return <RequireAccess allowed={canManageAssets(hasPermission)}>{children}</RequireAccess>
}

export const PoliciesRoute = ({ children }: { children: ReactNode }) => {
  const { hasPermission } = useAuth()
  return <RequireAccess allowed={hasPermission('policies:read')}>{children}</RequireAccess>
}

export const ChatRoute = ({ children }: { children: ReactNode }) => {
  const { hasPermission } = useAuth()
  return <RequireAccess allowed={hasPermission('chat:read')}>{children}</RequireAccess>
}

export const ExitRoute = ({ children }: { children: ReactNode }) => {
  const { hasPermission, profile } = useAuth()
  return <RequireAccess allowed={Boolean(profile?.employeeId) && hasPermission('exit:submit')}>{children}</RequireAccess>
}

export const ExitTasksRoute = ({ children }: { children: ReactNode }) => {
  const { hasPermission } = useAuth()
  return <RequireAccess allowed={hasPermission('exit:submit')}>{children}</RequireAccess>
}

export const ChecklistTemplatesRoute = ({ children }: { children: ReactNode }) => {
  const { hasPermission } = useAuth()
  return <RequireAccess allowed={hasPermission('checklists:manage')}>{children}</RequireAccess>
}

export const OffboardingRoute = ({ children }: { children: ReactNode }) => {
  const { hasPermission } = useAuth()
  return <RequireAccess allowed={hasPermission('exit:manage')}>{children}</RequireAccess>
}

export const MyAssetsRoute = ({ children }: { children: ReactNode }) => {
  const { hasPermission, profile } = useAuth()
  return <RequireAccess allowed={canUseMyAssets(hasPermission, profile)}>{children}</RequireAccess>
}
