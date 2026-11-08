import { Activity, Calendar, ChevronDown, ListChecks, LogOut, Menu, Moon, Search, Sun, UserCircle2, UserMinus } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { employeePhotoSrc } from '../../lib/employeePhoto'
import AvatarPhoto from '../ui/AvatarPhoto'
import { initialsOf, profileName } from '../../lib/profileName'
import { useTheme } from '../../lib/theme'
import Breadcrumbs from './Breadcrumbs'
import CommandPalette from './CommandPalette'
import StickyNotesPopover from './StickyNotesPopover'

const iconButton =
  'flex h-8 w-8 items-center justify-center rounded-surface text-on-surface-variant transition-all hover:bg-surface-container active:scale-95'

/**
 * One fixed set of actions on every page. Roles and Audit Flags live in the
 * sidebar now, so the bar no longer changes between the dashboard and other pages.
 */
const TopBar = ({ onMenuClick }: { onMenuClick?: () => void }) => {
  const { profile, hasPermission, logout } = useAuth()
  const { theme, toggle } = useTheme()
  const navigate = useNavigate()
  const name = profileName(profile)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const [paletteOpen, setPaletteOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((open) => !open)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onPointerDown = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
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
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border-base bg-header px-4 shadow-[0_1px_3px_rgb(15_23_42/0.06)] md:px-margin-page">
      <div className="flex items-center gap-3 md:gap-6">
        <button
          type="button"
          onClick={onMenuClick}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control text-on-surface-variant transition-all hover:bg-surface-container active:scale-95 md:hidden"
          aria-label="Open navigation"
          title="Open navigation"
        >
          <Menu size={20} strokeWidth={1.75} />
        </button>
        <Breadcrumbs />
      </div>

      <div className="hidden min-w-0 flex-1 justify-center px-4 md:flex">
        <button
          type="button"
          onClick={() => setPaletteOpen(true)}
          aria-label="Search pages"
          className="flex w-full max-w-sm items-center gap-2 rounded-full border border-border-base bg-surface-container-low px-4 py-2 text-left text-sm text-on-surface-variant transition-colors hover:border-outline-variant hover:bg-surface-container-lowest"
        >
          <Search size={16} strokeWidth={1.5} className="shrink-0" />
          <span className="flex-1 truncate">Search pages...</span>
          <kbd className="rounded-control border border-border-base bg-surface-container-lowest px-1.5 py-0.5 text-[10px] font-semibold text-on-surface-variant">Ctrl K</kbd>
        </button>
      </div>

      <div className="flex items-center gap-2 md:gap-3">
        <button
          type="button"
          onClick={toggle}
          className={iconButton}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
        >
          {theme === 'dark' ? <Sun size={18} strokeWidth={1.75} /> : <Moon size={18} strokeWidth={1.75} />}
        </button>
        {hasPermission('activity:read-all') && (
          <Link to="/activity" className={iconButton} aria-label="Activity" title="Activity">
            <Activity size={18} strokeWidth={1.75} />
          </Link>
        )}
        {hasPermission('checklists:manage') && (
          <Link to="/checklist-templates" className={iconButton} aria-label="Checklists" title="Checklists">
            <ListChecks size={18} strokeWidth={1.75} />
          </Link>
        )}
        {profile?.employeeId && !hasPermission('roles:create') && hasPermission('exit:submit') && (
          <Link to="/exit" className={iconButton} aria-label="Resignation" title="Resignation">
            <UserMinus size={18} strokeWidth={1.75} />
          </Link>
        )}
        <Link to="/calendar" className={iconButton} aria-label="Holidays & events" title="Holidays & events">
          <Calendar size={18} strokeWidth={1.75} />
        </Link>
        <StickyNotesPopover />
        <div ref={menuRef} className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            aria-label={`${name} — account menu`}
            title={name}
            className="flex items-center gap-1 rounded-full p-0.5 pr-1.5 transition-colors hover:bg-surface-container"
          >
            <span className="relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary text-xs font-bold text-on-primary">
              {initialsOf(name)}
              <AvatarPhoto src={employeePhotoSrc(profile?.employeeId, profile?.profilePhotoUrl)} />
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
              className="absolute right-0 top-full z-20 mt-2 w-48 overflow-hidden rounded-surface border border-border-base bg-surface-container-lowest py-1 shadow-lg"
            >
              <p className="truncate border-b border-border-base px-3 py-2 text-xs text-on-surface-variant">{name}</p>
              {profile?.employeeId && (
                <Link
                  to="/settings"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 text-sm text-on-surface hover:bg-surface-container"
                >
                  <UserCircle2 size={16} strokeWidth={1.75} />
                  Profile
                </Link>
              )}
              <button
                type="button"
                role="menuitem"
                onClick={handleLogout}
                className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-on-surface hover:bg-surface-container"
              >
                <LogOut size={16} strokeWidth={1.75} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </header>
  )
}

export default TopBar
