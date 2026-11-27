import { employeePhotoSrc } from '@/shared/utils/employeePhoto'
import { formatDate } from '@/shared/utils/format'
import type { AssetRequestItem } from '@/features/assets/api/assets'
import Avatar from '@/shared/components/ui/Avatar'

/**"2 laptops, 1 monitor, 1 headset" from the names of what was asked for. */
const summarise = (requests: AssetRequestItem[]) => {
  const counts = new Map<string, number>()
  for (const request of requests) {
    const what = (request.category?.name ?? request.asset?.name ?? 'asset').toLowerCase()
    counts.set(what, (counts.get(what) ?? 0) + 1)
  }
  return [...counts]
    .map(([name, count]) => `${count} ${count > 1 && !name.endsWith('s') ? `${name}s` : name}`)
    .join(', ')
}

/** Tells the asset manager that requests are waiting, with who asked and a button into the review list. */
const AssetRequestsBanner = ({
  requests,
  pendingCount,
  inStock,
  onReview,
}: {
  requests: AssetRequestItem[]
  pendingCount: number
  inStock: number
  onReview: () => void
}) => {
  if (pendingCount === 0) return null
  const people = [...new Map(requests.map((request) => [request.employee.id, request.employee])).values()]
  const oldest = requests.reduce<string | null>(
    (min, request) => (!min || request.requestedAt < min ? request.requestedAt : min),
    null,
  )
  const details = [
    requests.length ? summarise(requests) : null,
    oldest ? `oldest from ${formatDate(oldest).replace(/ \d{4}$/, '')}` : null,
    `${inStock} ${inStock === 1 ? 'item' : 'items'} in stock`,
  ].filter(Boolean)

  return (
    <section
      aria-label="Pending asset requests"
      className="flex flex-col gap-3 rounded-surface border border-accent-border bg-panel px-4 py-3 sm:flex-row sm:items-center"
    >
      <div className="flex -space-x-2">
        {people.slice(0, 3).map((person) => (
          <Avatar
            key={person.id}
            name={person.name}
            src={employeePhotoSrc(person.id, person.profilePhotoUrl)}
            size="xs"
            className="border-2 border-panel"
          />
        ))}
        {people.length > 3 && (
          <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-panel bg-surface-container-lowest text-[11px] font-semibold text-on-surface-variant">
            +{people.length - 3}
          </span>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-on-surface">
          {pendingCount} asset {pendingCount === 1 ? 'request is' : 'requests are'} waiting
        </p>
        <p className="truncate text-xs text-on-surface-variant">{details.join(' · ')}</p>
      </div>
      <button
        type="button"
        onClick={onReview}
        className="h-10 shrink-0 rounded-full bg-accent px-5 text-sm font-semibold text-on-accent transition hover:bg-accent-hover"
      >
        Review requests
      </button>
    </section>
  )
}

export default AssetRequestsBanner
