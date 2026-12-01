import AvatarPhoto from '@/shared/components/ui/AvatarPhoto'
import { useAuth } from '@/shared/context/AuthContext'
import { canUseProfileSettings } from '@/shared/utils/access'
import { employeePhotoSrc } from '@/shared/utils/employeePhoto'
import { initialsOf, profileName } from '@/shared/utils/profileName'
import { ChevronDown, LogOut, UserCircle2 } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { type KeyboardEvent as ReactKeyboardEvent, useEffect, useRef, useState } from 'react'

/** Avatar, name and role at the right of the header: click for Profile and Logout. */
const AccountMenu = () => {
  const { profile, logout } = useAuth()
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

  if (!profile) return null
  const name = profileName(profile)
  const role = profile.roles?.[0]

  const onMenuKeyDown = (event: ReactKeyboardEvent) => {
    const rows = Array.from(wrapRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])
    const current = rows.indexOf(document.activeElement as HTMLElement)
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const next = current + (event.key === 'ArrowDown' ? 1 : -1)
      rows[(next + rows.length) % rows.length]?.focus()
    }
  }

  const handleLogout = async () => {
    setOpen(false)
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <div ref={wrapRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={`${name} — account menu`}
        aria-haspopup="menu"
        aria-expanded={open}
        className="app-account flex items-center gap-2.5 rounded-control p-1 text-left"
      >
        <span
          title={name}
          className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-accent text-xs font-semibold text-on-accent"
        >
          {initialsOf(name)}
          <AvatarPhoto src={employeePhotoSrc(profile.employeeId, profile.profilePhotoUrl)} />
        </span>
        <span className="app-account-text hidden min-w-0 leading-tight">
          <span className="block max-w-40 truncate text-[13px] font-semibold text-on-surface">{name}</span>
          {role && <span className="block max-w-40 truncate text-xs text-ink-muted">{role}</span>}
        </span>
        <ChevronDown size={15} className="app-account-text hidden shrink-0 text-ink-muted" aria-hidden="true" />
      </button>
      {open && (
        <div
          role="menu"
          aria-label="Account"
          onKeyDown={onMenuKeyDown}
          className="ui-dropdown menu-pop absolute right-0 top-full z-30 mt-2 min-w-[190px] border border-border-soft bg-surface-container-lowest p-1.5 shadow-lg"
        >
          {profile.employeeId && canUseProfileSettings(profile) && (
            <Link
              to="/settings"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="menu-row flex h-10 items-center gap-2.5 rounded-[10px] px-2.5 text-sm font-medium text-on-surface hover:bg-page"
            >
              <UserCircle2 size={18} strokeWidth={1.8} className="shrink-0 text-ink-3" />
              Profile
            </Link>
          )}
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

export default AccountMenu
