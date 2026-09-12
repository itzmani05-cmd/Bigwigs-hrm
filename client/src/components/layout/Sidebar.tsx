import {
  CalendarCheck2,
  CalendarDays,
  ClipboardCheck,
  Fingerprint,
  Flag,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Settings,
  ShieldCheck,
  UserCircle2,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

interface NavItem {
  to: string
  label: string
  icon: LucideIcon
  show?: boolean
}

const Sidebar = ({ mobileOpen = false, onClose }: { mobileOpen?: boolean; onClose?: () => void }) => {
  const { logout, hasPermission } = useAuth()
  const navigate = useNavigate()

  const navItems: NavItem[] = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    {
      to: '/attendance',
      label: 'Attendance',
      icon: Fingerprint,
      show: hasPermission('attendance:read'),
    },
    {
      to: '/attendance/team',
      label: 'Team Attendance',
      icon: ClipboardCheck,
      show: hasPermission('attendance:read-all'),
    },
    {
      to: '/employees',
      label: 'People',
      icon: Users,
      show: hasPermission('employees:read'),
    },
    {
      to: '/projects',
      label: 'Projects',
      icon: FolderKanban,
      show: hasPermission('projects:read'),
    },
    { to: '/leave', label: 'Leave', icon: CalendarCheck2 },
    {
      to: '/calendar',
      label: 'Calendar',
      icon: CalendarDays,
      // "roles:create" is granted only via the Super Admin role's wildcard permission
      // set (see server/prisma/seed.ts rolePermissionMap) — every other seeded role
      // (Admin, HR, Project Manager, Employee) explicitly omits it, so it's a reliable
      // Super-Admin-only check without a dedicated role field on the profile.
      show: hasPermission('roles:create'),
    },
    {
      to: '/roles',
      label: 'Roles',
      icon: ShieldCheck,
      // Same reasoning as Calendar above — "roles:read" is only seeded onto Super Admin.
      show: hasPermission('roles:read'),
    },
    {
      to: '/audit-flags',
      label: 'Audit Flags',
      icon: Flag,
      // No dedicated permission exists server-side yet — gated on the same
      // attendance:read-all bypass as Team Attendance until one is added.
      show: hasPermission('attendance:read-all'),
    },
    { to: '/settings', label: 'Settings', icon: Settings },
  ]

  const visibleItems = navItems.filter((item) => item.show !== false)

  const handleLogout = async () => {
    onClose?.()
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-inverse-surface/40 md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 max-w-[80vw] -translate-x-full flex-col border-r border-border-base bg-surface py-2 transition-transform duration-200 ease-in-out md:static md:z-auto md:w-sidebar-expanded md:translate-x-0 md:flex ${
          mobileOpen ? 'translate-x-0' : ''
        }`}
      >
        <div className="flex items-center justify-end px-2 md:hidden">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-on-surface-variant hover:bg-surface-container-high"
          >
            <X size={18} />
          </button>
        </div>
        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-2">
          {visibleItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/attendance'}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 border-l-2 px-4 py-2 text-caption transition-colors duration-200 ease-in-out ${
                  isActive
                    ? 'border-primary bg-surface-container-low text-body-semibold text-primary'
                    : 'border-transparent text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon size={18} strokeWidth={isActive ? 2.25 : 1.75} className="shrink-0" />
                  {item.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-1 border-t border-border-base px-2 pt-4">
          <NavLink
            to="/settings"
            onClick={onClose}
            className="flex items-center gap-3 rounded px-4 py-2 text-caption text-on-surface-variant transition-colors duration-200 ease-in-out hover:bg-surface-container-high hover:text-on-surface"
          >
            <UserCircle2 size={18} strokeWidth={1.75} className="shrink-0" />
            Profile
          </NavLink>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-3 rounded px-4 py-2 text-left text-caption text-on-surface-variant transition-colors duration-200 ease-in-out hover:bg-surface-container-high hover:text-on-surface"
          >
            <LogOut size={18} strokeWidth={1.75} className="shrink-0" />
            Logout
          </button>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
