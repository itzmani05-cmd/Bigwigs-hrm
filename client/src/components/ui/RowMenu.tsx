import { MoreVertical, type LucideIcon } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

interface RowMenuItem {
  label: string
  icon?: LucideIcon
  onSelect: () => void
  disabled?: boolean
  /** Render in the danger colour (e.g. Delete). */
  danger?: boolean
  /** Accessible name, when the visible label alone is not specific enough. */
  ariaLabel?: string
}

/** A three-dot button that opens a small action menu. The menu is portalled so table scroll areas don't clip it. */
const RowMenu = ({ items, label = 'Row actions' }: { items: RowMenuItem[]; label?: string }) => {
  const [open, setOpen] = useState(false)
  const [position, setPosition] = useState<{ top: number; right: number } | null>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const toggle = () => {
    if (!open && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect()
      setPosition({ top: rect.bottom + 4, right: window.innerWidth - rect.right })
    }
    setOpen((value) => !value)
  }

  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    const onDown = (event: MouseEvent) => {
      const target = event.target as Node
      if (!buttonRef.current?.contains(target) && !menuRef.current?.contains(target)) close()
    }
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && close()
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', close)
    window.addEventListener('scroll', close, true)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', close)
      window.removeEventListener('scroll', close, true)
    }
  }, [open])

  return (
    <div className="inline-block text-left">
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        className="rounded-control p-1.5 text-on-surface-variant transition hover:bg-surface-container-low hover:text-on-surface"
      >
        <MoreVertical size={16} />
      </button>
      {open &&
        position &&
        createPortal(
          <div
            ref={menuRef}
            role="menu"
            style={{ position: 'fixed', top: position.top, right: position.right }}
            className="menu-pop z-50 w-48 rounded-control border border-border-base bg-surface-container-lowest py-1 shadow-lg"
          >
            {items.map((item) => (
              <button
                key={item.label}
                type="button"
                role="menuitem"
                disabled={item.disabled}
                aria-label={item.ariaLabel}
                onClick={() => {
                  setOpen(false)
                  item.onSelect()
                }}
                className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm ${item.danger ? 'text-danger-text hover:bg-danger/10' : 'text-on-surface hover:bg-surface-container-low'} disabled:cursor-not-allowed disabled:opacity-50`}
              >
                {item.icon && <item.icon size={14} aria-hidden="true" />}
                {item.label}
              </button>
            ))}
          </div>,
          document.body,
        )}
    </div>
  )
}

export default RowMenu
