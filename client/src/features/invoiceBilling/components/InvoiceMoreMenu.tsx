import { outlineButton } from '@/features/invoiceBilling/utils/invoiceDetail'
import { MoreHorizontal, type LucideIcon } from 'lucide-react'
import { useState } from 'react'

export interface MenuItem {
  label: string
  icon: LucideIcon
  onClick: () => void
  danger?: boolean
  disabled?: boolean
}

/** Small "⋯" menu for the less common actions. */
export const MoreMenu = ({ items }: { items: MenuItem[] }) => {
  const [open, setOpen] = useState(false)
  if (items.length === 0) return null
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`${outlineButton} px-2.5`}
        aria-label="More actions"
        aria-expanded={open}
      >
        <MoreHorizontal size={16} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} aria-hidden="true" />
          <div className="menu-pop absolute right-0 z-40 mt-1 w-48 overflow-hidden rounded-control border border-border-base bg-surface py-1 shadow-lg">
            {items.map((item) => (
              <button
                key={item.label}
                type="button"
                disabled={item.disabled}
                onClick={() => {
                  setOpen(false)
                  item.onClick()
                }}
                className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm transition hover:bg-surface-container-low disabled:opacity-50 ${
                  item.danger ? 'text-danger-text' : 'text-on-surface'
                }`}
              >
                <item.icon size={15} />
                {item.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
