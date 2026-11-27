import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Users, X } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { useAuth } from '@/shared/context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import type { Employee, PaginatedResult } from '@/shared/types/api'

interface Attendee {
  id: string
  employee: {
    id: string
    employeeCode: string
    firstName: string
    lastName: string | null
    displayName: string | null
  }
}

const nameOf = (person: { displayName: string | null; firstName: string; lastName: string | null }) =>
  person.displayName || [person.firstName, person.lastName].filter(Boolean).join(' ')

const selectClass =
  'w-full rounded-control border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

/** Who is attending a company event; organisers can add and remove people. */
const EventAttendees = ({ eventId }: { eventId: string }) => {
  const queryClient = useQueryClient()
  const { hasPermission } = useAuth()
  const canManage = hasPermission('events:manage-attendees')
  const [employeeId, setEmployeeId] = useState('')

  const queryKey = ['events', eventId, 'attendees']
  const {
    data: attendees,
    isLoading,
    error,
  } = useQuery({
    queryKey,
    queryFn: async () => (await api.get<Attendee[]>(`/events/${eventId}/attendees`)).data,
  })

  const { data: directory } = useQuery({
    queryKey: ['employees', 'directory', 'active'],
    queryFn: async () =>
      (await api.get<PaginatedResult<Employee>>('/employees', { params: { limit: 500, employmentStatus: 'ACTIVE' } }))
        .data.items,
    enabled: canManage,
  })

  const add = useMutation({
    mutationFn: (id: string) => api.post(`/events/${eventId}/attendees`, { employeeId: id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey })
      setEmployeeId('')
      toast.success('Attendee added')
    },
    onError: (err) => toastApiError(err, 'Could not add attendee.'),
  })

  const remove = useMutation({
    mutationFn: (id: string) => api.delete(`/events/${eventId}/attendees/${id}`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
    onError: (err) => toastApiError(err, 'Could not remove attendee.'),
  })

  const attendingIds = new Set(attendees?.map((attendee) => attendee.employee.id))
  const candidates = (directory ?? []).filter((employee) => !attendingIds.has(employee.id))

  return (
    <div className="space-y-2 border-t border-border-base pt-3">
      <p className="flex items-center gap-2 text-sm font-semibold text-on-surface">
        <Users size={16} className="text-on-surface-variant" />
        Attendees{attendees ? ` (${attendees.length})` : ''}
      </p>

      {canManage && (
        <form
          className="flex gap-2"
          onSubmit={(event) => {
            event.preventDefault()
            if (employeeId) add.mutate(employeeId)
          }}
        >
          <select
            className={selectClass}
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
            aria-label="Employee to add"
          >
            <option value="">Add an attendee…</option>
            {candidates.map((employee) => (
              <option key={employee.id} value={employee.id}>
                {nameOf(employee)} ({employee.employeeCode})
              </option>
            ))}
          </select>
          <button
            type="submit"
            disabled={!employeeId || add.isPending}
            className="shrink-0 rounded-control bg-primary px-3 py-2 text-sm font-semibold text-on-primary hover:bg-primary-container disabled:opacity-50"
          >
            Add
          </button>
        </form>
      )}

      {isLoading ? (
        <p className="text-sm text-on-surface-variant">Loading attendees…</p>
      ) : error ? (
        <p className="text-sm text-danger-text">{getApiErrorMessage(error, 'Could not load attendees.')}</p>
      ) : !attendees || attendees.length === 0 ? (
        <p className="text-sm text-on-surface-variant">No attendees added.</p>
      ) : (
        <ul className="flex flex-wrap gap-1.5">
          {attendees.map(({ employee }) => (
            <li
              key={employee.id}
              className="flex items-center gap-1 rounded-full bg-surface-container-high py-1 pl-3 pr-1.5 text-xs font-semibold text-on-surface"
            >
              {nameOf(employee)}
              {canManage ? (
                <button
                  type="button"
                  onClick={() => remove.mutate(employee.id)}
                  disabled={remove.isPending}
                  className="rounded-full p-0.5 text-on-surface-variant hover:bg-danger/10 hover:text-danger-text"
                  aria-label={`Remove ${nameOf(employee)}`}
                >
                  <X size={12} />
                </button>
              ) : (
                <span className="w-1.5" />
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default EventAttendees
