import { MoreVertical } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { Asset } from './types'

interface AssetRowActionsMenuProps {
  asset: Asset
  onView: () => void
  onMarkReturned: () => void
  onSendForRepair: () => void
  onRetire: () => void
}

const AssetRowActionsMenu = ({ asset, onView, onMarkReturned, onSendForRepair, onRetire }: AssetRowActionsMenuProps) => {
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
        <div className="absolute right-0 z-10 mt-1 w-44 rounded-lg border border-border-base bg-surface-container-lowest py-1 shadow-lg">
          <button
            type="button"
            onClick={() => {
              setOpen(false)
              onView()
            }}
            className="block w-full px-3 py-2 text-left text-sm text-on-surface hover:bg-surface-container-low"
          >
            View details
          </button>
          {asset.status === 'Assigned' && (
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                onMarkReturned()
              }}
              className="block w-full px-3 py-2 text-left text-sm text-on-surface hover:bg-surface-container-low"
            >
              Mark as returned
            </button>
          )}
          {asset.status !== 'Maintenance' && asset.status !== 'Retired' && (
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                onSendForRepair()
              }}
              className="block w-full px-3 py-2 text-left text-sm text-on-surface hover:bg-surface-container-low"
            >
              Send for repair
            </button>
          )}
          {asset.status !== 'Retired' && (
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                onRetire()
              }}
              className="block w-full px-3 py-2 text-left text-sm text-danger-text hover:bg-danger/10"
            >
              Retire asset
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default AssetRowActionsMenu
