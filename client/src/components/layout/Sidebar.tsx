import {
  Box,
  CalendarCheck2,
  ChevronDown,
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
  Phone,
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

interface PayrollNavItem {
  to: string
  label: string
  end?: boolean
  show?: boolean
}

const payrollNavItems: PayrollNavItem[] = [
  { to: '/payroll', label: 'Overview', end: true },
  { to: '/payroll/runs', label: 'Payroll Runs' },
  { to: '/payroll/employees', label: 'Employees' },
  { to: '/payroll/salary-structures', label: 'Salary Structures' },
  { to: '/payroll/components', label: 'Components' },
  { to: '/payroll/statutory-rules', label: 'Statutory Rules' },
  { to: '/payroll/tax-declarations', label: 'Tax Declarations' },
  { to: '/payroll/reports', label: 'Reports' },
]

const COLLAPSED_KEY = 'bigwigs-sidebar-collapsed'

const readCollapsed = () => {
  try {
    return localStorage.getItem(COLLAPSED_KEY) === '1'
  } catch {
    return false
  }
}

/** The collapse only applies on desktop (md and up); the mobile drawer always shows full labels. */
const isDesktop = () => window.matchMedia('(min-width: 768px)').matches

const topLevelClass = (active: boolean, collapsed = false) =>
  `relative flex h-9 items-center gap-3 rounded-control px-3 text-sm transition-colors duration-150 ease-in-out ${
    collapsed ? 'md:justify-center md:px-0' : ''
  } ${
    active
      ? 'bg-sidebar-active font-semibold text-sidebar-text-strong'
      : 'font-medium text-sidebar-text hover:bg-sidebar-hover hover:text-sidebar-text-strong'
  }`

const SectionLabel = ({ children, collapsed }: { children: ReactNode; collapsed: boolean }) => (
  <>
    <p
      className={`px-3 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-sidebar-muted ${collapsed ? 'md:hidden' : ''}`}
    >
      {children}
    </p>
    {/* In the icon rail a thin rule stands in for the section name. */}
    {collapsed && <hr className="mx-2 my-2 hidden border-sidebar-border md:block" />}
  </>
)

interface NavGroupProps {
  label: string
  icon: LucideIcon
  items: PayrollNavItem[]
  active: boolean
  open: boolean
  onToggle: () => void
  onNavigate?: () => void
  collapsed?: boolean
  onExpand?: () => void
}

/** Collapsible top-level entry (Payroll, Invoice & Billing) with a compact sub-menu. */
const NavGroup = ({ label, icon: Icon, items, active, open, onToggle, onNavigate, collapsed = false, onExpand }: NavGroupProps) => (
  <div className="flex flex-col">
    <button
      type="button"
      onClick={() => {
        // In the icon rail there is no room for the sub-menu, so open the full sidebar first.
        if (collapsed && isDesktop()) {
          onExpand?.()
          if (!open) onToggle()
          return
        }
        onToggle()
      }}
      aria-expanded={open}
      aria-label={label}
      title={collapsed ? label : undefined}
      className={topLevelClass(active, collapsed)}
    >
      <Icon size={18} strokeWidth={active ? 2.25 : 1.75} className="shrink-0" />
      <span className={`flex-1 truncate text-left ${collapsed ? 'md:hidden' : ''}`}>{label}</span>
      <ChevronDown
        size={15}
        className={`shrink-0 transition-transform duration-150 ${open ? 'rotate-180' : ''} ${collapsed ? 'md:hidden' : ''}`}
      />
    </button>
    <div
      className={`grid transition-[grid-template-rows] duration-200 ease-in-out ${
        open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
      } ${collapsed ? 'md:hidden' : ''}`}
    >
      <div className="overflow-hidden">
        {/* Guide line sits under the parent icon so the sub-items read as its children. */}
        <div className="ml-[26px] mt-0.5 mb-1 flex flex-col border-l border-sidebar-border pl-2">
          {items
            .filter((item) => item.show !== false)
            .map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onNavigate}
                tabIndex={open ? undefined : -1}
                className={({ isActive }) =>
                  `block h-8 truncate rounded-control px-2.5 text-[13px] leading-8 transition-colors duration-150 ease-in-out ${
                    isActive
                      ? 'bg-sidebar-active font-semibold text-sidebar-text-strong'
                      : 'text-sidebar-text hover:bg-sidebar-hover hover:text-sidebar-text-strong'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
        </div>
      </div>
    </div>
  </div>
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
  const [payrollOpen, setPayrollOpen] = useState(payrollActive)
  const [wasPayrollActive, setWasPayrollActive] = useState(payrollActive)

  const invoiceBillingActive = location.pathname.startsWith('/invoice-billing')

  if (payrollActive !== wasPayrollActive) {
    setWasPayrollActive(payrollActive)
    if (payrollActive) setPayrollOpen(true)
  }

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
          className={`flex h-20 shrink-0 items-center justify-between gap-2 px-2 ${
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
            className={`app-logo ml-3 h-14 w-auto object-contain ${collapsed ? 'md:hidden' : ''}`}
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
                    <NavGroup
                      label="Payroll"
                      icon={Wallet}
                      items={payrollNavItems}
                      active={payrollActive}
                      open={payrollOpen}
                      onToggle={() => setPayrollOpen((open) => !open)}
                      onNavigate={onClose}
                      collapsed={collapsed}
                      onExpand={() => setCollapsedSaved(false)}
                    />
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
          <div className={`flex shrink-0 flex-col gap-0.5 border-t border-sidebar-border px-3 py-3 ${collapsed ? 'md:hidden' : ''}`}>
            <div className="mt-2 rounded-control bg-sidebar-hover/60 px-3 py-2.5 text-[11px] leading-snug text-sidebar-muted">
              <a
                href="tel:+916369925623"
                className="flex items-center gap-2 text-xs font-medium text-sidebar-text transition-colors hover:text-sidebar-text-strong"
              >
                <Phone size={14} strokeWidth={1.75} className="shrink-0 text-sidebar-accent" aria-hidden="true" />
                <span className="text-sidebar-muted">Support</span>
                <span className="tabular-nums">+91 6369925623</span>
              </a>
              <div className="mt-2 flex items-center justify-between gap-2 border-t border-sidebar-border pt-2">
                <span className="truncate">Version</span>
                <span className="shrink-0 rounded-full bg-sidebar-active px-1.5 py-0.5 font-medium tabular-nums text-sidebar-text">v1.0.0</span>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
