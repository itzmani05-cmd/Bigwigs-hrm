import {
  Box,
  CalendarCheck2,
  ClipboardCheck,
  ClipboardList,
  Flag,
  Building2,
  Fingerprint,
  FolderKanban,
  LayoutDashboard,
  MessagesSquare,
  PanelLeftClose,
  PanelLeftOpen,
  ScrollText,
  PackageCheck,
  Receipt,
  UserRoundX,
  ListChecks,
  UsersRound,
  Users,
  Wallet,
  X,
  type LucideIcon,
} from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { useState, type ReactNode } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import logo from '../../assets/logo.webp'
import { useAuth } from '../../context/AuthContext'
import UnreadBadge from '../chat/UnreadBadge'
import { useChatUnread } from '../chat/useChatUnread'
import { billingTabs, canManageAssets, canUseBilling, canUseCompanySetup, canUseMyAssets } from '../../lib/access'
import { fetchMyOnboarding, MY_ONBOARDING_KEY } from '../../lib/checklistApi'
import { EXIT_TASKS_KEY, fetchExitTasks } from '../../lib/exitApi'
import { useRoleView } from '../../lib/roleView'

/**
 * The sidebar is grouped by who a page is for, so a long list reads as a few
 * short ones: your own things, shared work, managing people, company-wide
 * tools. A section with nothing visible to the user is left out entirely.
 */
type SectionId = 'main' | 'mine' | 'work' | 'people' | 'company'

/** Order of pages inside a section: what people open most comes first. */
const NAV_ORDER = [
  '/dashboard',
  '/attendance',
  '/leave',
  '/payroll',
  '/my-assets',
  '/onboarding',
  '/exit',
  '/exit-tasks',
  '/my-team',
  '/projects',
  '/chat',
  '/attendance/team',
  '/employees',
  '/leave/approvals',
  '/offboarding',
  '/policies',
  '/calendar',
  '/assets',
]

const SECTIONS: { id: SectionId; label?: string }[] = [
  { id: 'main' },
  { id: 'mine', label: 'My work' },
  { id: 'work', label: 'Work' },
  { id: 'people', label: 'People' },
  { id: 'company', label: 'Company' },
]

interface NavItem {
  to: string
  label: string
  icon: LucideIcon
  section: SectionId
  show?: boolean
  badge?: number
}

const COLLAPSED_KEY = 'bigwigs-sidebar-collapsed'

const readCollapsed = () => {
  try {
    return localStorage.getItem(COLLAPSED_KEY) === '1'
  } catch {
    return false
  }
}

const topLevelClass = (active: boolean, collapsed = false) =>
  `group/nav relative flex h-10 items-center gap-3 rounded-control px-3 text-sm transition-all duration-150 ease-in-out ${
    collapsed ? 'md:justify-center md:px-0' : ''
  } ${
    active
      ? "bg-sidebar-active font-semibold text-sidebar-text-strong before:absolute before:-left-3 before:top-2 before:bottom-2 before:w-[3px] before:rounded-r-full before:bg-primary before:content-[''] [&>svg:first-child]:text-primary"
      : 'font-medium text-sidebar-text hover:bg-sidebar-hover hover:text-sidebar-text-strong hover:[&>svg:first-child]:text-primary'
  }`

const SectionLabel = ({ children, collapsed }: { children: ReactNode; collapsed: boolean }) => (
  <>
    <p
      className={`px-3 pb-1.5 pt-4 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-sidebar-muted/80 ${collapsed ? 'md:hidden' : ''}`}
    >
      {children}
    </p>
    {/* In the icon rail a thin rule stands in for the section name. */}
    {collapsed && <hr className="mx-2 my-2 hidden border-sidebar-border md:block" />}
  </>
)

