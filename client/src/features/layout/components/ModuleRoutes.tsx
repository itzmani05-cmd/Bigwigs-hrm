import type { ReactNode } from 'react'
import { useAuth } from '@/shared/context/AuthContext'
import { NavLink, Outlet } from 'react-router-dom'
import {
  BarChart3,
  Banknote,
  CreditCard,
  FileText,
  LayoutDashboard,
  Layers,
  Landmark,
  ListPlus,
  Users,
  type LucideIcon,
} from 'lucide-react'
import {
  BILLING_PAGE_PERMISSIONS,
  billingTabs,
  canManageAssets,
  canUseMyAssets,
  canUseProfileSettings,
  PAYROLL_TABS,
} from '@/shared/utils/access'
import RequireAccess from './RequireAccess'

const BILLING_TAB_ICONS: Record<string, LucideIcon> = {
  overview: LayoutDashboard,
  clients: Users,
  invoices: FileText,
  payments: CreditCard,
  reports: BarChart3,
}

/** Route guards matching the sidebar's visibility rules (lib/access.ts). */
export const BillingRoute = ({
  page,
  children,
}: {
  page: keyof typeof BILLING_PAGE_PERMISSIONS
  children: ReactNode
}) => {
  const { hasPermission } = useAuth()
  const tabs = billingTabs(hasPermission)
  return (
    <RequireAccess allowed={hasPermission(BILLING_PAGE_PERMISSIONS[page])}>
      {tabs.length > 1 && (
        <nav
          aria-label="Invoice & Billing"
          className="ui-tabbar slim-scrollbar -mx-4 mb-6 flex gap-1 overflow-x-auto border-b border-border-base px-4 md:mx-0 md:px-0"
        >
          {tabs.map((tab) => {
            const Icon = BILLING_TAB_ICONS[tab.page]
            return (
              <NavLink
                key={tab.to}
                to={tab.to}
                end={tab.end}
                className={({ isActive }) =>
                  `ui-tabbar-tab -mb-px flex shrink-0 items-center gap-2 whitespace-nowrap border-b-2 px-3.5 py-2.5 text-sm transition-colors duration-150 ${
                    isActive
                      ? 'border-primary font-semibold text-primary'
                      : 'border-transparent font-medium text-on-surface-variant hover:border-border-base hover:text-on-surface'
                  }`
                }
              >
                {Icon && <Icon size={16} strokeWidth={1.75} aria-hidden="true" />}
                {tab.label}
              </NavLink>
            )
          })}
        </nav>
      )}
      {children}
    </RequireAccess>
  )
}

const PAYROLL_TAB_ICONS: Record<string, LucideIcon> = {
  '/payroll': LayoutDashboard,
  '/payroll/runs': Banknote,
  '/payroll/employees': Users,
  '/payroll/salary-structures': Layers,
  '/payroll/components': ListPlus,
  '/payroll/statutory-rules': Landmark,
  '/payroll/reports': BarChart3,
}

/** Layout for /payroll/*: admins get a tab bar like Invoice & Billing; employees see just their page. */
export const PayrollLayout = () => {
  const { hasPermission } = useAuth()
  return (
    <>
      {hasPermission('payroll-reports:read-all') && (
        <nav
          aria-label="Payroll"
          className="ui-tabbar slim-scrollbar -mx-4 mb-6 flex gap-1 overflow-x-auto border-b border-border-base px-4 md:mx-0 md:px-0"
        >
          {PAYROLL_TABS.map((tab) => {
            const Icon = PAYROLL_TAB_ICONS[tab.to]
            return (
              <NavLink
                key={tab.to}
                to={tab.to}
                end={tab.end}
                className={({ isActive }) =>
                  `ui-tabbar-tab -mb-px flex shrink-0 items-center gap-2 whitespace-nowrap border-b-2 px-3.5 py-2.5 text-sm transition-colors duration-150 ${
                    isActive
                      ? 'border-primary font-semibold text-primary'
                      : 'border-transparent font-medium text-on-surface-variant hover:border-border-base hover:text-on-surface'
                  }`
                }
              >
                {Icon && <Icon size={16} strokeWidth={1.75} aria-hidden="true" />}
                {tab.label}
              </NavLink>
            )
          })}
        </nav>
      )}
      <Outlet />
    </>
  )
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

export const SettingsRoute = ({ children }: { children: ReactNode }) => {
  const { profile } = useAuth()
  return <RequireAccess allowed={canUseProfileSettings(profile)}>{children}</RequireAccess>
}

export const ExitRoute = ({ children }: { children: ReactNode }) => {
  const { hasPermission, profile } = useAuth()
  return (
    <RequireAccess allowed={Boolean(profile?.employeeId) && hasPermission('exit:submit')}>{children}</RequireAccess>
  )
}

export const ExitTasksRoute = ({ children }: { children: ReactNode }) => {
  const { hasPermission } = useAuth()
  return <RequireAccess allowed={hasPermission('exit:submit')}>{children}</RequireAccess>
}

export const OffboardingRoute = ({ children }: { children: ReactNode }) => {
  const { hasPermission } = useAuth()
  return <RequireAccess allowed={hasPermission('exit:manage')}>{children}</RequireAccess>
}

export const MyAssetsRoute = ({ children }: { children: ReactNode }) => {
  const { hasPermission, profile } = useAuth()
  return <RequireAccess allowed={canUseMyAssets(hasPermission, profile)}>{children}</RequireAccess>
}
