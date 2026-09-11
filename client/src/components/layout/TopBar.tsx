import { Link, useNavigate } from 'react-router-dom'
import logo from '../../assets/logo.png'
import { useAuth } from '../../context/AuthContext'

const TopBar = () => {
  const { profile, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login', { replace: true })
  }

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
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-1.5">
          <img src={logo} alt="Bigwigs WorkOS" title="Bigwigs WorkOS" className="h-8 w-auto object-contain" />
          <h1 className="hidden text-section-heading text-on-surface sm:block">Bigwigs Workos</h1>
        </div>

        
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden items-center md:flex">
          <span className="material-symbols-outlined pointer-events-none absolute left-3 text-[18px] text-on-surface-variant">
            search
          </span>
          <input
            type="text"
            placeholder="Search for anything..."
            className="w-64 rounded-lg border border-border-base bg-bg-subtle py-1.5 pl-9 pr-4 text-body text-on-surface placeholder-on-surface-variant transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-xl text-on-surface-variant transition-all hover:bg-surface-container active:scale-95"
          aria-label="Toggle theme"
          title="Toggle theme"
        >
          <span className="material-symbols-outlined">light_mode</span>
        </button>
        <Link
          to="/calendar"
          className="flex h-8 w-8 items-center justify-center rounded-xl text-on-surface-variant transition-all hover:bg-surface-container active:scale-95"
          aria-label="Calendar"
          title="Calendar"
        >
          <span className="material-symbols-outlined">calendar_month</span>
        </Link>
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-xl text-on-surface-variant transition-all hover:bg-surface-container active:scale-95"
          aria-label="Reminders"
          title="Reminders"
        >
          <span className="material-symbols-outlined">alarm</span>
        </button>
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-xl text-on-surface-variant transition-all hover:bg-surface-container active:scale-95"
          aria-label="Sticky notes"
          title="Sticky notes"
        >
          <span className="material-symbols-outlined">sticky_note_2</span>
        </button>
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-xl text-on-surface-variant transition-all hover:bg-surface-container active:scale-95"
          aria-label="Notifications"
          title="Notifications"
        >
          <span className="material-symbols-outlined">notifications</span>
        </button>
        <div
          className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-border-base bg-primary-container text-xs font-bold text-on-primary"
          title={profile?.user.fullName ?? profile?.user.email}
        >
          {initials}
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="rounded-lg p-2 text-on-surface-variant hover:bg-surface-container-low md:hidden"
          aria-label="Log out"
          title="Log out"
        >
          <span className="material-symbols-outlined text-[20px]">logout</span>
        </button>
      </div>
    </header>
  )
}

export default TopBar
