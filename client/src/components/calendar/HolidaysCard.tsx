import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { CalendarDays, Plus } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { useAuth } from '../../context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import { holidayTypeBadgeClass } from '../../lib/holidayType'
import type { Holiday } from '../../types/api'
import { EmptyState, ErrorState, Spinner } from '../ui/States'
import DeleteRowButton from './DeleteRowButton'
import EntryRow from './EntryRow'
import HolidayForm from './HolidayForm'
import ListCard from './ListCard'

const HolidaysCard = () => {
  const queryClient = useQueryClient()
  const { hasPermission } = useAuth()
  const [showForm, setShowForm] = useState(false)

  const canRead = hasPermission('holidays:read')
  const canCreate = hasPermission('holidays:create')
  const canDelete = hasPermission('holidays:delete')

  const { data, isLoading, error } = useQuery({
    queryKey: ['holidays'],
    queryFn: async () => (await api.get<Holiday[]>('/holidays')).data,
    enabled: canRead,
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/holidays/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['holidays'] })
      toast.success('Holiday deleted')
    },
    onError: (error) => toastApiError(error, 'Could not delete holiday.'),
  })

  if (!canRead)
    return null

  const today = new Date().toISOString().slice(0, 10)
  const upcoming = (data ?? [])
    .filter((holiday) => holiday.holidayDate.slice(0, 10) >= today)
    .sort((a, b) => a.holidayDate.localeCompare(b.holidayDate))

  return (
    <ListCard
      icon={CalendarDays}
      iconClass="bg-info/10 text-info-text"
      title="Holidays"
      subtitle="Upcoming holidays "
      footerCount={upcoming.length}
      footerNoun="holidays"
      viewAllHref="/calendar"
      action={
        canCreate && (
          <button
            type="button"
            onClick={() => setShowForm((prev) => !prev)}
            className="flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary shadow-sm transition-colors hover:bg-primary-container"
          >
            <Plus size={16} />
            Add Holiday
          </button>
        )
      }
    >
      {showForm && <HolidayForm onSaved={() => setShowForm(false)} onCancel={() => setShowForm(false)} />}

      {isLoading ? (
        <Spinner label="Loading holidays..." />
      ) : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load holidays.')} />
      ) : upcoming.length === 0 ? (
        <EmptyState message="No upcoming holidays." />
      ) : (
        upcoming.map((holiday) => {
          const holidayDate = new Date(holiday.holidayDate)
          return (
            <EntryRow
              key={holiday.id}
              date={holidayDate}
              accent="primary"
              title={holiday.name}
              badgeLabel={holiday.isOptional ? `${holiday.holidayType} · OPTIONAL` : holiday.holidayType}
              badgeClass={holidayTypeBadgeClass(holiday.holidayType)}
              trailing={canDelete ? <DeleteRowButton onClick={() => deleteMutation.mutate(holiday.id)} /> : undefined}
            />
          )
        })
      )}
    </ListCard>
  )
}

export default HolidaysCard
