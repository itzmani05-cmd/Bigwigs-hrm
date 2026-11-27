import { MoreVertical } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ACTION_LABEL } from '@/features/assets/utils/assetActions'
import type { AssetAction } from '@/features/assets/types'

interface AssetRowActionsMenuProps {
  actions: AssetAction[]
  onView: () => void
  onAction: (action: AssetAction) => void
}

const AssetRowActionsMenu = ({ actions, onView, onAction }: AssetRowActionsMenuProps) => {
  const [open, setOpen] = useState(false)
  const [position, setPosition] = useState<{ top: number; right: number } | null>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  // The menu is rendered in a portal: inside the table's scroll container it would be clipped.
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
    const onClickOutside = (event: MouseEvent) => {
      const target = event.target as Node
      if (!buttonRef.current?.contains(target) && !menuRef.current?.contains(target)) close()
    }
    document.addEventListener('mousedown', onClickOutside)
    window.addEventListener('resize', close)
    window.addEventListener('scroll', close, true)
    return () => {
      document.removeEventListener('mousedown', onClickOutside)
      window.removeEventListener('resize', close)
      window.removeEventListener('scroll', close, true)
    }
  }, [open])

  const pick = (handler: () => void) => () => {
    setOpen(false)
    handler()
  }

  return (
    <div className="inline-block text-left">
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        className="rounded-control p-1.5 text-on-surface-variant transition hover:bg-surface-container-low hover:text-on-surface"
        aria-label="Row actions"
      >
        <MoreVertical size={16} />
      </button>
      {open &&
        position &&
        createPortal(
          <div
            ref={menuRef}
            style={{ position: 'fixed', top: position.top, right: position.right }}
            className="z-50 w-48 rounded-control border border-border-base bg-surface-container-lowest py-1 shadow-lg"
          >
            <button
              type="button"
              onClick={pick(onView)}
              className="block w-full px-3 py-2 text-left text-sm text-on-surface hover:bg-surface-container-low"
            >
              View details
            </button>
            {actions.map((action) => (
              <button
                key={action}
                type="button"
                onClick={pick(() => onAction(action))}
                className={`block w-full px-3 py-2 text-left text-sm ${
                  action === 'retire'
                    ? 'text-danger-text hover:bg-danger/10'
                    : 'text-on-surface hover:bg-surface-container-low'
                }`}
              >
                {ACTION_LABEL[action]}
              </button>
            ))}
          </div>,
          document.body,
        )}
    </div>
  )
}

export default AssetRowActionsMenu
