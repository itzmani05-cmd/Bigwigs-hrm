import {
  Box,
  CalendarCheck2,
  ChevronDown,
  ClipboardCheck,
  ClipboardList,
  CalendarDays,
  Flag,
  ShieldCheck,
  Building2,
  Fingerprint,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  MessagesSquare,
  ScrollText,
  Network,
  PackageCheck,
  Receipt,
  UserCircle2,
  UserMinus,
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
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import logo from '../../assets/logoOnDark.webp'
import { useAuth } from '../../context/AuthContext'
import UnreadBadge from '../chat/UnreadBadge'
import { useChatUnread } from '../chat/useChatUnread'
import { BILLING_PAGE_PERMISSIONS, canManageAssets, canUseBilling, canUseCompanySetup, canUseMyAssets } from '../../lib/access'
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
  '/teams',
  '/leave/approvals',
  '/checklist-templates',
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

/** Each billing page shows only to users holding its read permission. */
const invoiceBillingNavItems = (hasPermission: (key: string) => boolean): PayrollNavItem[] => [
  { to: '/invoice-billing', label: 'Overview', end: true, show: hasPermission(BILLING_PAGE_PERMISSIONS.overview) },
  { to: '/invoice-billing/clients', label: 'Clients', show: hasPermission(BILLING_PAGE_PERMISSIONS.clients) },
  { to: '/invoice-billing/invoices', label: 'Invoices', show: hasPermission(BILLING_PAGE_PERMISSIONS.invoices) },
  { to: '/invoice-billing/payments', label: 'Payments', show: hasPermission(BILLING_PAGE_PERMISSIONS.payments) },
  { to: '/invoice-billing/reports', label: 'Reports', show: hasPermission(BILLING_PAGE_PERMISSIONS.reports) },
]

const topLevelClass = (active: boolean) =>
  `flex h-9 items-center gap-3 rounded-r-md border-l-[3px] pl-3.5 pr-3 text-sm transition-colors duration-150 ease-in-out ${
    active
      ? 'border-sidebar-accent bg-sidebar-active text-body-semibold text-sidebar-text-strong'
      : 'border-transparent text-sidebar-text hover:bg-sidebar-hover hover:text-sidebar-text-strong'
  }`

const SectionLabel = ({ children }: { children: ReactNode }) => (
  <p className="px-3.5 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-wide text-sidebar-muted">{children}</p>
)

interface NavGroupProps {
  label: string
  icon: LucideIcon
  items: PayrollNavItem[]
  active: boolean
  open: boolean
  onToggle: () => void
  onNavigate?: () => void
}

/** Collapsible top-level entry (Payroll, Invoice & Billing) with a compact sub-menu. */
const NavGroup = ({ label, icon: Icon, items, active, open, onToggle, onNavigate }: NavGroupProps) => (
  <div className="flex flex-col">
    <button type="button" onClick={onToggle} aria-expanded={open} className={topLevelClass(active)}>
      <Icon size={18} strokeWidth={active ? 2.25 : 1.75} className="shrink-0" />
      <span className="flex-1 truncate text-left">{label}</span>
      <ChevronDown
        size={15}
        className={`shrink-0 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
      />
    </button>
    <div
      className={`grid transition-[grid-template-rows] duration-200 ease-in-out ${
        open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
      }`}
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
                  `block h-8 truncate rounded-md px-2.5 text-[13px] leading-8 transition-colors duration-150 ease-in-out ${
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
  const { logout, hasPermission, profile } = useAuth()
  const chatUnread = useChatUnread()
  const navigate = useNavigate()
  const location = useLocation()
  const payrollActive = location.pathname.startsWith('/payroll')
  const [payrollOpen, setPayrollOpen] = useState(payrollActive)
  const [wasPayrollActive, setWasPayrollActive] = useState(payrollActive)

  const invoiceBillingActive = location.pathname.startsWith('/invoice-billing')
  const [invoiceBillingOpen, setInvoiceBillingOpen] = useState(invoiceBillingActive)
  const [wasInvoiceBillingActive, setWasInvoiceBillingActive] = useState(invoiceBillingActive)

  if (payrollActive !== wasPayrollActive) {
    setWasPayrollActive(payrollActive)
    if (payrollActive) setPayrollOpen(true)
  }
  if (invoiceBillingActive !== wasInvoiceBillingActive) {
    setWasInvoiceBillingActive(invoiceBillingActive)
    if (invoiceBillingActive) setInvoiceBillingOpen(true)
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
      show: hasPermission('employees:read'),
    },
    {
      to: '/teams',
      section: 'people',
      label: 'Teams',
      icon: Network,
      show: hasPermission('teams:read'),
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
      to: '/checklist-templates',
      section: 'people',
      label: 'Checklists',
      icon: ListChecks,
      show: hasPermission('checklists:manage'),
    },
    {
      to: '/exit',
      section: 'mine',
      label: 'Resignation',
      icon: UserMinus,
      show: !isSuperAdmin && Boolean(profile?.employeeId) && hasPermission('exit:submit'),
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
    {
      to: '/calendar',
      section: 'company',
      label: 'Holidays & Events',
      icon: CalendarDays,
      // Hidden for Super Admin / Admin; they still reach the calendar from the top-bar icon.
      show:
        !profile?.roles?.some((role) => role === 'Super Admin' || role === 'Admin') &&
        (hasPermission('holidays:read') || hasPermission('events:read')),
    },
    { to: '/policies', label: 'Policies', icon: ScrollText, section: 'company', show: hasPermission('policies:read') },
    // Company-wide chat; each project's chat lives on its project page.
    { to: '/chat', label: 'Chat', icon: MessagesSquare, section: 'work', show: hasPermission('chat:read'), badge: chatUnread.company },
  ]

  // Administration tools, shown below the modules.
  const adminItems: Omit<NavItem, 'section'>[] = [
    { to: '/company-setup', label: 'Company Setup', icon: Building2, show: canUseCompanySetup(profile) },
    { to: '/audit-flags', label: 'Audit Flags', icon: Flag, show: hasPermission('audit-flags:read') },
    { to: '/roles', label: 'Roles & Permissions', icon: ShieldCheck, show: hasPermission('roles:read') },
  ].filter((item) => item.show)

  const visibleItems = navItems
    .filter((item) => item.show !== false)
    .sort((a, b) => NAV_ORDER.indexOf(a.to) - NAV_ORDER.indexOf(b.to))

  const handleLogout = async () => {
    onClose?.()
    await logout()
    navigate('/login', { replace: true })
  }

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
        className={`fixed inset-y-0 left-0 z-40 flex w-64 max-w-[calc(var(--app-vw)*80)] min-h-0 -translate-x-full flex-col bg-sidebar transition-transform duration-200 ease-in-out md:static md:z-auto md:w-sidebar-expanded md:translate-x-0 md:flex ${
          mobileOpen ? 'translate-x-0' : ''
        }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between gap-2 px-2">
          <img src={logo} alt="Bigwigs WorkOS" title="Bigwigs WorkOS" width={262} height={88} decoding="async" className="ml-3 h-11 w-auto object-contain" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-sidebar-text hover:bg-sidebar-hover md:hidden"
          >
            <X size={18} />
          </button>
        </div>
        <div className="flex min-h-0 flex-1 flex-col border-r border-sidebar-border">
          {/* shrink-0 on children: when a group expands, the nav scrolls instead of squashing the items above it. */}
          <nav className="slim-scrollbar flex flex-1 flex-col gap-0.5 overflow-y-auto px-3 py-3 [&>*]:shrink-0">
            {SECTIONS.map(({ id, label }) => {
              const items = visibleItems.filter((item) => item.section === id)
              const showPayroll = id === 'people' && hasPermission('payroll-reports:read-all')
              const showBilling = id === 'company' && canUseBilling(hasPermission)
              if (items.length === 0 && !showPayroll && !showBilling) return null
              return (
                <div key={id} role="group" aria-label={label ?? 'Main'} className="flex flex-col gap-0.5">
                  {label && <SectionLabel>{label}</SectionLabel>}
                  {items.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/attendance' || item.to === '/leave'}
                      onClick={onClose}
                      className={({ isActive }) => topLevelClass(isActive)}
                    >
                      {({ isActive }) => (
                        <>
                          <item.icon size={18} strokeWidth={isActive ? 2.25 : 1.75} className="shrink-0" />
                          <span className="truncate">{item.label}</span>
                          {item.badge ? <UnreadBadge count={item.badge} className="ml-auto" /> : null}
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
                    />
                  )}
                  {showBilling && (
                    <NavGroup
                      label="Invoice & Billing"
                      icon={Receipt}
                      items={invoiceBillingNavItems(hasPermission)}
                      active={invoiceBillingActive}
                      open={invoiceBillingOpen}
                      onToggle={() => setInvoiceBillingOpen((open) => !open)}
                      onNavigate={onClose}
                    />
                  )}
                </div>
              )
            })}

            {adminItems.length > 0 && (
              <div className="mt-3 flex flex-col gap-0.5 border-t border-sidebar-border pt-3">
                <p className="px-3.5 pb-1 text-[11px] font-semibold uppercase tracking-wide text-sidebar-muted">Administration</p>
                {adminItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={onClose}
                    className={({ isActive }) => topLevelClass(isActive)}
                  >
                    {({ isActive }) => (
                      <>
                        <item.icon size={18} strokeWidth={isActive ? 2.25 : 1.75} className="shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            )}
          </nav>
          <div className="flex shrink-0 flex-col gap-0.5 border-t border-sidebar-border px-3 py-3">
            {profile?.employeeId && (
              <NavLink
                to="/settings"
                onClick={onClose}
                className="flex h-10 items-center gap-3 rounded-md pl-3.5 pr-3 text-sm text-sidebar-text transition-colors duration-150 ease-in-out hover:bg-sidebar-hover hover:text-sidebar-text-strong"
              >
                <UserCircle2 size={18} strokeWidth={1.75} className="shrink-0" />
                Profile
              </NavLink>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="flex h-10 items-center gap-3 rounded-md pl-3.5 pr-3 text-left text-sm text-sidebar-text transition-colors duration-150 ease-in-out hover:bg-sidebar-hover hover:text-sidebar-text-strong"
            >
              <LogOut size={18} strokeWidth={1.75} className="shrink-0" />
              Logout
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
