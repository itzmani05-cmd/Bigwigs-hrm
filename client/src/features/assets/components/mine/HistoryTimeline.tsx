import { Card, CardHeader } from '@/shared/components/ui/Card'
import { EmptyState } from '@/shared/components/ui/States'
import type { MyAssetsOverview } from '@/features/assets/api/assets'
import { formatDate } from '@/shared/utils/format'

const HistoryTimeline = ({ events }: { events: MyAssetsOverview['history'] }) => (
  <Card>
    <CardHeader title="Activity History" subtitle="A timeline of actions on your assets." />
    {events.length === 0 ? (
      <EmptyState message="No activity yet." />
    ) : (
      <ul className="space-y-4">
        {events.map((event, index) => (
          <li key={event.id} className="flex gap-3">
            <div className="flex flex-col items-center">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
              {index < events.length - 1 && <span className="mt-1 w-px flex-1 bg-border-base" />}
            </div>
            <div className="pb-1">
              <p className="text-sm font-medium text-on-surface">{event.label}</p>
              <p className="text-xs text-on-surface-variant">{formatDate(event.timestamp)}</p>
            </div>
          </li>
        ))}
      </ul>
    )}
  </Card>
)

export default HistoryTimeline
