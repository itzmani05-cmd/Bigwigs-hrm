import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Plus, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import AssignRoleCard from '../../components/roles/AssignRoleCard'
import RolePermissionsPanel from '../../components/roles/RolePermissionsPanel'
import RequirePermission from '../../components/layout/RequirePermission'
import { Card, CardHeader } from '../../components/ui/Card'
import { EmptyState, ErrorState, Spinner } from '../../components/ui/States'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import type { Permission, Role } from '../../types/api'

const inputClass =
  'w-full rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

const RolesPermissionsContent = () => {
  const queryClient = useQueryClient()
  const [selectedRoleId, setSelectedRoleId] = useState<string | null>(null)
  const [creating, setCreating] = useState(false)
  const [newRoleName, setNewRoleName] = useState('')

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
    <div className="flex flex-col gap-6">
      <header className="flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <ShieldCheck size={22} />
        </span>
        <div>
          <h2 className="text-page-title text-on-surface">Roles &amp; Permissions</h2>
          <p className="text-body text-on-surface-variant">
            Define what each role can see and do, and control who holds which role.
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <div className="flex flex-col gap-3 lg:col-span-4">
          <Card>
            <CardHeader
              title="Roles"
              action={
                <button
                  type="button"
                  onClick={() => setCreating((value) => !value)}
                  className="flex items-center gap-1.5 rounded-lg border border-border-base px-3 py-1.5 text-sm font-semibold text-primary hover:bg-primary/5"
                >
                  <Plus size={16} /> New Role
                </button>
              }
            />

            {creating && (
              <form
                className="mb-4 flex items-center gap-2 rounded-lg border border-border-base p-3"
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
                  className="shrink-0 rounded-lg bg-primary px-3 py-2 text-sm font-bold text-white disabled:opacity-60"
                >
                  Create
                </button>
              </form>
            )}

            {rolesLoading ? (
              <Spinner label="Loading roles..." />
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
                      onClick={() => setSelectedRoleId(role.id)}
                      className={`flex w-full flex-col gap-0.5 rounded-lg border px-3 py-2 text-left transition ${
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

      {roles && <AssignRoleCard roles={roles} />}
    </div>
  )
}

const RolesPermissionsPage = () => (
  <RequirePermission permission="roles:read">
    <RolesPermissionsContent />
  </RequirePermission>
)

export default RolesPermissionsPage
