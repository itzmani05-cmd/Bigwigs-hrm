import { format } from 'date-fns'
import { ChevronRight } from 'lucide-react'
import type { CalendarItem } from '@/features/calendar/api/calendar'
import { Modal } from '@/shared/components/ui/Modal'
import { itemTitle } from '@/features/calendar/utils/calendarItems'
import { itemChipClass } from '@/features/calendar/utils/itemStyles'

interface DayItemsModalProps {
  date: Date
  items: CalendarItem[]
  onSelect: (item: CalendarItem) => void
  onClose: () => void
}

const DayItemsModal = ({ date, items, onSelect, onClose }: DayItemsModalProps) => (
  <Modal
    title={format(date, 'EEEE, d MMMM yyyy')}
    subtitle={`${items.length} item${items.length === 1 ? '' : 's'}`}
    onClose={onClose}
    widthClassName="max-w-md"
  >
    <ul className="space-y-1.5">
      {items.map((item) => (
        <li key={item.key}>
          <button
            type="button"
            onClick={() => onSelect(item)}
            className="flex w-full items-center gap-2 rounded-control border border-border-base px-3 py-2 text-left text-sm transition hover:bg-surface-container-low"
          >
            <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${itemChipClass(item).dot}`} />
            <span className="min-w-0 flex-1 truncate text-on-surface">{itemTitle(item)}</span>
            <ChevronRight size={15} className="shrink-0 text-on-surface-variant" />
          </button>
        </li>
      ))}
    </ul>
  </Modal>
)

export default DayItemsModal
