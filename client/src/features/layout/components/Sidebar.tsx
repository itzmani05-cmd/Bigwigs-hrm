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
  LogOut,
  MoreHorizontal,
  UserCircle2,
  X,
  type LucideIcon,
  UserPlus,
} from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import ReduceAnimationsSwitch from '@/shared/components/anim/ReduceAnimationsSwitch'
import logo from '@/assets/logo.webp'
import logoMark from '@/assets/logoMark.webp'
import { useAuth } from '@/shared/context/AuthContext'
import { useSignupRequests } from '@/features/roles/api/signupRequests'
import { useChatUnread } from '@/features/chat/hooks/useChatUnread'
import { billingTabs, canManageAssets, canUseBilling, canUseCompanySetup, canUseMyAssets, canUseProfileSettings } from '@/shared/utils/access'
import { fetchMyOnboarding, MY_ONBOARDING_KEY } from '@/features/onboarding/api/checklist'
import { EXIT_TASKS_KEY, fetchExitTasks } from '@/features/exit/api/exit'
import { useRoleView } from '@/shared/utils/roleView'
import { employeePhotoSrc } from '@/shared/utils/employeePhoto'
import { initialsOf, profileName } from '@/shared/utils/profileName'
import AvatarPhoto from '@/shared/components/ui/AvatarPhoto'

/**
 * The sidebar is grouped by who a page is for, so a long list reads as a few
 * short ones: your own things, shared work, managing people, company-wide
 * tools. A section with nothing visible to the user is left out entirely.
 */
type SectionId = 'main' | 'mine' | 'work' | 'people' | 'company' | 'admin'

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
  '/signup-requests',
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
  { id: 'admin', label: 'Administration' },
]

interface NavItem {
  to: string
  label: string
  icon: LucideIcon
  section: SectionId
  show?: boolean
  badge?: number
}

/** A resolved sidebar entry: one icon in the rail, one row in the More menu or the drawer. */
interface Entry {
  key: string
  to: string
  label: string
  icon: LucideIcon
  section: SectionId
  badge?: number
  /** Match only the exact path (Attendance vs Team Attendance, Leave vs Leave Approvals). */
  end?: boolean
  /** Active for a whole area (all Payroll or Invoice & Billing tabs), not just the link target. */
  area?: string
}

const isEntryActive = (entry: Entry, pathname: string) => {
  if (entry.area) return pathname.startsWith(entry.area)
  if (entry.end) return pathname === entry.to
  return pathname === entry.to || pathname.startsWith(`${entry.to}/`)
}

/** Rail sizes. Short screens get smaller items so more of them fit before"More" is needed. */
interface RailSizes {
  item: number
  gap: number
  divider: number
  logo: number
  avatar: number
  showDividers: boolean
}
const FULL: RailSizes = { item: 44, gap: 6, divider: 13, logo: 40, avatar: 36, showDividers: true }
const COMPACT: RailSizes = { item: 40, gap: 4, divider: 13, logo: 36, avatar: 32, showDividers: true }
const TINY: RailSizes = { ...COMPACT, divider: 0, showDividers: false }

const railSizesFor = (height: number) => (height < 560 ? TINY : height < 720 ? COMPACT : FULL)

/**
 * How many entries fit in`avail` px. Children of the rail (icons, group
 * dividers, the More button) are separated by`gap`; a divider only ever sits
 * *before* an icon, so cutting the list can never leave one trailing.
 * Returns the count of entries to show; the rest go into More.
 */
const fitCount = (entries: Entry[], avail: number, sizes: RailSizes) => {
  const heightOf = (count: number, withMore: boolean) => {
    const children: number[] = []
    for (let i = 0; i < count; i += 1) {
      if (i > 0 && sizes.showDividers && entries[i].section !== entries[i - 1].section) children.push(sizes.divider)
      children.push(sizes.item)
    }
    if (withMore) children.push(sizes.item)
    return children.reduce((sum, h) => sum + h, 0) + Math.max(children.length - 1, 0) * sizes.gap
  }
  if (heightOf(entries.length, false) <= avail) return entries.length
  let count = entries.length - 1
  while (count > 0 && heightOf(count, true) > avail) count -= 1
  return count
}

/** True from the md breakpoint up, where the sidebar is a rail rather than a drawer. */
const useIsRail = () => {
  const query = '(min-width: 768px)'
  const [matches, setMatches] = useState(() => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(query).matches : false))
  useEffect(() => {
    if (!window.matchMedia) return
    const media = window.matchMedia(query)
    const onChange = () => setMatches(media.matches)
    onChange()
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])
  return matches
}

const itemClass = (active: boolean) =>
  `rail-item group relative flex h-11 shrink-0 items-center gap-3 rounded-[12px] px-3 text-sm transition-colors duration-150 ease-in-out md:mx-auto md:h-[var(--rail-item)] md:w-[var(--rail-item)] md:justify-center md:px-0 ${
    active
      ? 'bg-sidebar-active font-semibold text-sidebar-accent'
      : 'font-medium text-sidebar-text hover:bg-sidebar-hover hover:text-sidebar-text-strong'
  }`

