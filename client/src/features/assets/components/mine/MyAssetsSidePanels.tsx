import { Check, Plus } from 'lucide-react'
import type { AssetCategoryOption, MyAssetsOverview } from '@/features/assets/api/assets'
import { formatDate } from '@/shared/utils/format'
import { categoryMeta } from '@/features/assets/constants/mine'

const MAX_CATEGORIES = 3

/**"Need something new?": one button per asset category to start a request, plus a free-form one. */
export const NeedSomethingNew = ({
  categories,
  onPick,
}: {
  categories: AssetCategoryOption[]
  /**`undefined` starts a request without a category chosen. */
  onPick: (categoryId?: string) => void
}) => (
  <section className="rounded-[20px] bg-sidebar-active p-5">
    <h3 className="text-lg font-semibold leading-tight text-on-surface">Need something new?</h3>
    <p className="mt-1 text-[13px] text-ink-muted">Pick a category to start a request.</p>
    <div className="mt-4 grid grid-cols-2 gap-2.5">
      {categories.slice(0, MAX_CATEGORIES).map((category) => {
        const Icon = categoryMeta(category.code).icon
        return (
          <button
            key={category.id}
            type="button"
            onClick={() => onPick(category.id)}
            className="flex min-h-[52px] items-center gap-2.5 rounded-[14px] bg-surface-container-lowest px-3.5 py-3 text-left text-sm font-semibold text-on-surface transition-colors hover:bg-surface-container-lowest/70"
          >
            <Icon size={18} strokeWidth={1.7} className="shrink-0 text-sidebar-accent" aria-hidden="true" />
            <span className="min-w-0 truncate">{category.name}</span>
          </button>
        )
      })}
      <button
        type="button"
        onClick={() => onPick(undefined)}
        className="flex min-h-[52px] items-center gap-2.5 rounded-[14px] bg-surface-container-lowest px-3.5 py-3 text-left text-sm font-semibold text-on-surface transition-colors hover:bg-surface-container-lowest/70"
      >
        <Plus size={18} strokeWidth={1.7} className="shrink-0 text-sidebar-accent" aria-hidden="true" />
        Something else
      </button>
    </div>
  </section>
)

/** The latest few things that happened to your assets, with a link to the full history. */
export const RecentActivity = ({
  events,
  onViewAll,
}: {
  events: MyAssetsOverview['history']
  onViewAll: () => void
}) => (
  <section className="rounded-[20px] border border-border-soft bg-surface-container-lowest p-5">
    <div className="flex items-baseline justify-between gap-3">
      <h3 className="text-lg font-semibold text-on-surface">Recent activity</h3>
      {events.length > 0 && (
        <button type="button" onClick={onViewAll} className="text-sm font-semibold text-sidebar-accent hover:underline">
          History
        </button>
      )}
    </div>
    {events.length === 0 ? (
      <p className="mt-3 text-sm text-ink-muted">No activity yet.</p>
    ) : (
      <ol className="mt-4 space-y-4">
        {events.slice(0, 4).map((event, index, shown) => (
          <li key={event.id} className="relative flex gap-3">
            {index < shown.length - 1 && (
              <span className="absolute left-[15px] top-9 h-[calc(100%-12px)] w-px bg-border-soft" aria-hidden="true" />
            )}
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-success/10 text-success-text"
              aria-hidden="true"
            >
              <Check size={15} strokeWidth={2.2} />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-medium leading-snug text-on-surface">{event.label}</p>
              <p className="text-[13px] text-ink-muted">{formatDate(event.timestamp)}</p>
            </div>
          </li>
        ))}
      </ol>
    )}
  </section>
)
