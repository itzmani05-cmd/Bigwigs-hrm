import { CornerDownLeft, Search } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

interface Entry {
  label: string
  to: string
}

/**
 * Reads the pages the sidebar is showing right now, so the palette lists
 * exactly what this user may open without repeating the permission rules.
 */
const collectPages = (): Entry[] => {
  const seen = new Set<string>()
  const pages: Entry[] = []
  document.querySelectorAll<HTMLAnchorElement>('aside a[href]').forEach((link) => {
    const to = link.getAttribute('href')
    const label = link.textContent?.trim()
    if (!to || !label || seen.has(to)) return
    seen.add(to)
    pages.push({ label, to })
  })
  return pages
}

/** Ctrl/Cmd+K quick-jump to any page the user can open. */
const CommandPalette = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const pages = useMemo(() => (open ? collectPages() : []), [open])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return q ? pages.filter((page) => page.label.toLowerCase().includes(q)) : pages
  }, [pages, query])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  if (!open) return null

  const close = () => {
    setQuery('')
    setActive(0)
    onClose()
  }
  const go = (entry: Entry | undefined) => {
    if (!entry) return
    navigate(entry.to)
    close()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[15vh]">
      <div className="anim-fade absolute inset-0 bg-scrim/50" onClick={close} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search pages"
        className="anim-pop relative w-full max-w-lg overflow-hidden rounded-surface border border-border-base bg-surface-container-lowest shadow-xl"
      >
        <div className="flex items-center gap-2 border-b border-border-base px-4 py-3">
          <Search size={16} className="shrink-0 text-on-surface-variant" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActive(0)
            }}
            onKeyDown={(event) => {
              if (event.key === 'Escape') close()
              else if (event.key === 'ArrowDown') {
                event.preventDefault()
                setActive((i) => Math.min(i + 1, results.length - 1))
              } else if (event.key === 'ArrowUp') {
                event.preventDefault()
                setActive((i) => Math.max(i - 1, 0))
              } else if (event.key === 'Enter') go(results[active])
            }}
            placeholder="Jump to a page..."
            aria-label="Search pages"
            className="w-full bg-transparent text-sm text-on-surface placeholder:text-outline focus:outline-none"
          />
        </div>
        <ul className="max-h-72 overflow-y-auto p-1.5">
          {results.length === 0 && (
            <li className="px-3 py-6 text-center text-sm text-on-surface-variant">No pages match “{query}”.</li>
          )}
          {results.map((entry, index) => (
            <li key={entry.to}>
              <button
                type="button"
                onClick={() => go(entry)}
                onMouseMove={() => setActive(index)}
                className={`flex w-full items-center justify-between rounded-control px-3 py-2 text-left text-sm ${
                  index === active ? 'bg-primary/10 text-primary' : 'text-on-surface'
                }`}
              >
                <span className="truncate">{entry.label}</span>
                {index === active && <CornerDownLeft size={14} aria-hidden="true" />}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default CommandPalette