/**
 * One text node does double duty: it is the label in the mobile drawer and, in
 * the icon rail, a tooltip to the right of the icon (dark pill, 8px away, shown
 * after a 300ms hover or on keyboard focus).
 */
const NavLabel = ({ children }: { children: ReactNode }) => (
  <span className="truncate md:pointer-events-none md:absolute md:left-full md:z-50 md:ml-2 md:whitespace-nowrap md:rounded-full md:bg-ink md:px-3 md:py-1.5 md:text-xs md:font-medium md:text-on-accent md:opacity-0 md:shadow-md md:transition-opacity md:duration-100 md:group-hover:opacity-100 md:group-hover:delay-300 md:group-focus-visible:opacity-100">
    {children}
  </span>
)

const UnreadBadge = ({ count }: { count: number }) => (
  <span
    role="status"
    aria-label="New unread chat messages"
    className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger-dot px-1 text-[10px] font-semibold leading-none text-on-accent md:-right-0.5 md:-top-0.5"
  >
    {count > 99 ? '99+' : count}
  </span>
)

const Divider = () => (
  <div aria-hidden="true" className="hidden h-[13px] shrink-0 items-center justify-center md:flex">
    <span className="h-px w-7 bg-sidebar-border" />
  </div>
)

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
    { to: '/chat', label: 'Chat', icon: MessagesSquare, section: 'work', show: hasPermission('chat:read'), badge: chatUnread.total },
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
      entries.push({ key: 'payroll-admin', to: '/payroll', label: 'Payroll', icon: Wallet, section: id, area: '/payroll' })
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
  const groups = SECTIONS.map(({ id, label }) => ({ id, label, items: shown.filter((entry) => entry.section === id) })).filter(
    (group) => group.items.length > 0,
  )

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
              <div role="group" aria-label={label ?? 'Main'} className="flex flex-col" style={{ gap: 'var(--rail-gap)' }}>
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
          {profile && (
            <AccountMenu name={name} profile={profile} size={sizes.avatar} onNavigate={onClose} />
          )}
        </div>
      </aside>
    </>
  )
}

