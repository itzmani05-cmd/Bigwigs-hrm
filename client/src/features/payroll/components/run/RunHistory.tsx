import { humanize, type RunDetail } from '@/features/payroll/api/payroll'
import { Card } from '@/shared/components/ui/Card'
import { formatDateTime } from '@/shared/utils/format'

export const RunHistory = ({ history }: { history: RunDetail['history'] }) => (
  <Card>
    <h2 className="text-section-heading text-on-surface">History</h2>
    <ol className="mt-4 text-sm">
      {history.map((entry, i) => (
        <li key={i} className="relative flex gap-3 pb-4 last:pb-0">
          {i < history.length - 1 && (
            <span className="absolute left-[5px] top-3 h-full w-px bg-border-base" aria-hidden="true" />
          )}
          <span className="relative mt-1.5 h-[11px] w-[11px] shrink-0 rounded-full border-2 border-primary bg-surface-container-lowest" />
          <div className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
            <span className="font-medium text-on-surface">
              {humanize(entry.action.replace(/^PAYROLL_(RUN_)?/, ''))}
            </span>
            <span className="text-xs text-on-surface-variant">
              {entry.by ?? 'System'} · {formatDateTime(entry.at)}
            </span>
          </div>
        </li>
      ))}
    </ol>
  </Card>
)
