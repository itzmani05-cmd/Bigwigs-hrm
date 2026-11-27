import { useRequestFilters } from '@/features/leave/hooks/useRequestFilters'
import { Check } from 'lucide-react'

type Props = {
  filters: ReturnType<typeof useRequestFilters>
  checkedCount: number
  allChecked: boolean
  onToggleAll: () => void
  approving: boolean
  onApproveChecked: () => void
}

/** "Select all" on the left; the bulk approve button, or the filters, on the right. */
const PendingListToolbar = ({ filters, checkedCount, allChecked, onToggleAll, approving, onApproveChecked }: Props) => {
  const { typeFilter, teamFilter, typeOptions, teamOptions, filterByType, filterByTeam } = filters

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-base bg-page/60 px-4 py-3">
      <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-on-surface">
        <input type="checkbox" checked={allChecked} onChange={onToggleAll} className="h-4 w-4 accent-accent" />
        {checkedCount > 0 ? `${checkedCount} selected` : 'Select all'}
      </label>
      {checkedCount > 0 ? (
        <button
          type="button"
          disabled={approving}
          onClick={onApproveChecked}
          className="flex h-8 items-center gap-1.5 rounded-full bg-accent px-3.5 text-xs font-semibold text-on-accent transition hover:bg-accent-hover disabled:opacity-60"
        >
          <Check size={14} strokeWidth={2.5} />
          {approving ? 'Approving…' : `Approve ${checkedCount}`}
        </button>
      ) : (
        <div className="flex items-center gap-2">
          <select
            value={typeFilter}
            onChange={(event) => filterByType(event.target.value)}
              aria-label="Leave type"
              className="h-8 rounded-control border border-border-base bg-surface-container-lowest px-2.5 text-xs font-medium text-on-surface"
            >
              <option value="">Leave type</option>
              {typeOptions.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          {teamOptions.length > 0 && (
            <select
              value={teamFilter}
              onChange={(event) => filterByTeam(event.target.value)}
                aria-label="Team"
                className="h-8 rounded-control border border-border-base bg-surface-container-lowest px-2.5 text-xs font-medium text-on-surface"
              >
                <option value="">Team</option>
                {teamOptions.map(([id, name]) => (
                  <option key={id} value={id ?? ''}>
                    {name}
                  </option>
                ))}
              </select>
          )}
        </div>
      )}
    </div>
  )
}

export default PendingListToolbar