/** The rail's last slot when pages don't fit: a ⋯ button with a popover listing the rest. */
const MoreMenu = ({
  entries,
  pathname,
  open,
  setOpen,
  onNavigate,
}: {
  entries: Entry[]
  pathname: string
  open: boolean
  setOpen: (open: boolean) => void
  onNavigate?: () => void
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const [top, setTop] = useState(0)

  const hasActive = entries.some((entry) => isEntryActive(entry, pathname))
  const hasBadge = entries.some((entry) => Boolean(entry.badge))

  // Open to the right, level with the button; if that would run off the bottom, line up the bottoms instead.
  // Offsets are layout pixels relative to the sidebar, so they stay correct under the page zoom.
  useLayoutEffect(() => {
    const button = buttonRef.current
    const menu = menuRef.current
    const aside = button?.offsetParent as HTMLElement | null
    if (!open || !button || !menu || !aside) return
    const buttonTop = button.offsetTop
    const fitsBelow = buttonTop + menu.offsetHeight <= aside.clientHeight
    setTop(fitsBelow ? buttonTop : Math.max(0, buttonTop + button.offsetHeight - menu.offsetHeight))
  }, [open, entries.length])

  useEffect(() => {
    if (!open) return
    menuRef.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus()
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node
      if (!menuRef.current?.contains(target) && !buttonRef.current?.contains(target)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, setOpen])

  const onMenuKeyDown = useCallback((event: ReactKeyboardEvent) => {
    const rows = Array.from(menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])
    const current = rows.indexOf(document.activeElement as HTMLElement)
    const move = (index: number) => {
      event.preventDefault()
      rows[(index + rows.length) % rows.length]?.focus()
    }
    if (event.key === 'ArrowDown') move(current + 1)
    else if (event.key === 'ArrowUp') move(current - 1)
    else if (event.key === 'Home') move(0)
    else if (event.key === 'End') move(rows.length - 1)
  }, [])

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="More pages"
        aria-haspopup="menu"
        aria-expanded={open}
        className={itemClass(hasActive || open)}
      >
        <MoreHorizontal size={20} strokeWidth={1.8} className="shrink-0" />
        <span className="truncate md:pointer-events-none md:absolute md:left-full md:z-50 md:ml-2 md:whitespace-nowrap md:rounded-full md:bg-ink md:px-3 md:py-1.5 md:text-xs md:font-medium md:text-on-accent md:opacity-0 md:shadow-md md:transition-opacity md:duration-100 md:group-hover:opacity-100 md:group-hover:delay-300 md:group-focus-visible:opacity-100">
          More pages
        </span>
        {hasBadge && <span aria-label="Unread in more pages" className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-danger-dot" />}
      </button>
      {open && (
        <div
          ref={menuRef}
          role="menu"
          aria-label="More pages"
          onKeyDown={onMenuKeyDown}
          style={{ top }}
          className="menu-pop [--origin:left] absolute left-full z-50 ml-2 max-h-full min-w-[200px] overflow-y-auto rounded-[14px] border border-border-soft bg-surface-container-lowest p-1.5 shadow-[0_8px_24px_rgba(20,22,26,0.10)]"
        >
          {entries.map((entry, index) => {
            const active = isEntryActive(entry, pathname)
            return (
              <div key={entry.key}>
                {index > 0 && entry.section !== entries[index - 1].section && <div role="separator" className="mx-1 my-1.5 h-px bg-border-soft" />}
                <Link
                  to={entry.to}
                  role="menuitem"
                  onClick={() => {
                    setOpen(false)
                    onNavigate?.()
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`menu-row flex h-10 items-center gap-2.5 rounded-[10px] px-2.5 text-sm font-medium ${
                    active ? 'bg-sidebar-active text-sidebar-accent' : 'text-on-surface hover:bg-page'
                  }`}
                >
                  <entry.icon size={18} strokeWidth={1.8} className={`shrink-0 ${active ? '' : 'text-ink-3'}`} />
                  <span className="min-w-0 flex-1 truncate">{entry.label}</span>
                  {entry.badge ? (
                    <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-danger-dot px-1 text-[10px] font-semibold leading-none text-on-accent">
                      {entry.badge > 99 ? '99+' : entry.badge}
                    </span>
                  ) : null}
                </Link>
              </div>
            )
          })}
        </div>
      )}
    </>
  )
}

/** The avatar at the foot of the rail: click it for Profile and Logout. */
const AccountMenu = ({
  name,
  profile,
  size,
  onNavigate,
}: {
  name: string
  profile: NonNullable<ReturnType<typeof useAuth>['profile']>
  size: number
  onNavigate?: () => void
}) => {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    wrapRef.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus()
    const onPointerDown = (event: MouseEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const onMenuKeyDown = (event: ReactKeyboardEvent) => {
    const rows = Array.from(wrapRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"], [role="menuitemcheckbox"]') ?? [])
    const current = rows.indexOf(document.activeElement as HTMLElement)
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const next = current + (event.key === 'ArrowDown' ? 1 : -1)
      rows[(next + rows.length) % rows.length]?.focus()
    }
  }

  const handleLogout = async () => {
    setOpen(false)
    onNavigate?.()
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <div ref={wrapRef} className="relative flex items-center justify-center md:pt-1">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={`${name} — account menu`}
        aria-haspopup="menu"
        aria-expanded={open}
        className="rail-item group flex w-full items-center gap-3 rounded-full px-3 text-left md:w-auto md:p-0"
      >
        <Avatar name={name} profile={profile} size={size} />
        <span className="truncate text-sm font-medium text-sidebar-text-strong md:hidden">{name}</span>
      </button>
      {open && (
        <div
          role="menu"
          aria-label="Account"
          onKeyDown={onMenuKeyDown}
          className="menu-pop absolute bottom-full left-3 z-50 mb-2 min-w-[180px] [--origin:bottom_left] rounded-[14px] border border-border-soft bg-surface-container-lowest p-1.5 shadow-[0_8px_24px_rgba(20,22,26,0.10)] md:bottom-0 md:left-full md:mb-0 md:ml-2"
        >
          {profile.employeeId && canUseProfileSettings(profile) && (
            <Link
              to="/settings"
              role="menuitem"
              onClick={() => {
                setOpen(false)
                onNavigate?.()
              }}
              className="menu-row flex h-10 items-center gap-2.5 rounded-[10px] px-2.5 text-sm font-medium text-on-surface hover:bg-page"
            >
              <UserCircle2 size={18} strokeWidth={1.8} className="shrink-0 text-ink-3" />
              Profile
            </Link>
          )}
          <ReduceAnimationsSwitch variant="menu" />
          <button
            type="button"
            role="menuitem"
            onClick={handleLogout}
            className="menu-row flex h-10 w-full items-center gap-2.5 rounded-[10px] px-2.5 text-left text-sm font-medium text-danger-text hover:bg-page"
          >
            <LogOut size={18} strokeWidth={1.8} className="shrink-0" />
            Logout
          </button>
        </div>
      )}
    </div>
  )
}

const Avatar = ({ name, profile, size }: { name: string; profile: ReturnType<typeof useAuth>['profile']; size: number }) => (
  <span
    title={name}
    style={{ width: size, height: size }}
    className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-accent text-xs font-semibold text-on-accent"
  >
    {initialsOf(name)}
    <AvatarPhoto src={employeePhotoSrc(profile?.employeeId, profile?.profilePhotoUrl)} />
  </span>
)

export default Sidebar
