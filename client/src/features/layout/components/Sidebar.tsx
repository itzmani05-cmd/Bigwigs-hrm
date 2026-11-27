import {
  Box,
  CalendarCheck2,
  CalendarDays,
  ClipboardCheck,
  ClipboardList,
  Flag,
  Building2,
  Fingerprint,
  FolderKanban,
  LayoutDashboard,
  MessagesSquare,
  ScrollText,
  PackageCheck,
  Receipt,
  ArrowLeftRight,
  ListChecks,
  UsersRound,
  Users,
  Wallet,
  X,
  UserPlus,
} from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logo from '@/assets/logo.webp'
import logoMark from '@/assets/logoMark.webp'
import { useAuth } from '@/shared/context/AuthContext'
import { useSignupRequests } from '@/features/roles/api/signupRequests'
import { useChatUnread } from '@/features/chat/hooks/useChatUnread'
import { billingTabs, canManageAssets, canUseBilling, canUseCompanySetup, canUseMyAssets } from '@/shared/utils/access'
import { fetchMyOnboarding, MY_ONBOARDING_KEY } from '@/features/onboarding/api/checklist'
import { EXIT_TASKS_KEY, fetchExitTasks } from '@/features/exit/api/exit'
import { useRoleView } from '@/shared/utils/roleView'
import { profileName } from '@/shared/utils/profileName'
import { AccountMenu } from './SidebarAccountMenu'
import { MoreMenu } from './SidebarMoreMenu'
import { Divider, NavLabel, UnreadBadge } from './sidebarParts'
import { itemClass } from '@/features/layout/utils/railItemClass'
import { useIsRail } from '@/features/layout/hooks/useIsRail'
import { fitCount, railSizesFor } from '@/features/layout/utils/railSizes'
import { NAV_ORDER, SECTIONS, isEntryActive, type Entry, type NavItem } from '@/features/layout/utils/sidebarNav'

