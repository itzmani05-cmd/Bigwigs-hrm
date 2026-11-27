import type { TeamAttendanceFiltersState } from '@/features/attendance/hooks/useTeamAttendanceFilters'
import type { TeamPeriod } from '@/features/attendance/utils/teamPeriod'
import SegmentedControl from '@/shared/components/anim/SegmentedControl'
import { format, parseISO } from 'date-fns'
import { CalendarDays, ChevronLeft, ChevronRight, Download } from 'lucide-react'
import { useRef } from 'react'

interface TeamPeriodControlsProps {
  filters: TeamAttendanceFiltersState
  period: TeamPeriod
  onExport: () => void
}

/** Day / Week / Month switch, date stepper and the export button. */
export const TeamPeriodControls = ({ filters, period, onExport }: TeamPeriodControlsProps) => {
  const { view, anchor, setAnchor, setPage, step, changeView } = filters
  const { todayKey, dayKey, range, isToday, canGoForward } = period

  const datePicker = useRef<HTMLInputElement>(null)
  const openDatePicker = () => {
    try {
      datePicker.current?.showPicker()
    } catch {
      datePicker.current?.focus()
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <SegmentedControl
        ariaLabel="Period"
        value={view}
        onChange={changeView}
        options={[
          { id: 'day', label: 'Day' },
          { id: 'week', label: 'Week' },
          { id: 'month', label: 'Month' },
        ]}
      />
      <div className="flex items-center rounded-full border border-border-base bg-surface-container-lowest">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label={`Previous ${view}`}
          className="flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-page"
        >
          <ChevronLeft size={16} />
        </button>
        {view === 'day' ? (
          <span className="relative">
            <button
              type="button"
              onClick={openDatePicker}
              aria-label="Attendance date"
              className="flex h-10 items-center gap-2 px-1 text-sm font-semibold text-on-surface"
            >
              <CalendarDays size={15} className="text-on-surface-variant" aria-hidden="true" />
              {format(anchor, 'EEE, d MMM yyyy')}
              {isToday && (
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">
                  Today
                </span>
              )}
            </button>
            <input
              ref={datePicker}
              type="date"
              value={dayKey}
              max={todayKey}
              tabIndex={-1}
              aria-hidden="true"
              onChange={(event) => {
                if (!event.target.value) return
                setAnchor(parseISO(event.target.value))
                setPage(1)
              }}
              className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
            />
          </span>
        ) : view === 'week' ? (
          <span className="px-2 text-sm font-semibold text-on-surface">
            {format(parseISO(range.fromDate), 'd MMM')} – {format(parseISO(range.toDate), 'd MMM')}
          </span>
        ) : (
          <span className="px-2 text-sm font-semibold text-on-surface">{format(anchor, 'MMM yyyy')}</span>
        )}
        <button
          type="button"
          onClick={() => step(1)}
          disabled={!canGoForward}
          aria-label={`Next ${view}`}
          className="flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-page disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRight size={16} />
        </button>
      </div>
      <button
        type="button"
        onClick={onExport}
        className="flex h-10 items-center gap-2 rounded-full border border-border-base bg-surface-container-lowest px-4 text-sm font-semibold text-on-surface transition hover:bg-page"
      >
        <Download size={15} />
        Export
      </button>
    </div>
  )
}
