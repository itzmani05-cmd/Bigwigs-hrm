import { useQuery } from '@tanstack/react-query'
import { Activity, CircleHelp, Menu, Moon, Plus, Sun } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '@/shared/context/AuthContext'
import { api } from '@/shared/api/client'
import { usePendingApprovals } from '@/features/leave/api/pendingApprovals'
import { useTheme } from '@/shared/utils/theme'
import type { Employee, PaginatedResult } from '@/shared/types/api'
import NotificationBell from '@/features/notifications/components/NotificationBell'
import Brand from '@/shared/components/ui/Brand'
import AccountMenu from './AccountMenu'
import GlobalSearch from './GlobalSearch'
import StickyNotesPopover from './StickyNotesPopover'

const iconButton =
  'app-icon-btn relative flex h-10 w-10 items-center justify-center rounded-full border border-border-base bg-header text-on-surface transition-colors hover:bg-page active:scale-95 focus-visible:border-sidebar-accent focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-sidebar-active'

/**
 * The full-width header: brand, page search, one fixed set of actions on every page,
 * then notifications, help and the account menu.
 */
const TopBar = ({ onMenuClick, scrolled = false }: { onMenuClick?: () => void; scrolled?: boolean }) => {
  const { hasPermission } = useAuth()
  const { theme, toggle } = useTheme()
  const canApprove = hasPermission('leave-requests:approve')
  const pending = usePendingApprovals()
  const approvals = pending.data?.length ?? 0
  const canCount = hasPermission('employees:read')
  // Only the headcount is needed, so ask for one row and read the total.
  const { data: activeCount } = useQuery({
    queryKey: ['employees', 'active-count'],
    queryFn: async () =>
      (await api.get<PaginatedResult<Employee>>('/employees', { params: { limit: 1, employmentStatus: 'ACTIVE' } }))
        .data.total,
    enabled: canCount,
    staleTime: 5 * 60 * 1000,
  })

  return (
    <header
      className={`app-header sticky top-0 z-10 flex min-h-[72px] shrink-0 items-center justify-between gap-2.5 border-b bg-header px-4 py-2 transition-colors sm:px-6 md:px-6 ${scrolled ? 'border-sidebar-border' : 'border-transparent'}`}
    >
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-base text-on-surface transition-colors hover:bg-page focus-visible:border-sidebar-accent focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-sidebar-active md:hidden"
          aria-label="Open navigation"
        >
          <Menu size={20} strokeWidth={1.8} />
        </button>
        <Link to="/dashboard" aria-label="Bigwigs WorkOS home" className="app-brand-link min-w-0 rounded-control">
          <Brand fullLogo />
        </Link>
      </div>

      <div className="flex min-w-0 flex-1 items-center justify-end gap-2.5">
        <div className="app-header-search flex min-w-0 flex-1 justify-center">
          <GlobalSearch />
        </div>
        {canApprove && (
          <Link
            to="/leave/approvals"
            aria-label={`Tracking ${activeCount ?? 0}, ${approvals} pending ${approvals === 1 ? 'approval' : 'approvals'}`}
            title={`Tracking ${activeCount ?? 0} · ${approvals} ${approvals === 1 ? 'approval' : 'approvals'}`}
            className="hidden h-10 items-center gap-2 whitespace-nowrap rounded-full border border-border-base bg-header py-0 pl-1 pr-2 text-[13px] tabular-nums transition-colors hover:bg-subtle focus-visible:border-sidebar-accent focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-sidebar-active md:flex min-[1100px]:pr-3.5"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sidebar-active text-accent">
              <Activity size={16} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="app-tracking-text hidden items-baseline gap-1.5 min-[1100px]:flex">
              {canCount && activeCount !== undefined && (
                <span className="font-medium text-on-surface">Tracking {activeCount}</span>
              )}
              {approvals > 0 ? (
                <span className="font-semibold text-accent">
                  · {approvals} {approvals === 1 ? 'approval' : 'approvals'}
                </span>
              ) : (
                <span className="font-medium text-ink-muted">· All caught up</span>
              )}
            </span>
          </Link>
        )}
        {hasPermission('employees:create') && (
          <Link
            to="/employees/new"
            aria-label="Add employee"
            className="flex h-10 w-10 items-center justify-center gap-2 rounded-full bg-accent text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-sidebar-active sm:w-auto sm:px-[18px]"
          >
            <Plus size={16} strokeWidth={2.2} aria-hidden="true" />
            <span className="hidden sm:inline">Add employee</span>
          </Link>
        )}
        <StickyNotesPopover />
        <button
          type="button"
          onClick={toggle}
          className={iconButton}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
        >
          {theme === 'dark' ? <Sun size={18} strokeWidth={1.8} /> : <Moon size={18} strokeWidth={1.8} />}
        </button>
        <span aria-hidden="true" className="app-header-rule hidden sm:block" />
        <NotificationBell />
        {hasPermission('policies:read') && (
          <Link
            to="/policies"
            aria-label="Help and company policies"
            title="Help and company policies"
            className={`${iconButton} hidden sm:flex`}
          >
            <CircleHelp size={18} strokeWidth={1.8} />
          </Link>
        )}
        <AccountMenu />
      </div>
    </header>
  )
}

export default TopBar
