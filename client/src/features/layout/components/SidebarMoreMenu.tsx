import { itemClass } from '@/features/layout/utils/railItemClass'
import { isEntryActive, type Entry } from '@/features/layout/utils/sidebarNav'
import { MoreHorizontal } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  type KeyboardEvent as ReactKeyboardEvent,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

/** The rail's last slot when pages don't fit: a ⋯ button with a popover listing the rest. */
export const MoreMenu = ({
  entries,
  pathname,
  open,
  setOpen,
  onNavigate,
}: {
  entries: Entry[]
  pathname: string
  open: boolean
  setOpen: (open: boolean) => void
  onNavigate?: () => void
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const [top, setTop] = useState(0)

  const hasActive = entries.some((entry) => isEntryActive(entry, pathname))
  const hasBadge = entries.some((entry) => Boolean(entry.badge))

  // Open to the right, level with the button; if that would run off the bottom, line up the bottoms instead.
  // Offsets are layout pixels relative to the sidebar, so they stay correct under the page zoom.
  useLayoutEffect(() => {
    const button = buttonRef.current
    const menu = menuRef.current
    const aside = button?.offsetParent as HTMLElement | null
    if (!open || !button || !menu || !aside) return
    const buttonTop = button.offsetTop
    const fitsBelow = buttonTop + menu.offsetHeight <= aside.clientHeight
    setTop(fitsBelow ? buttonTop : Math.max(0, buttonTop + button.offsetHeight - menu.offsetHeight))
  }, [open, entries.length])

  useEffect(() => {
    if (!open) return
    menuRef.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus()
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node
      if (!menuRef.current?.contains(target) && !buttonRef.current?.contains(target)) setOpen(false)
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
  }, [open, setOpen])

  const onMenuKeyDown = useCallback((event: ReactKeyboardEvent) => {
    const rows = Array.from(menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])
    const current = rows.indexOf(document.activeElement as HTMLElement)
    const move = (index: number) => {
      event.preventDefault()
      rows[(index + rows.length) % rows.length]?.focus()
    }
    if (event.key === 'ArrowDown') move(current + 1)
    else if (event.key === 'ArrowUp') move(current - 1)
    else if (event.key === 'Home') move(0)
    else if (event.key === 'End') move(rows.length - 1)
  }, [])

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="More pages"
        aria-haspopup="menu"
        aria-expanded={open}
        className={itemClass(hasActive || open)}
      >
        <MoreHorizontal size={20} strokeWidth={1.8} className="shrink-0" />
        <span className="truncate md:pointer-events-none md:absolute md:left-full md:z-50 md:ml-2 md:whitespace-nowrap md:rounded-full md:bg-ink md:px-3 md:py-1.5 md:text-xs md:font-medium md:text-on-accent md:opacity-0 md:shadow-md md:transition-opacity md:duration-100 md:group-hover:opacity-100 md:group-hover:delay-300 md:group-focus-visible:opacity-100">
          More pages
        </span>
        {hasBadge && (
          <span
            aria-label="Unread in more pages"
            className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-danger-dot"
          />
        )}
      </button>
      {open && (
        <div
          ref={menuRef}
          role="menu"
          aria-label="More pages"
          onKeyDown={onMenuKeyDown}
          style={{ top }}
          className="menu-pop [--origin:left] absolute left-full z-50 ml-2 max-h-full min-w-[200px] overflow-y-auto rounded-[14px] border border-border-soft bg-surface-container-lowest p-1.5 shadow-[0_8px_24px_rgba(20,22,26,0.10)]"
        >
          {entries.map((entry, index) => {
            const active = isEntryActive(entry, pathname)
            return (
              <div key={entry.key}>
                {index > 0 && entry.section !== entries[index - 1].section && (
                  <div role="separator" className="mx-1 my-1.5 h-px bg-border-soft" />
                )}
                <Link
                  to={entry.to}
                  role="menuitem"
                  onClick={() => {
                    setOpen(false)
                    onNavigate?.()
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`menu-row flex h-10 items-center gap-2.5 rounded-[10px] px-2.5 text-sm font-medium ${
                    active ? 'bg-sidebar-active text-sidebar-accent' : 'text-on-surface hover:bg-page'
                  }`}
                >
                  <entry.icon size={18} strokeWidth={1.8} className={`shrink-0 ${active ? '' : 'text-ink-3'}`} />
                  <span className="min-w-0 flex-1 truncate">{entry.label}</span>
                  {entry.badge ? (
                    <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-danger-dot px-1 text-[10px] font-semibold leading-none text-on-accent">
                      {entry.badge > 99 ? '99+' : entry.badge}
                    </span>
                  ) : null}
                </Link>
              </div>
            )
          })}
        </div>
      )}
    </>
  )
}
