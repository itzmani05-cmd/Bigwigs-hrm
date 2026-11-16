import { ChevronDown, LogOut, Menu, Moon, Sun, UserCircle2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { employeePhotoSrc } from '../../lib/employeePhoto'
import AvatarPhoto from '../ui/AvatarPhoto'
import { initialsOf, profileName } from '../../lib/profileName'
import { useTheme } from '../../lib/theme'
import NotificationBell from '../notifications/NotificationBell'
import Breadcrumbs from './Breadcrumbs'
import GlobalSearch from './GlobalSearch'
import StickyNotesPopover from './StickyNotesPopover'

const iconButton =
  'flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant transition-all sm:h-9 sm:w-9 hover:bg-primary/10 hover:text-primary active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40'

/**
 * One fixed set of actions on every page. Roles and Audit Flags live in the
 * sidebar now, so the bar no longer changes between the dashboard and other pages.
 */
const TopBar = ({ onMenuClick }: { onMenuClick?: () => void }) => {
  const { profile, logout } = useAuth()
  const { theme, toggle } = useTheme()
  const navigate = useNavigate()
  const name = profileName(profile)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    const onPointerDown = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const handleLogout = async () => {
    setMenuOpen(false)
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between gap-2 border-b border-border-base bg-header/85 px-3 sm:gap-4 sm:px-4 shadow-[0_1px_8px_rgb(15_23_42/0.04)] backdrop-blur-md supports-[backdrop-filter]:bg-header/75 md:px-margin-page">
      <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3 md:flex-none md:gap-6">
        <button
          type="button"
          onClick={onMenuClick}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control text-on-surface-variant transition-all hover:bg-surface-container active:scale-95 md:hidden"
          aria-label="Open navigation"
          title="Open navigation"
        >
          <Menu size={20} strokeWidth={1.75} />
        </button>
        <Breadcrumbs />
      </div>

      <div className="flex shrink-0 justify-end md:min-w-0 md:flex-1 md:justify-center">
        <GlobalSearch />
      </div>

      <div className="flex shrink-0 items-center gap-0.5 sm:gap-2 md:gap-3">
        <button
          type="button"
          onClick={toggle}
          className={iconButton}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
        >
          {theme === 'dark' ? <Sun size={18} strokeWidth={1.75} /> : <Moon size={18} strokeWidth={1.75} />}
        </button>
        <StickyNotesPopover />
        <NotificationBell />
        <span aria-hidden="true" className="mx-1 hidden h-6 w-px bg-border-base sm:block" />
        <div ref={menuRef} className="relative">
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            aria-label={`${name} — account menu`}
            title={name}
            className="flex items-center gap-1 rounded-full p-0.5 pr-1 transition-colors sm:gap-2 sm:pr-2 hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary text-xs font-bold text-on-primary ring-2 ring-border-base">
              {initialsOf(name)}
              <AvatarPhoto src={employeePhotoSrc(profile?.employeeId, profile?.profilePhotoUrl)} />
            </span>
            <span aria-hidden="true" className="hidden max-w-[10rem] truncate text-sm font-medium text-on-surface lg:block">
              {name}
            </span>
            <ChevronDown
              size={16}
              strokeWidth={1.75}
              className={`text-on-surface-variant transition-transform ${menuOpen ? 'rotate-180' : ''}`}
            />
          </button>
          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 top-full z-20 mt-2 w-56 max-w-[calc(100vw-1.5rem)] overflow-hidden rounded-surface border border-border-base bg-surface-container-lowest py-1 shadow-lg"
            >
              <div className="border-b border-border-base px-3 py-2">
                <p className="text-[11px] uppercase tracking-wide text-on-surface-variant">Signed in as</p>
                <p className="truncate text-sm font-medium text-on-surface">{name}</p>
              </div>
              {profile?.employeeId && (
                <Link
                  to="/settings"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 text-sm text-on-surface hover:bg-surface-container focus-visible:bg-surface-container focus-visible:outline-none"
                >
                  <UserCircle2 size={16} strokeWidth={1.75} />
                  Profile
                </Link>
              )}
              <button
                type="button"
                role="menuitem"
                onClick={handleLogout}
                className="flex w-full items-center gap-2 border-t border-border-base px-3 py-2 text-left text-sm text-danger-text hover:bg-surface-container"
              >
                <LogOut size={16} strokeWidth={1.75} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default TopBar
