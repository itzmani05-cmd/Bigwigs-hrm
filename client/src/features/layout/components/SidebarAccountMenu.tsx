import ReduceAnimationsSwitch from '@/shared/components/anim/ReduceAnimationsSwitch'
import AvatarPhoto from '@/shared/components/ui/AvatarPhoto'
import { useAuth } from '@/shared/context/AuthContext'
import { canUseProfileSettings } from '@/shared/utils/access'
import { employeePhotoSrc } from '@/shared/utils/employeePhoto'
import { initialsOf } from '@/shared/utils/profileName'
import { LogOut, UserCircle2 } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { type KeyboardEvent as ReactKeyboardEvent, useEffect, useRef, useState } from 'react'

/** The avatar at the foot of the rail: click it for Profile and Logout. */
export const AccountMenu = ({
  name,
  profile,
  size,
  onNavigate,
}: {
  name: string
  profile: NonNullable<ReturnType<typeof useAuth>['profile']>
  size: number
  onNavigate?: () => void
}) => {
  const { logout } = useAuth()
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

  const onMenuKeyDown = (event: ReactKeyboardEvent) => {
    const rows = Array.from(
      wrapRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"], [role="menuitemcheckbox"]') ?? [],
    )
    const current = rows.indexOf(document.activeElement as HTMLElement)
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const next = current + (event.key === 'ArrowDown' ? 1 : -1)
      rows[(next + rows.length) % rows.length]?.focus()
    }
  }

  const handleLogout = async () => {
    setOpen(false)
    onNavigate?.()
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <div ref={wrapRef} className="relative flex items-center justify-center md:pt-1">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={`${name} — account menu`}
        aria-haspopup="menu"
        aria-expanded={open}
        className="rail-item group flex w-full items-center gap-3 rounded-full px-3 text-left md:w-auto md:p-0"
      >
        <Avatar name={name} profile={profile} size={size} />
        <span className="truncate text-sm font-medium text-sidebar-text-strong md:hidden">{name}</span>
      </button>
      {open && (
        <div
          role="menu"
          aria-label="Account"
          onKeyDown={onMenuKeyDown}
          className="menu-pop absolute bottom-full left-3 z-50 mb-2 min-w-[180px] [--origin:bottom_left] rounded-[14px] border border-border-soft bg-surface-container-lowest p-1.5 shadow-[0_8px_24px_rgba(20,22,26,0.10)] md:bottom-0 md:left-full md:mb-0 md:ml-2"
        >
          {profile.employeeId && canUseProfileSettings(profile) && (
            <Link
              to="/settings"
              role="menuitem"
              onClick={() => {
                setOpen(false)
                onNavigate?.()
              }}
              className="menu-row flex h-10 items-center gap-2.5 rounded-[10px] px-2.5 text-sm font-medium text-on-surface hover:bg-page"
            >
              <UserCircle2 size={18} strokeWidth={1.8} className="shrink-0 text-ink-3" />
              Profile
            </Link>
          )}
          <ReduceAnimationsSwitch variant="menu" />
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

const Avatar = ({
  name,
  profile,
  size,
}: {
  name: string
  profile: ReturnType<typeof useAuth>['profile']
  size: number
}) => (
  <span
    title={name}
    style={{ width: size, height: size }}
    className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-accent text-xs font-semibold text-on-accent"
  >
    {initialsOf(name)}
    <AvatarPhoto src={employeePhotoSrc(profile?.employeeId, profile?.profilePhotoUrl)} />
  </span>
)
