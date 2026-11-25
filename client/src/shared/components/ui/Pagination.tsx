import { useRef } from 'react'

interface PaginationProps {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
  /** 32px square buttons with a solid current page, for dense tables. Opt-in. */
  compact?: boolean
}

/** Full page list for small counts; for large counts, keeps first/last and a
 * window around the current page, collapsing the rest into ellipsis gaps. */
const pageEntries = (current: number, total: number): (number | 'ellipsis')[] => {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const keep = new Set([1, total, current - 1, current, current + 1].filter((p) => p >= 1 && p <= total))
  const sorted = Array.from(keep).sort((a, b) => a - b)
  const result: (number | 'ellipsis')[] = []
  let prev = 0
  for (const p of sorted) {
    if (prev && p - prev > 1) result.push('ellipsis')
    result.push(p)
    prev = p
  }
  return result
}

/** Smoothly brings the start of the table this pagination belongs to back into view. */
const scrollToTable = (from: HTMLElement | null) => {
  let el = from?.parentElement ?? null
  while (el && !el.querySelector('table, ul, ol')) el = el.parentElement
  const target = el ?? from
  if (!target) return
  const previous = target.style.scrollMarginTop
  target.style.scrollMarginTop = '88px' // clear any sticky header
  target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  target.style.scrollMarginTop = previous
}

const Pagination = ({ page, totalPages, onPageChange: change, compact = false }: PaginationProps) => {
  const rootRef = useRef<HTMLDivElement>(null)
  if (totalPages <= 1) return null
  const onPageChange = (next: number) => {
    change(next)
    scrollToTable(rootRef.current)
  }
  const navClass = compact
    ? 'flex h-8 w-8 items-center justify-center rounded-control border border-border-base text-on-surface-variant transition hover:bg-surface-container-low disabled:cursor-not-allowed disabled:opacity-40'
    : 'rounded-control border border-border-base px-2.5 py-1.5 text-on-surface-variant transition hover:bg-surface-container-low disabled:cursor-not-allowed disabled:opacity-40'
  const pageClass = (current: boolean) =>
    compact
      ? `h-8 min-w-8 rounded-control border px-2 text-xs font-semibold tabular-nums transition ${
          current ? 'border-primary bg-primary text-on-primary' : 'border-border-base text-on-surface-variant hover:bg-surface-container-low'
        }`
      : `min-w-[2rem] rounded-control border px-2.5 py-1.5 font-semibold transition ${
          current ? 'border-primary bg-primary/10 text-primary' : 'border-border-base text-on-surface-variant hover:bg-surface-container-low'
        }`
  return (
    <div ref={rootRef} className="flex items-center gap-1">
      <button
        type="button"
        onClick={() => onPageChange(Math.max(1, page - 1))}
        disabled={page === 1}
        className={navClass}
        aria-label="Previous page"
      >
        ‹
      </button>
      {pageEntries(page, totalPages).map((entry, i) =>
        entry === 'ellipsis' ? (
          <span key={`ellipsis-${i}`} className="px-1 text-on-surface-variant">
            …
          </span>
        ) : (
          <button
            key={entry}
            type="button"
            onClick={() => onPageChange(entry)}
            className={pageClass(entry === page)}
          >
            {entry}
          </button>
        ),
      )}
      <button
        type="button"
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        className={navClass}
        aria-label="Next page"
      >
        ›
      </button>
    </div>
  )
}

export default Pagination