const Sidebar = ({ mobileOpen = false, onClose }: { mobileOpen?: boolean; onClose?: () => void }) => {
  const { hasPermission, profile } = useAuth()
  const chatUnread = useChatUnread()
  const [collapsed, setCollapsed] = useState(readCollapsed)
  const setCollapsedSaved = (value: boolean) => {
    setCollapsed(value)
    try {
      localStorage.setItem(COLLAPSED_KEY, value ? '1' : '0')
    } catch {
      // the choice just will not survive a reload
    }
  }
  const location = useLocation()
  const payrollActive = location.pathname.startsWith('/payroll')

  const invoiceBillingActive = location.pathname.startsWith('/invoice-billing')

  const isSuperAdmin = hasPermission('roles:create')
  const roleView = useRoleView()

  // The Onboarding entry only shows for a new joiner whose checklist is still open.
  const { data: onboarding } = useQuery({
    queryKey: MY_ONBOARDING_KEY,
    queryFn: fetchMyOnboarding,
    enabled: Boolean(profile?.employeeId) && !isSuperAdmin,
    staleTime: 5 * 60_000,
  })

  // Exit tasks only appear for people who currently owe a step on someone's exit.
  const { data: exitTasks } = useQuery({
    queryKey: EXIT_TASKS_KEY,
    queryFn: fetchExitTasks,
    enabled: hasPermission('exit:submit'),
    staleTime: 5 * 60_000,
  })

  const navItems: NavItem[] = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, section: 'main' },
    {
      to: '/attendance',
      section: 'mine',
      label: 'Attendance',
      icon: Fingerprint,
      show: hasPermission('attendance:read') && !isSuperAdmin,
    },
    {
      to: '/attendance/team',
      section: 'people',
      label: 'Team Attendance',
      icon: ClipboardCheck,
      show: hasPermission('attendance:read-all'),
    },
    {
      to: '/my-team',
      section: 'work',
      label: 'My Team',
      icon: UsersRound,
      show: roleView === 'project-manager' || roleView === 'team-leader',
    },
    {
      to: '/employees',
      section: 'people',
      label: 'People',
      icon: Users,
      show: hasPermission('employees:read') || hasPermission('teams:read'),
    },
    {
      to: '/leave/approvals',
      section: 'people',
      label: 'Leave Approvals',
      icon: ClipboardList,
      show: hasPermission('leave-requests:approve'),
    },
    {
      to: '/projects',
      section: 'work',
      label: 'Projects',
      icon: FolderKanban,
      show: hasPermission('projects:read'),
    },
    { to: '/assets', label: 'Assets', icon: Box, section: 'company', show: canManageAssets(hasPermission) },
    { to: '/my-assets', label: 'My Assets', icon: PackageCheck, section: 'mine', show: canUseMyAssets(hasPermission, profile) },
    {
      to: '/onboarding',
      section: 'mine',
      label: 'Onboarding',
      icon: ListChecks,
      show: onboarding?.status === 'IN_PROGRESS',
    },
    {
      to: '/exit-tasks',
      section: 'mine',
      label: 'Exit tasks',
      icon: ListChecks,
      show: (exitTasks?.total ?? 0) > 0,
    },
    {
      to: '/offboarding',
      section: 'people',
      label: 'Offboarding',
      icon: UserRoundX,
      show: hasPermission('exit:manage'),
    },
    {
      to: '/leave',
      section: 'mine',
      label: 'Leave',
      icon: CalendarCheck2,
      // Leave is personal: only for users linked to an employee record, never the Super Admin account.
      show:
        !isSuperAdmin &&
        Boolean(profile?.employeeId) &&
        (hasPermission('leave-requests:apply') || hasPermission('leave-balances:read')),
    },
    {
      to: '/payroll',
      section: 'mine',
      label: 'Payroll',
      icon: Wallet,
      show: hasPermission('payroll-reports:read') && !hasPermission('payroll-reports:read-all'),
    },
    { to: '/policies', label: 'Policies', icon: ScrollText, section: 'company', show: hasPermission('policies:read') },
    // Company-wide chat; each project's chat lives on its project page.
    { to: '/chat', label: 'Chat', icon: MessagesSquare, section: 'work', show: hasPermission('chat:read'), badge: chatUnread.company },
  ]

  // Administration tools, shown below the modules.
  const adminItems: Omit<NavItem, 'section'>[] = [
    { to: '/company-setup', label: 'Company Setup', icon: Building2, show: canUseCompanySetup(profile) || hasPermission('roles:read') },
    { to: '/audit-flags', label: 'Audit Flags', icon: Flag, show: hasPermission('audit-flags:read') },
  ].filter((item) => item.show)

  const visibleItems = navItems
    .filter((item) => item.show !== false)
    .sort((a, b) => NAV_ORDER.indexOf(a.to) - NAV_ORDER.indexOf(b.to))

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-scrim/50 md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 max-w-[calc(var(--app-vw)*80)] min-h-0 -translate-x-full flex-col border-r border-sidebar-border bg-sidebar transition-[transform,width] duration-200 ease-in-out md:static md:z-auto md:translate-x-0 md:flex ${
          collapsed ? 'md:w-sidebar-collapsed' : 'md:w-sidebar-expanded'
        } ${mobileOpen ? 'translate-x-0' : ''}`}
      >
        <div
          className={`mx-3 mb-1 flex h-20 shrink-0 items-center justify-between gap-2 border-b border-sidebar-border px-0 ${
            collapsed ? 'md:h-auto md:flex-col md:justify-center md:gap-2 md:py-4' : ''
          }`}
        >
          <img
            src={logo}
            alt="Bigwigs WorkOS"
            title="Bigwigs WorkOS"
            width={262}
            height={88}
            decoding="async"
            className={`app-logo ml-1 h-14 w-auto object-contain ${collapsed ? 'md:hidden' : ''}`}
          />
          {/* Icon rail: just the B mark. */}
          {collapsed && (
            <img src="/logo.png" alt="" aria-hidden="true" width={36} height={36} className="hidden h-9 w-9 object-contain md:block" />
          )}
          <button
            type="button"
            onClick={() => setCollapsedSaved(!collapsed)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className={`hidden h-8 w-8 shrink-0 items-center justify-center rounded-control text-sidebar-text transition-colors hover:bg-sidebar-hover hover:text-sidebar-text-strong md:flex ${collapsed ? '' : 'ml-auto'}`}
          >
            {collapsed ? <PanelLeftOpen size={18} strokeWidth={1.75} /> : <PanelLeftClose size={18} strokeWidth={1.75} />}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="flex h-9 w-9 items-center justify-center rounded-control text-sidebar-text hover:bg-sidebar-hover md:hidden"
          >
            <X size={18} />
          </button>
        </div>
        <div className="flex min-h-0 flex-1 flex-col">
          {/* shrink-0 on children: when a group expands, the nav scrolls instead of squashing the items above it. */}
          <nav className={`flex flex-1 flex-col gap-0.5 overflow-hidden px-3 pb-2 pt-1 [&>*]:shrink-0 ${collapsed ? 'md:px-2' : ''}`}>
            {SECTIONS.map(({ id, label }) => {
              const items = visibleItems.filter((item) => item.section === id)
              const showPayroll = id === 'people' && hasPermission('payroll-reports:read-all')
              const showBilling = id === 'company' && canUseBilling(hasPermission)
              if (items.length === 0 && !showPayroll && !showBilling) return null
              return (
                <div key={id} role="group" aria-label={label ?? 'Main'} className="flex flex-col gap-0.5">
                  {label && <SectionLabel collapsed={collapsed}>{label}</SectionLabel>}
                  {items.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/attendance' || item.to === '/leave'}
                      onClick={onClose}
                      aria-label={item.label}
                      title={collapsed ? item.label : undefined}
                      className={({ isActive }) => topLevelClass(isActive, collapsed)}
                    >
                      {({ isActive }) => (
                        <>
                          <item.icon size={18} strokeWidth={isActive ? 2.25 : 1.75} className="shrink-0" />
                          <span className={`truncate ${collapsed ? 'md:hidden' : ''}`}>{item.label}</span>
                          {item.badge ? (
                            <UnreadBadge
                              count={item.badge}
                              className={collapsed ? 'ml-auto md:absolute md:right-0.5 md:top-0.5 md:ml-0 md:scale-75' : 'ml-auto'}
                            />
                          ) : null}
                        </>
                      )}
                    </NavLink>
                  ))}
                  {showPayroll && (
                    <NavLink
                      to="/payroll"
                      onClick={onClose}
                      aria-label="Payroll"
                      title={collapsed ? 'Payroll' : undefined}
                      className={topLevelClass(payrollActive, collapsed)}
                    >
                      <Wallet size={18} strokeWidth={payrollActive ? 2.25 : 1.75} className="shrink-0" />
                      <span className={`truncate ${collapsed ? 'md:hidden' : ''}`}>Payroll</span>
                    </NavLink>
                  )}
                  {showBilling && (
                    <NavLink
                      to={billingTabs(hasPermission)[0]?.to ?? '/invoice-billing'}
                      onClick={onClose}
                      aria-label="Invoice & Billing"
                      title={collapsed ? 'Invoice & Billing' : undefined}
                      className={topLevelClass(invoiceBillingActive, collapsed)}
                    >
                      <Receipt size={18} strokeWidth={invoiceBillingActive ? 2.25 : 1.75} className="shrink-0" />
                      <span className={`truncate ${collapsed ? 'md:hidden' : ''}`}>Invoice & Billing</span>
                    </NavLink>
                  )}
                </div>
              )
            })}

            {adminItems.length > 0 && (
              <div className="mt-2 flex flex-col gap-0.5 border-t border-sidebar-border pt-2">
                <p
                  className={`px-3 pb-1.5 pt-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-sidebar-muted ${collapsed ? 'md:hidden' : ''}`}
                >
                  Administration
                </p>
                {adminItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={onClose}
                    aria-label={item.label}
                    title={collapsed ? item.label : undefined}
                    className={({ isActive }) => topLevelClass(isActive, collapsed)}
                  >
                    {({ isActive }) => (
                      <>
                        <item.icon size={18} strokeWidth={isActive ? 2.25 : 1.75} className="shrink-0" />
                        <span className={`truncate ${collapsed ? 'md:hidden' : ''}`}>{item.label}</span>
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            )}
          </nav>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
