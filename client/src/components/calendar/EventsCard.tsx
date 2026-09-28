import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Plus, Users } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { useAuth } from '../../context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import type { CompanyEvent } from '../../types/api'
import { EmptyState, ErrorState, Spinner } from '../ui/States'
import DeleteRowButton from './DeleteRowButton'
import EntryRow from './EntryRow'
import EventForm from './EventForm'
import ListCard from './ListCard'

const EventsCard = () => {
  const queryClient = useQueryClient()
  const { hasPermission } = useAuth()
  const [showForm, setShowForm] = useState(false)

  const canRead = hasPermission('events:read')
  const canCreate = hasPermission('events:create')
  const canDelete = hasPermission('events:delete')

  const { data, isLoading, error } = useQuery({
    queryKey: ['events'],
    queryFn: async () => (await api.get<CompanyEvent[]>('/events')).data,
    enabled: canRead,
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/events/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] })
      toast.success('Event deleted')
    },
    onError: (error) => toastApiError(error, 'Could not delete event.'),
  })

  if (!canRead) return null

  const now = new Date().toISOString()
  const upcoming = (data ?? []).filter((event) => event.startAt >= now).sort((a, b) => a.startAt.localeCompare(b.startAt))

  return (
    <ListCard
      icon={Users}
      iconClass="bg-secondary/10 text-secondary"
      title="Company Events"
      subtitle="Upcoming events and activities."
      footerCount={upcoming.length}
      footerNoun="events"
      viewAllHref="/calendar"
      action={
        canCreate && (
          <button
            type="button"
            onClick={() => setShowForm((prev) => !prev)}
            className="flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary shadow-sm transition-colors hover:bg-primary-container"
          >
            <Plus size={16} />
            Add Event
          </button>
        )
      }
    >
      {showForm && <EventForm onSaved={() => setShowForm(false)} onCancel={() => setShowForm(false)} />}

      {isLoading ? (
        <Spinner label="Loading events..." />
      ) : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load events.')} />
      ) : upcoming.length === 0 ? (
        <EmptyState message="No upcoming events." />
      ) : (
        upcoming.map((event) => {
          const startAt = new Date(event.startAt)
          return (
            <EntryRow
              key={event.id}
              date={startAt}
              accent="secondary"
              title={event.title}
              badgeLabel="Company Event"
              badgeClass="bg-secondary/10 text-secondary"
              trailing={canDelete ? <DeleteRowButton onClick={() => deleteMutation.mutate(event.id)} /> : undefined}
            />
          )
        })
      )}
    </ListCard>
  )
}

export default EventsCard
