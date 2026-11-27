import { ChevronDown } from 'lucide-react'
import { useState, type ReactNode } from 'react'

const readOpen = (storageKey: string, fallback: boolean) => {
  try {
    const stored = localStorage.getItem(storageKey)
    return stored === null ? fallback : stored === '1'
  } catch {
    return fallback
  }
}

/**
 * A titled section that can be folded away. Children mount only while open, so a
 * collapsed section costs nothing (no queries, no chart bundle). The choice is
 * remembered per browser.
 */
const CollapsibleSection = ({
  title,
  hint,
  storageKey,
  defaultOpen = false,
  children,
}: {
  title: string
  hint?: string
  storageKey: string
  defaultOpen?: boolean
  children: ReactNode
}) => {
  const [open, setOpen] = useState(() => readOpen(storageKey, defaultOpen))

  const toggle = () => {
    const next = !open
    setOpen(next)
    try {
      localStorage.setItem(storageKey, next ? '1' : '0')
    } catch {
      // Storage unavailable (private window): the section still works, it just won't be remembered.
    }
  }

  return (
    <section>
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 rounded-surface border border-border-base bg-surface-container-lowest shadow-sm px-5 py-3 text-left transition hover:bg-surface-container-low"
      >
        <span>
          <span className="block text-base font-bold text-on-surface">{title}</span>
          {hint && <span className="block text-sm text-on-surface-variant">{hint}</span>}
        </span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-on-surface-variant transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && <div className="mt-gutter">{children}</div>}
    </section>
  )
}

export default CollapsibleSection
