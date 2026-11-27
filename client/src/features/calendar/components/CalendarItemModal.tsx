import { useMutation, useQueryClient } from '@tanstack/react-query'
import { format, isSameDay } from 'date-fns'
import { CalendarDays, Clock, MapPin, Pencil, Trash2, User } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { toast } from 'sonner'
import { useAuth } from '@/shared/context/AuthContext'
import { useConfirm } from '@/shared/context/confirmContext'
import { toastApiError } from '@/shared/api/client'
import { deleteEvent, deleteHoliday, invalidateCalendar, type CalendarItem } from '@/features/calendar/api/calendar'
import { formatDate, formatDateTime, formatTime } from '@/shared/utils/format'
import { holidayTypeBadgeClass } from '@/features/calendar/utils/holidayType'
import { Modal } from '@/shared/components/ui/Modal'
import { itemTitle } from '@/features/calendar/utils/calendarItems'
import EventForm from './EventForm'
import EventAttendees from './EventAttendees'
import HolidayForm from './HolidayForm'

const Row = ({ icon, children }: { icon: ReactNode; children: ReactNode }) => (
  <div className="flex items-start gap-2.5 text-sm text-on-surface">
    <span className="mt-0.5 shrink-0 text-on-surface-variant">{icon}</span>
    <div className="min-w-0">{children}</div>
  </div>
)

const eventWhen = (startAt: string, endAt: string | null) => {
  const start = new Date(startAt)
  if (!endAt) return formatDateTime(start)
  const end = new Date(endAt)
  return isSameDay(start, end)
    ? `${formatDate(start)}, ${formatTime(start)} – ${formatTime(end)}`
    : `${formatDateTime(start)} – ${formatDateTime(end)}`
}

const KIND_LABEL: Record<CalendarItem['kind'], string> = {
  holiday: 'Holiday',
  event: 'Company event',
  leave: 'Leave',
  birthday: 'Birthday',
}

const CalendarItemModal = ({ item, onClose }: { item: CalendarItem; onClose: () => void }) => {
  const { hasPermission } = useAuth()
  const confirm = useConfirm()
  const queryClient = useQueryClient()
  const [editing, setEditing] = useState(false)

  const canEdit =
    (item.kind === 'event' && hasPermission('events:update')) ||
    (item.kind === 'holiday' && hasPermission('holidays:update'))
  const canDelete =
    (item.kind === 'event' && hasPermission('events:delete')) ||
    (item.kind === 'holiday' && hasPermission('holidays:delete'))

  const deleteMutation = useMutation({
    mutationFn: () => {
      if (item.kind === 'event') return deleteEvent(item.event.id)
      if (item.kind === 'holiday') return deleteHoliday(item.holiday.id)
      throw new Error('Only events and holidays can be deleted here')
    },
    onSuccess: () => {
      invalidateCalendar(queryClient)
      toast.success(`${KIND_LABEL[item.kind]} deleted`)
      onClose()
    },
    onError: (error) => toastApiError(error, `Could not delete this ${KIND_LABEL[item.kind].toLowerCase()}.`),
  })

  const handleDelete = async () => {
    const ok = await confirm({
      title: `Delete "${itemTitle(item)}"?`,
      message:
        item.kind === 'event'
          ? 'The event and its attendee list will be removed for everyone.'
          : 'It will no longer count as a day off for leave and attendance.',
      confirmLabel: 'Delete',
    })
    if (ok) deleteMutation.mutate()
  }

  if (editing && item.kind === 'event') {
    return (
      <Modal title="Edit Event" subtitle={item.event.title} onClose={onClose}>
        <EventForm event={item.event} onSaved={onClose} onCancel={() => setEditing(false)} />
      </Modal>
    )
  }
  if (editing && item.kind === 'holiday') {
    return (
      <Modal title="Edit Holiday" subtitle={item.holiday.name} onClose={onClose}>
        <HolidayForm holiday={item.holiday} onSaved={onClose} onCancel={() => setEditing(false)} />
      </Modal>
    )
  }

  return (
    <Modal title={itemTitle(item)} subtitle={KIND_LABEL[item.kind]} onClose={onClose} widthClassName="max-w-md">
      <div className="space-y-3">
        {item.kind === 'holiday' && (
          <>
            <Row icon={<CalendarDays size={16} />}>
              {format(new Date(`${item.holiday.holidayDate.slice(0, 10)}T00:00:00`), 'EEEE, d MMMM yyyy')}
            </Row>
            <div className="flex flex-wrap gap-1.5">
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${holidayTypeBadgeClass(item.holiday.holidayType)}`}
              >
                {item.holiday.holidayType}
              </span>
              {item.holiday.isOptional && (
                <span className="rounded-full bg-surface-container-high px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-on-surface-variant">
                  Optional
                </span>
              )}
            </div>
            {item.holiday.description && (
              <p className="whitespace-pre-wrap text-sm text-on-surface-variant">{item.holiday.description}</p>
            )}
          </>
        )}

        {item.kind === 'event' && (
          <>
            <Row icon={<Clock size={16} />}>{eventWhen(item.event.startAt, item.event.endAt)}</Row>
            {item.event.location && (
              <Row icon={<MapPin size={16} />}>
                {/^https?:\/\//.test(item.event.location) ? (
                  <a
                    href={item.event.location}
                    target="_blank"
                    rel="noreferrer"
                    className="break-all text-primary hover:underline"
                  >
                    {item.event.location}
                  </a>
                ) : (
                  item.event.location
                )}
              </Row>
            )}
            {item.event.description && (
              <p className="whitespace-pre-wrap text-sm text-on-surface-variant">{item.event.description}</p>
            )}
            <EventAttendees eventId={item.event.id} />
          </>
        )}

        {item.kind === 'leave' && (
          <>
            <Row icon={<User size={16} />}>
              {item.leave.employeeName} <span className="text-on-surface-variant">({item.leave.employeeCode})</span>
            </Row>
            <Row icon={<CalendarDays size={16} />}>
              {item.leave.startDate === item.leave.endDate
                ? formatDate(item.leave.startDate)
                : `${formatDate(item.leave.startDate)} – ${formatDate(item.leave.endDate)}`}
              <span className="block text-xs text-on-surface-variant">
                {item.leave.leaveType} ·{' '}
                {item.leave.isHalfDay
                  ? `Half day${item.leave.halfDayType ? ` (${item.leave.halfDayType.toLowerCase().replace('_', ' ')})` : ''}`
                  : `${item.leave.days} working day${item.leave.days === 1 ? '' : 's'}`}
              </span>
            </Row>
          </>
        )}

        {item.kind === 'birthday' && (
          <Row icon={<CalendarDays size={16} />}>
            {format(new Date(2000, item.birthday.month - 1, item.birthday.day), 'd MMMM')}
          </Row>
        )}
      </div>

      {(canEdit || canDelete) && (
        <div className="mt-5 flex justify-end gap-2 border-t border-border-base pt-4">
          {canDelete && (
            <button
              type="button"
              onClick={() => void handleDelete()}
              disabled={deleteMutation.isPending}
              className="flex items-center gap-1.5 rounded-control border border-danger/30 px-3 py-2 text-sm font-semibold text-danger-text transition hover:bg-danger/10 disabled:opacity-50"
            >
              <Trash2 size={15} />
              Delete
            </button>
          )}
          {canEdit && (
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="flex items-center gap-1.5 rounded-control bg-primary px-3 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
            >
              <Pencil size={15} />
              Edit
            </button>
          )}
        </div>
      )}
    </Modal>
  )
}

export default CalendarItemModal
