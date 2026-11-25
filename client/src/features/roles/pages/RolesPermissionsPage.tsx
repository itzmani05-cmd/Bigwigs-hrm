import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Plus } from 'lucide-react'
import { useLayoutEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import AssignRoleCard from '@/features/roles/components/AssignRoleCard'
import RoleRequestsCard from '@/features/roles/components/RoleRequestsCard'
import RolePermissionsPanel from '@/features/roles/components/RolePermissionsPanel'
import { Card, CardHeader } from '@/shared/components/ui/Card'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { ListSkeleton } from '@/shared/components/ui/Skeleton'
import Tabs from '@/shared/components/ui/Tabs'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import type { Permission, Role } from '@/shared/types/api'
import { inputClass } from '@/shared/components/ui/formStyles'


const PAGE_TABS = [
  { id: 'roles', label: 'Roles & permissions' },
  { id: 'assign', label: 'Assign roles' },
] as const

/** Roles & permissions editor; rendered as a section of the Company Setup page. */
const RolesPermissionsContent = () => {
  const queryClient = useQueryClient()
  const [selectedRoleId, setSelectedRoleId] = useState<string | null>(null)
  const [creating, setCreating] = useState(false)
  const [newRoleName, setNewRoleName] = useState('')
  // Switching roles remounts the panel; keep the page scroll where it was.
  const pageRef = useRef<HTMLDivElement>(null)
  const savedScroll = useRef<{ el: HTMLElement; top: number } | null>(null)
  const selectRole = (id: string) => {
    let el: HTMLElement | null = pageRef.current
    while (el && !/(auto|scroll)/.test(getComputedStyle(el).overflowY)) el = el.parentElement
    if (el) savedScroll.current = { el, top: el.scrollTop }
    setSelectedRoleId(id)
  }
  useLayoutEffect(() => {
    if (savedScroll.current) {
      savedScroll.current.el.scrollTop = savedScroll.current.top
      savedScroll.current = null
    }
  }, [selectedRoleId])
  // The tab lives in the URL (?tab=assign) so the approvals page can be linked to directly.
  const [params, setParams] = useSearchParams()
  const tab: (typeof PAGE_TABS)[number]['id'] = params.get('tab') === 'assign' ? 'assign' : 'roles'
  const setTab = (id: (typeof PAGE_TABS)[number]['id']) =>
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous)
        next.set('tab', id)
        return next
      },
      { replace: true },
    )

  const {
    data: roles,
    isLoading: rolesLoading,
    error: rolesError,
  } = useQuery({
    queryKey: ['roles'],
    queryFn: async () => (await api.get<Role[]>('/roles')).data,
  })

  const { data: permissions } = useQuery({
    queryKey: ['permissions'],
    queryFn: async () => (await api.get<Permission[]>('/permissions')).data,
  })

  const createMutation = useMutation({
    mutationFn: async () => (await api.post<Role>('/roles', { name: newRoleName })).data,
    onSuccess: (role) => {
      queryClient.invalidateQueries({ queryKey: ['roles'] })
      setNewRoleName('')
      setCreating(false)
      setSelectedRoleId(role.id)
      toast.success('Role created')
    },
    onError: (error) => toastApiError(error, 'Could not create role.'),
  })

  const selectedRole = roles?.find((role) => role.id === selectedRoleId) ?? roles?.[0] ?? null

  return (
    <div ref={pageRef} className="flex flex-col gap-6">
      <Tabs tabs={PAGE_TABS} value={tab} onChange={setTab} />

      {tab === 'roles' && (
        <div className="grid grid-cols-1 items-start gap-gutter lg:grid-cols-12">
          {/* Sticky so the role list stays in view while scrolling a long permission list. */}
          <div className="flex flex-col gap-3 lg:sticky lg:top-0 lg:col-span-4">
            <Card>
              <CardHeader
                title="Roles"
                action={
                  <button
                    type="button"
                    onClick={() => setCreating((value) => !value)}
                    className="flex items-center gap-1.5 rounded-control border border-border-base px-3 py-1.5 text-sm font-semibold text-primary hover:bg-primary/5"
                  >
                    <Plus size={16} /> New Role
                  </button>
                }
              />

              {creating && (
                <form
                  className="mb-4 flex items-center gap-2 rounded-control border border-border-base p-3"
                  onSubmit={(event) => {
                    event.preventDefault()
                    if (newRoleName.trim()) createMutation.mutate()
                  }}
                >
                  <input
                    autoFocus
                    value={newRoleName}
                    onChange={(event) => setNewRoleName(event.target.value)}
                    placeholder="Role name"
                    className={inputClass}
                  />
                  <button
                    type="submit"
                    disabled={!newRoleName.trim() || createMutation.isPending}
                    className="shrink-0 rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-50"
                  >
                    Create
                  </button>
                </form>
              )}

              {rolesLoading ? (
                <ListSkeleton rows={5} avatar={false} label="Loading roles" />
              ) : rolesError ? (
                <ErrorState message={getApiErrorMessage(rolesError, 'Could not load roles.')} />
              ) : !roles || roles.length === 0 ? (
                <EmptyState message="No roles yet." />
              ) : (
                <ul className="flex flex-col gap-1">
                  {roles.map((role) => (
                    <li key={role.id}>
                      <button
                        type="button"
                        onClick={() => selectRole(role.id)}
                        className={`flex w-full flex-col gap-0.5 rounded-control border px-3 py-2 text-left transition ${
                          selectedRole?.id === role.id
                            ? 'border-primary/30 bg-primary/5'
                            : 'border-transparent hover:bg-surface-container-low'
                        }`}
                      >
                        <span className="flex items-center justify-between gap-2">
                          <span className="text-body-semibold text-on-surface">{role.name}</span>
                          <span
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${role.isActive ? 'bg-success' : 'bg-outline'}`}
                            title={role.isActive ? 'Active' : 'Inactive'}
                          />
                        </span>
                        <span className="text-caption text-on-surface-variant">
                          {role.rolePermissions.length} permission(s)
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          </div>

          <div className="lg:col-span-8">
            {selectedRole && permissions ? (
              <RolePermissionsPanel
                key={selectedRole.id}
                role={selectedRole}
                allPermissions={permissions}
                onDeleted={() => setSelectedRoleId(null)}
              />
            ) : (
              <Card>
                <EmptyState message="Select a role to view or edit its permissions." />
              </Card>
            )}
          </div>
        </div>
      )}

      {tab === 'assign' && roles && (
        <div className="flex flex-col gap-6">
          <RoleRequestsCard roles={roles} />
          <AssignRoleCard roles={roles} />
        </div>
      )}
    </div>
  )
}

export default RolesPermissionsContent