const Sidebar = ({ mobileOpen = false, onClose }: { mobileOpen?: boolean; onClose?: () => void }) => {
  const { hasPermission, profile } = useAuth()
  const chatUnread = useChatUnread()
  const signupRequests = useSignupRequests()
  const location = useLocation()
  const isRail = useIsRail()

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
      to: '/signup-requests',
      section: 'people',
      label: 'Sign-up Requests',
      icon: UserPlus,
      show: signupRequests.enabled,
      badge: signupRequests.data?.length ?? 0,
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
    {
      to: '/my-assets',
      label: 'My Assets',
      icon: PackageCheck,
      section: 'mine',
      show: canUseMyAssets(hasPermission, profile),
    },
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
      icon: ArrowLeftRight,
      show: hasPermission('exit:manage'),
    },
    {
      to: '/leave',
      section: 'mine',
      label: 'Leave',
      icon: CalendarCheck2,
      // Leave is personal: only for users linked to an employee record, never the Super Admin or Admin account.
      show:
        !isSuperAdmin &&
        !profile?.roles?.includes('Admin') &&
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
    { to: '/calendar', label: 'Holidays & Events', icon: CalendarDays, section: 'company' },
    { to: '/policies', label: 'Policies', icon: ScrollText, section: 'company', show: hasPermission('policies:read') },
    // Company-wide chat; each project's chat lives on its project page.
    {
      to: '/chat',
      label: 'Chat',
      icon: MessagesSquare,
      section: 'work',
      show: hasPermission('chat:read'),
      badge: chatUnread.total,
    },
  ]

  const visibleItems = navItems
    .filter((item) => item.show !== false)
    .sort((a, b) => NAV_ORDER.indexOf(a.to) - NAV_ORDER.indexOf(b.to))

  // One flat, ordered list: each section's pages, then Payroll / Invoice & Billing where they belong, then Audit Flags.
  const entries: Entry[] = []
  for (const { id } of SECTIONS) {
    for (const item of visibleItems.filter((candidate) => candidate.section === id)) {
      entries.push({
        key: item.to,
        to: item.to,
        label: item.label,
        icon: item.icon,
        section: id,
        badge: item.badge,
        end: item.to === '/attendance' || item.to === '/leave',
        area: item.to === '/payroll' ? '/payroll' : undefined,
      })
    }
    if (id === 'people' && hasPermission('payroll-reports:read-all')) {
      entries.push({
        key: 'payroll-admin',
        to: '/payroll',
        label: 'Payroll',
        icon: Wallet,
        section: id,
        area: '/payroll',
      })
    }
    if (id === 'company' && canUseBilling(hasPermission)) {
      entries.push({
        key: 'invoice-billing',
        to: billingTabs(hasPermission)[0]?.to ?? '/invoice-billing',
        label: 'Invoice & Billing',
        icon: Receipt,
        section: id,
        area: '/invoice-billing',
      })
    }
    if (id === 'admin' && hasPermission('audit-flags:read')) {
      entries.push({ key: '/audit-flags', to: '/audit-flags', label: 'Audit Flags', icon: Flag, section: id })
    }
  }
  // Organisation lives in the bottom block so it can never be pushed out of the rail.
  const organisation: Entry | null =
    canUseCompanySetup(profile) || hasPermission('roles:read')
      ? { key: '/company-setup', to: '/company-setup', label: 'Company Setup', icon: Building2, section: 'admin' }
      : null

  // ---- Rail overflow: show what fits, put the rest behind"More" ----
  const navRef = useRef<HTMLElement>(null)
  const [avail, setAvail] = useState(0)
  const [viewportHeight, setViewportHeight] = useState(() => (typeof window === 'undefined' ? 900 : window.innerHeight))
  const sizes = railSizesFor(viewportHeight)

  useLayoutEffect(() => {
    const node = navRef.current
    if (!node) return
    const measure = () => {
      setAvail(node.clientHeight)
      setViewportHeight(window.innerHeight)
    }
    measure()
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure)
    observer?.observe(node)
    if (node.parentElement) observer?.observe(node.parentElement)
    window.addEventListener('resize', measure)
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [isRail])

  // Not laid out yet (first paint, tests) or a drawer: show everything.
  const shownCount = isRail && avail > 0 ? fitCount(entries, avail, sizes) : entries.length
  const shown = entries.slice(0, shownCount)
  const overflow = entries.slice(shownCount)

  const [moreOpen, setMoreOpen] = useState(false)
  useEffect(() => {
    if (overflow.length === 0) setMoreOpen(false)
  }, [overflow.length])
  // Close the menu on navigation.
  useEffect(() => setMoreOpen(false), [location.pathname])

  const name = profileName(profile)
  const renderIcon = (entry: Entry) => {
    const active = isEntryActive(entry, location.pathname)
    return (
      <Link
        key={entry.key}
        to={entry.to}
        onClick={onClose}
        aria-label={entry.label}
        aria-current={active ? 'page' : undefined}
        className={itemClass(active)}
      >
        <entry.icon size={20} strokeWidth={1.8} className="shrink-0" />
        <NavLabel>{entry.label}</NavLabel>
        {entry.badge ? <UnreadBadge count={entry.badge} /> : null}
      </Link>
    )
  }

  // Group the shown entries back into sections, each preceded by a divider (rail) or a label (drawer).
  const groups = SECTIONS.map(({ id, label }) => ({
    id,
    label,
    items: shown.filter((entry) => entry.section === id),
  })).filter((group) => group.items.length > 0)

  return (
    <>
      {mobileOpen && <div className="fixed inset-0 z-30 bg-scrim/50 md:hidden" onClick={onClose} aria-hidden="true" />}
      <aside
        style={{ ['--rail-gap' as string]: `${sizes.gap}px`, ['--rail-item' as string]: `${sizes.item}px` }}
        className={`fixed inset-y-0 left-0 z-40 flex w-64 max-w-[calc(var(--app-vw)*80)] min-h-0 -translate-x-full flex-col border-r border-sidebar-border bg-sidebar transition-[transform,width] duration-200 ease-in-out md:relative md:z-20 md:flex md:w-sidebar-collapsed md:shrink-0 md:translate-x-0 md:rounded-[20px] md:border-0 md:shadow-[0_1px_2px_rgba(20,22,26,0.06)] ${
          mobileOpen ? 'translate-x-0' : ''
        }`}
      >
        {/* 1 · Top: logo (fixed) */}
        <div
          className="mx-3 flex h-14 shrink-0 items-center justify-between gap-2 md:mx-0 md:mt-4 md:justify-center"
          style={isRail ? { height: Math.round(sizes.logo * 1.15), marginBottom: sizes.gap + 8 } : undefined}
        >
          <img
            src={logo}
            alt="Bigwigs WorkOS"
            title="Bigwigs WorkOS"
            width={274}
            height={128}
            decoding="async"
            className="app-logo ml-1 h-12 w-auto object-contain md:hidden"
          />
          {/* Icon rail: the B mark on its own (a pre-cropped asset), no background. */}
          <Link
            to="/dashboard"
            aria-label="Bigwigs WorkOS home"
            style={{ width: sizes.item, height: Math.round(sizes.logo * 1.15) }}
            className="rail-item hidden shrink-0 items-center justify-center rounded-[12px] md:flex"
          >
            <img
              src={logoMark}
              alt=""
              width={64}
              height={89}
              decoding="async"
              className="w-auto object-contain"
              style={{ height: Math.round(sizes.logo * 1.05) }}
            />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="flex h-9 w-9 items-center justify-center rounded-control text-sidebar-text hover:bg-sidebar-hover md:hidden"
          >
            <X size={18} />
          </button>
        </div>

        {/* 2 · Middle: icons that fit; scrolls in the drawer, never in the rail. */}
        <nav
          ref={navRef}
          aria-label="Main"
          style={{ gap: 'var(--rail-gap)' }}
          className="flex min-h-0 flex-1 flex-col overflow-y-auto px-3 pb-2 pt-1 md:overflow-x-visible md:overflow-y-clip md:px-0 md:pb-0 md:pt-0 [&>*]:shrink-0"
        >
          {groups.map(({ id, label, items }, index) => (
            <div key={id} className="contents">
              {index > 0 && sizes.showDividers && <Divider />}
              <div
                role="group"
                aria-label={label ?? 'Main'}
                className="flex flex-col"
                style={{ gap: 'var(--rail-gap)' }}
              >
                {label && (
                  <p className="px-3 pb-1.5 pt-4 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-sidebar-muted/80 md:hidden">
                    {label}
                  </p>
                )}
                {items.map(renderIcon)}
              </div>
            </div>
          ))}
          {overflow.length > 0 && (
            <MoreMenu
              entries={overflow}
              pathname={location.pathname}
              open={moreOpen}
              setOpen={setMoreOpen}
              onNavigate={onClose}
            />
          )}
        </nav>

        {/* 3 · Bottom: Organisation + account (fixed, always visible) */}
        <div className="flex shrink-0 flex-col items-stretch px-3 pb-3 pt-2 md:px-0 md:pb-4" style={{ gap: sizes.gap }}>
          {organisation && renderIcon(organisation)}
          {profile && <AccountMenu name={name} profile={profile} size={sizes.avatar} onNavigate={onClose} />}
        </div>
      </aside>
    </>
  )
}

export default Sidebar
