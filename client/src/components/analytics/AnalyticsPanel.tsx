import { BarChart3, ChevronDown } from 'lucide-react'
import { Suspense, useState, type ReactNode } from 'react'
import { ChartSkeleton } from '../ui/Skeleton'

/**
 * A collapsed "Analytics" strip for pages whose main job is a table. The charts
 * (and the charting library) only load once it is opened.
 */
const AnalyticsPanel = ({ title = 'Analytics', hint, children }: { title?: string; hint?: string; children: ReactNode }) => {
  const [open, setOpen] = useState(false)
  return (
    <section className="rounded-surface border border-border-base bg-surface-container-lowest shadow-sm">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 px-5 py-3 text-left"
      >
        <span className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-control bg-primary/10 text-primary">
            <BarChart3 size={16} />
          </span>
          <span>
            <span className="block text-sm font-semibold text-on-surface">{title}</span>
            {hint && <span className="block text-xs text-on-surface-variant">{hint}</span>}
          </span>
        </span>
        <ChevronDown size={18} className={`text-on-surface-variant transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="border-t border-border-base p-5">
          <Suspense fallback={<ChartSkeleton className="h-72" />}>{children}</Suspense>
        </div>
      )}
    </section>
  )
}

export default AnalyticsPanel
