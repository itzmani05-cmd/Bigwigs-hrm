import { ROLES, ROLE_META, personName, seedFor, type Role } from '@/features/projects/utils/members'
import { api, toastApiError } from '@/shared/api/client'
import Avatar from '@/shared/components/ui/Avatar'
import { inputClass } from '@/shared/components/ui/formStyles'
import { ListSkeleton } from '@/shared/components/ui/Skeleton'
import type { Employee, PaginatedResult } from '@/shared/types/api'
import { employeePhotoSrc } from '@/shared/utils/employeePhoto'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Check, Search, UserPlus } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

/** Searchable employee picker + role choice. Lives inside the Manage window. */
export const AddMemberForm = ({
  projectId,
  existingIds,
  onClose,
}: {
  projectId: string
  existingIds: Set<string>
  onClose: () => void
}) => {
  const queryClient = useQueryClient()
  const [search, setSearch] = useState('')
  const [employeeId, setEmployeeId] = useState('')
  const [role, setRole] = useState<Role>('MEMBER')

  const {
    data: employees,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['employees', 'directory'],
    queryFn: async () =>
      (await api.get<PaginatedResult<Employee>>('/employees', { params: { limit: 200 } })).data.items,
  })

  const query = search.trim().toLowerCase()
  const activeEmployees = (employees ?? []).filter((employee) => employee.employmentStatus === 'ACTIVE')
  const candidates = activeEmployees
    .filter((employee) => !existingIds.has(employee.id))
    .filter(
      (employee) =>
        !query ||
        personName(employee).toLowerCase().includes(query) ||
        employee.employeeCode.toLowerCase().includes(query) ||
        employee.designation?.name.toLowerCase().includes(query),
    )

  const addMutation = useMutation({
    mutationFn: async () => (await api.post(`/projects/${projectId}/members`, { employeeId, role })).data,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['project-members', projectId] })
      queryClient.invalidateQueries({ queryKey: ['project', projectId] })
      toast.success('Member added')
      onClose()
    },
    onError: (err) => toastApiError(err, 'Could not add member.'),
  })

  return (
    <>
      <div className="flex flex-col gap-4">
        <label className="relative block">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
          />
          <input
            autoFocus
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name, code or designation"
            aria-label="Search employees"
            className={`${inputClass} pl-9`}
          />
        </label>

        <div
          className="max-h-64 overflow-y-auto rounded-control border border-border-base"
          role="listbox"
          aria-label="Employees"
        >
          {isLoading ? (
            <div className="px-4 py-3">
              <ListSkeleton rows={4} label="Loading people" />
            </div>
          ) : candidates.length === 0 ? (
            <p className="px-4 py-6 text-center text-sm text-on-surface-variant">
              {isError
                ? 'Could not load employees. Please try again.'
                : query
                  ? `No one matches "${search}".`
                  : activeEmployees.length === 0
                    ? 'No active employees found. Add employees first, then add them to this project.'
                    : 'Everyone is already on this project.'}
            </p>
          ) : (
            <ul className="divide-y divide-border-base">
              {candidates.map((employee) => {
                const selected = employee.id === employeeId
                return (
                  <li key={employee.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => setEmployeeId(employee.id)}
                      className={`flex w-full items-center gap-3 px-3 py-2.5 text-left transition ${
                        selected ? 'bg-primary/10' : 'hover:bg-surface-container-low'
                      }`}
                    >
                      <Avatar
                        name={personName(employee)}
                        src={employeePhotoSrc(employee.id, employee.profilePhotoUrl)}
                        seed={seedFor(employee.id)}
                        size="sm"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-on-surface">
                          {personName(employee)}
                        </span>
                        <span className="block truncate text-xs text-on-surface-variant">
                          {employee.designation?.name ?? 'No designation'} · {employee.employeeCode}
                        </span>
                      </span>
                      {selected && <Check size={16} className="shrink-0 text-primary" />}
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <fieldset>
          <legend className="mb-2 text-xs font-semibold text-on-surface-variant">Role on this project</legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {ROLES.map((option) => (
              <label
                key={option}
                className={`flex cursor-pointer items-start gap-2.5 rounded-control border px-3 py-2.5 transition ${
                  role === option ? 'border-primary bg-primary/5' : 'border-border-base hover:bg-surface-container-low'
                }`}
              >
                <input
                  type="radio"
                  name="project-role"
                  value={option}
                  checked={role === option}
                  onChange={() => setRole(option)}
                  className="mt-0.5 accent-primary"
                />
                <span>
                  <span className="block text-sm font-semibold text-on-surface">{ROLE_META[option].label}</span>
                  <span className="block text-xs text-on-surface-variant">{ROLE_META[option].hint}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="flex justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="rounded-control px-4 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
          >
            Back
          </button>
          <button
            type="button"
            disabled={!employeeId || addMutation.isPending}
            onClick={() => addMutation.mutate()}
            className="flex items-center gap-1.5 rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
          >
            <UserPlus size={16} />
            {addMutation.isPending ? 'Adding...' : 'Add to project'}
          </button>
        </div>
      </div>
    </>
  )
}
