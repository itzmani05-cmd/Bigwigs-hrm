import { MoreVertical } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ACTION_LABEL } from './assetActions'
import type { AssetAction } from './types'

interface AssetRowActionsMenuProps {
  actions: AssetAction[]
  onView: () => void
  onAction: (action: AssetAction) => void
}

const AssetRowActionsMenu = ({ actions, onView, onAction }: AssetRowActionsMenuProps) => {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [open])

  const pick = (handler: () => void) => () => {
    setOpen(false)
    handler()
  }

  return (
    <div className="relative inline-block text-left" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="rounded-md p-1.5 text-on-surface-variant transition hover:bg-surface-container-low hover:text-on-surface"
        aria-label="Row actions"
      >
        <MoreVertical size={16} />
      </button>
      {open && (
        <div className="absolute right-0 z-10 mt-1 w-48 rounded-lg border border-border-base bg-surface-container-lowest py-1 shadow-lg">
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
                action === 'retire' ? 'text-danger-text hover:bg-danger/10' : 'text-on-surface hover:bg-surface-container-low'
              }`}
            >
              {ACTION_LABEL[action]}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default AssetRowActionsMenu
