import { Activity, Calendar, ListChecks, Menu, Moon, Search, Sun } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { employeePhotoSrc } from '../../lib/employeePhoto'
import AvatarPhoto from '../ui/AvatarPhoto'
import { initialsOf, profileName } from '../../lib/profileName'
import { useTheme } from '../../lib/theme'
import StickyNotesPopover from './StickyNotesPopover'

const iconButton =
  'flex h-8 w-8 items-center justify-center rounded-surface text-on-surface-variant transition-all hover:bg-surface-container active:scale-95'

/**
 * One fixed set of actions on every page. Roles and Audit Flags live in the
 * sidebar now, so the bar no longer changes between the dashboard and other pages.
 */
const TopBar = ({ onMenuClick }: { onMenuClick?: () => void }) => {
  const { profile, hasPermission } = useAuth()
  const { theme, toggle } = useTheme()
  const name = profileName(profile)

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
      </div>

      <div className="hidden min-w-0 flex-1 justify-center px-4 md:flex">
        <div className="flex w-full max-w-sm items-center gap-2 rounded-full border border-border-base bg-surface-container-low px-4 py-2 transition-colors focus-within:border-primary focus-within:bg-surface-container-lowest">
          <Search size={16} strokeWidth={1.5} className="shrink-0 text-on-surface-variant" />
          <input
            type="text"
            placeholder="Search for anything..."
            className="w-full bg-transparent text-sm text-on-surface placeholder-on-surface-variant focus:outline-none"
          />
        </div>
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
        <Link to="/calendar" className={`${iconButton} hidden sm:flex`} aria-label="Holidays & events" title="Holidays & events">
          <Calendar size={18} strokeWidth={1.75} />
        </Link>
        <StickyNotesPopover />
        <Link
          to="/settings"
          className="relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary text-xs font-bold text-on-primary"
          title={name}
          aria-label={`${name} — profile`}
        >
          {initialsOf(name)}
          <AvatarPhoto src={employeePhotoSrc(profile?.employeeId, profile?.profilePhotoUrl)} />
        </Link>
      </div>
    </header>
  )
}

export default TopBar
