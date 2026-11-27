import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import OnboardingChecklistSection from '@/features/employees/components/OnboardingChecklistSection'
import Badge from '@/shared/components/ui/Badge'
import { Card } from '@/shared/components/ui/Card'
import Drawer from '@/shared/components/ui/Drawer'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { getApiErrorMessage } from '@/shared/api/client'
import { fetchChecklists, type ChecklistSummary } from '@/features/onboarding/api/checklist'
import { formatDate } from '@/shared/utils/format'
import { GrowBar } from '@/shared/components/anim/GrowBar'

const FILTERS = [
  { id: 'ALL', label: 'All' },
  { id: 'IN_PROGRESS', label: 'In progress' },
  { id: 'COMPLETED', label: 'Completed' },
] as const
type Filter = (typeof FILTERS)[number]['id']

/** Everyone's onboarding checklist with progress; opening one shows the full checklist. */
const OnboardingList = () => {
  const [filter, setFilter] = useState<Filter>('ALL')
  const [open, setOpen] = useState<ChecklistSummary | null>(null)

  const {
    data = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ['checklists', 'list', 'ONBOARDING'],
    queryFn: () => fetchChecklists('ONBOARDING'),
  })
  const rows = filter === 'ALL' ? data : data.filter((row) => row.status === filter)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by status">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={filter === item.id}
            onClick={() => setFilter(item.id)}
            className={`rounded-full border px-3 py-1 text-caption font-semibold transition ${
              filter === item.id
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-border-base text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <Card className="p-0">
        {isLoading ? (
          <div className="p-5">
            <TableSkeleton />
          </div>
        ) : error ? (
          <div className="p-5">
            <ErrorState message={getApiErrorMessage(error, 'Could not load onboarding checklists.')} />
          </div>
        ) : rows.length === 0 ? (
          <EmptyState
            message="No onboarding checklists to show."
            hint="A checklist starts from an employee's profile, under the Onboarding tab."
          />
        ) : (
          <div className="overflow-x-auto table-scroll">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-border-base bg-surface-container-low text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                <tr>
                  <th className="px-5 py-3">Employee</th>
                  <th className="px-5 py-3">Joined</th>
                  <th className="px-5 py-3">Progress</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-base">
                {rows.map((row) => (
                  <tr
                    key={row.id}
                    tabIndex={0}
                    onClick={() => setOpen(row)}
                    onKeyDown={(event) => event.key === 'Enter' && setOpen(row)}
                    className="cursor-pointer hover:bg-surface-container-low"
                  >
                    <td className="px-5 py-3">
                      <p className="font-semibold text-on-surface">{row.employee.name}</p>
                      <p className="text-caption text-on-surface-variant">
                        {row.employee.employeeCode}
                        {row.employee.department ? ` · ${row.employee.department}` : ''}
                      </p>
                    </td>
                    <td className="px-5 py-3 text-on-surface-variant">{formatDate(row.employee.joiningDate)}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="h-2 w-32 overflow-hidden rounded-full bg-surface-container-high"
                          role="progressbar"
                          aria-valuenow={row.progress.percent}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`${row.employee.name} onboarding progress`}
                        >
                          <GrowBar
                            className="h-full rounded-full bg-primary"
                            style={{ width: `${row.progress.percent}%` }}
                          />
                        </div>
                        <span className="text-caption font-semibold tabular-nums text-on-surface">
                          {row.progress.done}/{row.progress.total}
                        </span>
                        {row.overdueCount > 0 && (
                          <span className="rounded-full bg-danger/10 px-2 py-0.5 text-caption font-medium text-danger-text">
                            {row.overdueCount} overdue
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <Badge
                        status={row.status === 'COMPLETED' ? 'COMPLETED' : 'IN_PROGRESS'}
                        label={row.status === 'COMPLETED' ? 'Completed' : 'In progress'}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {open && (
        <Drawer
          title={open.employee.name}
          subtitle={`${open.employee.designation ?? 'Onboarding'} · joined ${formatDate(open.employee.joiningDate)}`}
          onClose={() => setOpen(null)}
          widthClassName="max-w-2xl"
          headerActions={
            <Link to={`/employees/${open.employee.id}`} className="text-sm font-semibold text-primary hover:underline">
              View profile
            </Link>
          }
        >
          <OnboardingChecklistSection employeeId={open.employee.id} />
        </Drawer>
      )}
    </div>
  )
}

export default OnboardingList
