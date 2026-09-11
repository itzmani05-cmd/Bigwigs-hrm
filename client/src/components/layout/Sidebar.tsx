import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

interface NavItem {
  to: string
  label: string
  icon: string
  show?: boolean
}

const Sidebar = () => {
  const { logout, hasPermission } = useAuth()
  const navigate = useNavigate()

  const navItems: NavItem[] = [
    { to: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
    {
      to: '/attendance',
      label: 'Attendance',
      icon: 'fingerprint',
      show: hasPermission('attendance:read'),
    },
    {
      to: '/employees',
      label: 'People',
      icon: 'group',
      show: hasPermission('employees:read'),
    },
    {
      to: '/projects',
      label: 'Projects',
      icon: 'folder_managed',
      show: hasPermission('projects:read'),
    },
    { to: '/leave', label: 'Leave', icon: 'event_available' },
    {
      to: '/calendar',
      label: 'Calendar',
      icon: 'calendar_month',
      // "roles:create" is granted only via the Super Admin role's wildcard permission
      // set (see server/prisma/seed.ts rolePermissionMap) — every other seeded role
      // (Admin, HR, Project Manager, Employee) explicitly omits it, so it's a reliable
      // Super-Admin-only check without a dedicated role field on the profile.
      show: hasPermission('roles:create'),
    },
    {
      to: '/roles',
      label: 'Roles',
      icon: 'shield_person',
      // Same reasoning as Calendar above — "roles:read" is only seeded onto Super Admin.
      show: hasPermission('roles:read'),
    },
    { to: '/settings', label: 'Settings', icon: 'settings' },
  ]

  const visibleItems = navItems.filter((item) => item.show !== false)

  const handleLogout = async () => {
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <aside className="hidden h-full w-sidebar-expanded shrink-0 flex-col border-r border-border-base bg-surface py-2 md:flex">
      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-2">
        {visibleItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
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
                <span className={`material-symbols-outlined text-[20px] ${isActive ? 'icon-fill' : ''}`}>
                  {item.icon}
                </span>
                {item.label}
              </>
            )}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto flex flex-col gap-1 border-t border-border-base px-2 pt-4">
        <NavLink
          to="/settings"
          className="flex items-center gap-3 rounded px-4 py-2 text-caption text-on-surface-variant transition-colors duration-200 ease-in-out hover:bg-surface-container-high hover:text-on-surface"
        >
          <span className="material-symbols-outlined text-[20px]">account_circle</span>
          Profile
        </NavLink>
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-3 rounded px-4 py-2 text-left text-caption text-on-surface-variant transition-colors duration-200 ease-in-out hover:bg-surface-container-high hover:text-on-surface"
        >
          <span className="material-symbols-outlined text-[20px]">logout</span>
          Logout
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
