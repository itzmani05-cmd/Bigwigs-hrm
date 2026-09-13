import { AlarmClock, Bell, Calendar, Menu, Search, StickyNote, Sun } from 'lucide-react'
import { Link } from 'react-router-dom'
import logo from '../../assets/logo.png'
import { useAuth } from '../../context/AuthContext'

const TopBar = ({ onMenuClick }: { onMenuClick?: () => void }) => {
  const { profile, hasPermission } = useAuth()

  const initials = profile?.user.fullName
    ? profile.user.fullName
        .split(' ')
        .map((part) => part[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : (profile?.user.email.slice(0, 2).toUpperCase() ?? '??')

  return (
    <header className="sticky top-0 z-10 flex h-14 items-center justify-between gap-4 border-b border-border-base bg-surface px-4 md:px-margin-page">
      <div className="flex items-center gap-3 md:gap-6">
        <button
          type="button"
          onClick={onMenuClick}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-on-surface-variant transition-all hover:bg-surface-container active:scale-95 md:hidden"
          aria-label="Open navigation"
          title="Open navigation"
        >
          <Menu size={20} strokeWidth={1.75} />
        </button>
        <div className="flex items-center gap-1.5">
          <img src={logo} alt="Bigwigs WorkOS" title="Bigwigs WorkOS" className="h-8 w-auto object-contain" />
          <h1 className="hidden text-section-heading text-on-surface sm:block">Bigwigs Workos</h1>
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <div className="relative hidden items-center md:flex">
          <Search
            size={16}
            strokeWidth={1.75}
            className="pointer-events-none absolute left-3 text-on-surface-variant"
          />
          <input
            type="text"
            placeholder="Search for anything..."
            className="w-64 rounded-lg border border-border-base bg-bg-subtle py-1.5 pl-9 pr-4 text-body text-on-surface placeholder-on-surface-variant transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <button
          type="button"
          className="hidden h-8 w-8 items-center justify-center rounded-xl text-on-surface-variant transition-all hover:bg-surface-container active:scale-95 sm:flex"
          aria-label="Toggle theme"
          title="Toggle theme"
        >
          <Sun size={18} strokeWidth={1.75} />
        </button>
        {hasPermission('calendar:read') && (
          <Link
            to="/calendar"
            className="hidden h-8 w-8 items-center justify-center rounded-xl text-on-surface-variant transition-all hover:bg-surface-container active:scale-95 sm:flex"
            aria-label="Calendar"
            title="Calendar"
          >
            <Calendar size={18} strokeWidth={1.75} />
          </Link>
        )}
        <button
          type="button"
          className="hidden h-8 w-8 items-center justify-center rounded-xl text-on-surface-variant transition-all hover:bg-surface-container active:scale-95 sm:flex"
          aria-label="Reminders"
          title="Reminders"
        >
          <AlarmClock size={18} strokeWidth={1.75} />
        </button>
        <button
          type="button"
          className="hidden h-8 w-8 items-center justify-center rounded-xl text-on-surface-variant transition-all hover:bg-surface-container active:scale-95 sm:flex"
          aria-label="Sticky notes"
          title="Sticky notes"
        >
          <StickyNote size={18} strokeWidth={1.75} />
        </button>
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-xl text-on-surface-variant transition-all hover:bg-surface-container active:scale-95"
          aria-label="Notifications"
          title="Notifications"
        >
          <Bell size={18} strokeWidth={1.75} />
        </button>
        <div
          className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border-base bg-primary-container text-xs font-bold text-on-primary"
          title={profile?.user.fullName ?? profile?.user.email}
        >
          {initials}
        </div>
      </div>
    </header>
  )
}

export default TopBar
