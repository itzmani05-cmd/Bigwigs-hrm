import PendingListToolbar from './PendingListToolbar'
import PendingRequestRow from './PendingRequestRow'
import type { LeaveDecision } from '@/features/leave/hooks/useLeaveDecisions'
import { useRequestFilters } from '@/features/leave/hooks/useRequestFilters'
import type { PendingRequest } from '@/features/leave/utils/pendingRequests'
import { listItem } from '@/shared/utils/motion'
import { AnimatePresence, m } from 'motion/react'
import type { Dispatch, SetStateAction } from 'react'

type Props = {
  filters: ReturnType<typeof useRequestFilters>
  today: Date
  selectedId: string | undefined
  onSelect: (id: string) => void
  checked: Set<string>
  setChecked: Dispatch<SetStateAction<Set<string>>>
  decided: Record<string, LeaveDecision>
  hasClash: (request: PendingRequest) => boolean
  approving: boolean
  onApproveChecked: () => void
}

/** The left-hand list of requests waiting for a decision. */
const PendingRequestList = ({
  filters,
  today,
  selectedId,
  onSelect,
  checked,
  setChecked,
  decided,
  hasClash,
  approving,
  onApproveChecked,
}: Props) => {
  const { visible, page, loadMore } = filters
  const allChecked = page.length > 0 && page.every((request) => checked.has(request.id))
  const toggleAll = () => setChecked(allChecked ? new Set() : new Set(page.map((request) => request.id)))
  const toggleOne = (id: string) =>
    setChecked((previous) => {
      const next = new Set(previous)
      if (!next.delete(id)) next.add(id)
      return next
    })

  return (
    <section
      aria-label="Pending requests"
      className="overflow-hidden rounded-surface border border-border-base bg-surface-container-lowest shadow-sm"
    >
      <PendingListToolbar
        filters={filters}
        checkedCount={checked.size}
        allChecked={allChecked}
        onToggleAll={toggleAll}
        approving={approving}
        onApproveChecked={onApproveChecked}
      />

      {visible.length === 0 ? (
        <p className="px-4 py-10 text-center text-sm text-on-surface-variant">
          No pending requests match these filters.
        </p>
      ) : (
        <ul className="divide-y divide-border-base">
          <AnimatePresence initial={false} mode="popLayout">
            {page.map((request) => {
              const isSelected = request.id === selectedId
              return (
                <m.li
                  key={request.id}
                  layout
                  variants={listItem}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className={`flex items-start gap-3 overflow-hidden border-l-[3px] px-4 py-3.5 transition-colors duration-200 ${
                    decided[request.id] === 'approve'
                      ? 'border-success bg-success-bg'
                      : decided[request.id]
                        ? 'border-danger bg-danger-bg'
                        : isSelected
                          ? 'border-accent bg-accent-tint-2'
                          : 'border-transparent hover:bg-page/60'
                  }`}
                >
                  <PendingRequestRow
                    request={request}
                    today={today}
                    isSelected={isSelected}
                    isChecked={checked.has(request.id)}
                    hasClash={hasClash(request)}
                    onToggle={() => toggleOne(request.id)}
                    onSelect={() => onSelect(request.id)}
                  />
                </m.li>
              )
            })}
          </AnimatePresence>
        </ul>
      )}

      <div className="border-t border-border-base px-4 py-3 text-xs text-on-surface-variant">
        Showing {page.length} of {visible.length}
        {visible.length > page.length && (
          <>
            {' · '}
            <button type="button" onClick={loadMore} className="font-semibold text-accent hover:underline">
              Load more
            </button>
          </>
        )}
      </div>
    </section>
  )
}

export default PendingRequestList
