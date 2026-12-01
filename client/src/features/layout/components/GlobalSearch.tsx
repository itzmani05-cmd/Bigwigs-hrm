import { Search, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/shared/context/AuthContext'
import {
  billingTabs,
  canManageAssets,
  canUseBilling,
  canUseCompanySetup,
  canUseMyAssets,
  PAYROLL_TABS,
} from '@/shared/utils/access'

interface Destination {
  to: string
  label: string
  group: string
  keywords?: string
}

/**
 * Quick jump to any page the signed-in user can open. Access rules mirror the
 * sidebar; the route guards remain the real enforcement.
 */
const GlobalSearch = () => {
  const { hasPermission, profile } = useAuth()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  // Below md the box is hidden; a search icon opens it as a full-width bar over the header.
  const [mobileOpen, setMobileOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)

  const destinations = useMemo<Destination[]>(() => {
    const isSuperAdmin = hasPermission('roles:create')
    const list: Array<Destination & { show: boolean }> = [
      { to: '/dashboard', label: 'Dashboard', group: 'Main', show: true },
      {
        to: '/attendance',
        label: 'Attendance',
        group: 'My work',
        keywords: 'check in report history calendar',
        show: hasPermission('attendance:read') && !isSuperAdmin,
      },
      {
        to: '/leave',
        label: 'Leave',
        group: 'My work',
        keywords: 'balance request time off',
        show:
          !isSuperAdmin &&
          !profile?.roles?.includes('Admin') &&
          Boolean(profile?.employeeId) &&
          (hasPermission('leave-requests:apply') || hasPermission('leave-balances:read')),
      },
      {
        to: '/payroll',
        label: 'Payroll',
        group: 'My work',
        keywords: 'payslip salary',
        show: hasPermission('payroll-reports:read') && !hasPermission('payroll-reports:read-all'),
      },
      { to: '/my-assets', label: 'My Assets', group: 'My work', show: canUseMyAssets(hasPermission, profile) },
      {
        to: '/projects',
        label: 'Projects',
        group: 'Work',
        keywords: 'tasks board sheet',
        show: hasPermission('projects:read'),
      },
      { to: '/chat', label: 'Chat', group: 'Work', keywords: 'messages', show: hasPermission('chat:read') },
      { to: '/attendance/team', label: 'Team Attendance', group: 'People', show: hasPermission('attendance:read-all') },
      {
        to: '/employees',
        label: 'People',
        group: 'People',
        keywords: 'employees directory teams',
        show: hasPermission('employees:read') || hasPermission('teams:read'),
      },
      {
        to: '/leave/approvals',
        label: 'Leave Approvals',
        group: 'People',
        show: hasPermission('leave-requests:approve'),
      },
      {
        to: '/offboarding',
        label: 'Onboarding & Offboarding',
        group: 'People',
        keywords: 'exit',
        show: hasPermission('exit:manage'),
      },
      { to: '/calendar', label: 'Holidays & Events', group: 'Company', keywords: 'calendar birthdays', show: true },
      { to: '/policies', label: 'Policies', group: 'Company', show: hasPermission('policies:read') },
      { to: '/assets', label: 'Assets', group: 'Company', show: canManageAssets(hasPermission) },
      {
        to: '/company-setup',
        label: 'Company Setup',
        group: 'Admin',
        keywords: 'departments designations shifts roles',
        show: canUseCompanySetup(profile) || hasPermission('roles:read'),
      },
      { to: '/audit-flags', label: 'Audit Flags', group: 'Admin', show: hasPermission('audit-flags:read') },
      ...(hasPermission('payroll-reports:read-all')
        ? PAYROLL_TABS.map((tab) => ({ to: tab.to, label: `Payroll · ${tab.label}`, group: 'Payroll', show: true }))
        : []),
      ...(canUseBilling(hasPermission)
        ? billingTabs(hasPermission).map((tab) => ({
            to: tab.to,
            label: `Billing · ${tab.label}`,
            group: 'Invoice & Billing',
            show: true,
          }))
        : []),
    ]
    return list.filter((item) => item.show)
  }, [hasPermission, profile])

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return destinations.slice(0, 8)
    return destinations
      .filter((item) => `${item.label} ${item.group} ${item.keywords ?? ''}`.toLowerCase().includes(term))
      .slice(0, 8)
  }, [destinations, query])

  useEffect(() => setActive(0), [query])

  // Ctrl/Cmd + K focuses the box from anywhere.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setMobileOpen(true)
        inputRef.current?.focus()
        setOpen(true)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: MouseEvent) => {
      if (!boxRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    return () => document.removeEventListener('mousedown', onPointerDown)
  }, [open])

  const go = (to: string) => {
    setOpen(false)
    setMobileOpen(false)
    setQuery('')
    inputRef.current?.blur()
    navigate(to)
  }

  const onKeyDown = (event: ReactKeyboardEvent) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActive((index) => Math.min(index + 1, results.length - 1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((index) => Math.max(index - 1, 0))
    } else if (event.key === 'Enter' && results[active]) {
      event.preventDefault()
      go(results[active].to)
    } else if (event.key === 'Escape') {
      setOpen(false)
      setMobileOpen(false)
      inputRef.current?.blur()
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setMobileOpen(true)
          setOpen(true)
          // The input only becomes visible after this render.
          requestAnimationFrame(() => inputRef.current?.focus())
        }}
        aria-label="Open search"
        title="Search pages"
        className="ml-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-base text-on-surface transition-colors hover:bg-page min-[900px]:hidden"
      >
        <Search size={18} strokeWidth={1.8} />
      </button>
      <div
        ref={boxRef}
        className={
          mobileOpen
            ? 'fixed inset-x-0 top-0 z-50 flex h-[72px] items-center gap-2 border-b border-border-base bg-header px-3 min-[900px]:relative min-[900px]:inset-auto min-[900px]:z-auto min-[900px]:block min-[900px]:h-auto min-[900px]:w-full min-[900px]:w-[280px] min-[900px]:max-w-none min-[900px]:border-0 min-[900px]:bg-transparent min-[900px]:p-0'
            : 'relative hidden w-[280px] max-w-full min-[900px]:block'
        }
      >
        <div className="relative min-w-0 flex-1 min-[900px]:block">
          <Search
            size={16}
            strokeWidth={1.8}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setOpen(true)
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={onKeyDown}
            placeholder="Search pages…"
            aria-label="Search pages"
            role="combobox"
            aria-expanded={open}
            aria-controls="global-search-results"
            className="app-search-input h-10 w-full rounded-full border border-border-base bg-header pl-9 pr-3 min-[900px]:pr-16 text-[13px] text-on-surface placeholder:text-ink-muted transition-colors hover:border-outline focus:border-sidebar-accent focus:outline-none focus:ring-[3px] focus:ring-sidebar-active"
          />
          <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-[6px] border border-border-base bg-header px-1.5 py-0.5 font-sans text-[11px] font-semibold leading-none text-ink-muted min-[900px]:block">
            Ctrl K
          </kbd>
        </div>
        {mobileOpen && (
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false)
              setOpen(false)
              setQuery('')
            }}
            aria-label="Close search"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container min-[900px]:hidden"
          >
            <X size={18} />
          </button>
        )}
        {open && (
          <ul
            id="global-search-results"
            role="listbox"
            className="menu-pop [--origin:top] absolute left-3 right-3 top-full z-20 mt-2 max-h-[60vh] min-[900px]:left-0 min-[900px]:right-0 min-[900px]:max-h-80 overflow-y-auto rounded-surface border border-border-base bg-surface-container-lowest py-1 shadow-lg"
          >
            {results.length === 0 ? (
              <li className="px-3 py-3 text-sm text-on-surface-variant">No pages match &ldquo;{query}&rdquo;.</li>
            ) : (
              results.map((item, index) => (
                <li key={item.to} role="option" aria-selected={index === active}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(index)}
                    onClick={() => go(item.to)}
                    className={`flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm ${
                      index === active ? 'bg-primary/10 text-primary' : 'text-on-surface'
                    }`}
                  >
                    <span className="truncate font-medium">{item.label}</span>
                    <span className="shrink-0 text-xs text-on-surface-variant">{item.group}</span>
                  </button>
                </li>
              ))
            )}
          </ul>
        )}
      </div>
    </>
  )
}

export default GlobalSearch
