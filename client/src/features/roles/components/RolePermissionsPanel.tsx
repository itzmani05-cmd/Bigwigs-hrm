import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Lock, Pencil, Search, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { api, toastApiError } from '@/shared/api/client'
import type { Permission, Role } from '@/shared/types/api'
import { Card, CardHeader } from '@/shared/components/ui/Card'
import { useConfirm } from '@/shared/context/confirmContext'
import { inputClass } from '@/shared/components/ui/formStyles'

const moduleLabel = (module: string) => module.replace(/-/g, ' ')

const RolePermissionsPanel = ({
  role,
  allPermissions,
  onDeleted,
}: {
  role: Role
  allPermissions: Permission[]
  onDeleted: () => void
}) => {
  const queryClient = useQueryClient()
  const confirm = useConfirm()
  const isSuperAdmin = role.name === 'Super Admin'

  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(role.name)
  const [description, setDescription] = useState(role.description ?? '')
  const [isActive, setIsActive] = useState(role.isActive)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(
    new Set(role.rolePermissions.map((rp) => rp.permissionId)),
  )

  // The parent remounts this component (via `key={role.id}`) whenever the
  // selected role changes, so the useState initializers above already reset
  // on every role switch — no effect needed to resync them.

  const grouped = allPermissions.reduce<Record<string, Permission[]>>((acc, permission) => {
    ;(acc[permission.module] ??= []).push(permission)
    return acc
  }, {})
  const modules = Object.keys(grouped).sort()
  const [filter, setFilter] = useState('')
  const query = filter.trim().toLowerCase()
  // A module matches on its own name, or on any of its actions.
  const visibleModules = modules.filter(
    (module) =>
      !query ||
      moduleLabel(module).includes(query) ||
      grouped[module].some((permission) => permission.action.toLowerCase().includes(query)),
  )

  const togglePermission = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const toggleModule = (module: string, checked: boolean) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      for (const permission of grouped[module]) {
        if (checked) next.add(permission.id)
        else next.delete(permission.id)
      }
      return next
    })
  }

  const saveMutation = useMutation({
    mutationFn: () =>
      api.patch<Role>(`/roles/${role.id}`, {
        name,
        description: description || undefined,
        isActive,
        permissionIds: isSuperAdmin ? undefined : Array.from(selectedIds),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['roles'] })
      toast.success('Role saved')
      setEditing(false)
    },
    onError: (error) => toastApiError(error, 'Could not save role.'),
  })

  const cancelEdit = () => {
    setName(role.name)
    setDescription(role.description ?? '')
    setIsActive(role.isActive)
    setSelectedIds(new Set(role.rolePermissions.map((rp) => rp.permissionId)))
    setEditing(false)
  }

  const deleteMutation = useMutation({
    mutationFn: () => api.delete(`/roles/${role.id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['roles'] })
      toast.success('Role deleted')
      onDeleted()
    },
    onError: (error) => toastApiError(error, 'Could not delete role.'),
  })

  return (
    <Card className="flex flex-col gap-5">
      <CardHeader
        title={role.name}
        subtitle={`${role.rolePermissions.length} permission(s)`}
        action={
          <div className="flex items-center gap-1">
            {!editing && (
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="flex items-center gap-1.5 rounded-control border border-border-base px-3 py-1.5 text-sm font-semibold text-primary hover:bg-primary/5"
              >
                <Pencil size={14} /> Edit
              </button>
            )}
            {!isSuperAdmin && (
              <button
                type="button"
                onClick={async () => {
                  if (
                    await confirm({
                      title: `Delete the "${role.name}" role?`,
                      message: 'This cannot be undone.',
                      confirmLabel: 'Delete',
                    })
                  ) {
                    deleteMutation.mutate()
                  }
                }}
                disabled={deleteMutation.isPending}
                className="rounded-control p-2 text-on-surface-variant transition hover:bg-danger/10 hover:text-danger-text disabled:opacity-60"
                aria-label="Delete role"
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-body-semibold text-on-surface">Name</span>
          <input
            value={name}
            disabled={!editing}
            onChange={(event) => setName(event.target.value)}
            className={inputClass}
          />
        </label>
        <label className="flex items-end gap-2 pb-2">
          <input
            type="checkbox"
            checked={isActive}
            disabled={!editing}
            onChange={(event) => setIsActive(event.target.checked)}
            className="h-4 w-4 rounded-control border-border-base"
          />
          <span className="text-sm text-on-surface-variant">Active</span>
        </label>
      </div>
      <label className="block">
        <span className="mb-1 block text-body-semibold text-on-surface">Description</span>
        <textarea
          value={description}
          disabled={!editing}
          onChange={(event) => setDescription(event.target.value)}
          rows={2}
          className={inputClass}
        />
      </label>

      {isSuperAdmin ? (
        <div className="flex items-center gap-2 rounded-control border border-border-base bg-bg-subtle px-4 py-3 text-sm text-on-surface-variant">
          <Lock size={16} className="shrink-0" />
          Super Admin always holds every permission — it can&apos;t be narrowed.
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h4 className="text-body-semibold text-on-surface">
              Permissions{' '}
              <span className="font-normal text-on-surface-variant">
                ({selectedIds.size} of {allPermissions.length} selected)
              </span>
            </h4>
            <label className="relative block sm:w-60">
              <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-outline" />
              <input
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
                placeholder="Filter modules or actions"
                aria-label="Filter permissions"
                className={`${inputClass} pl-9`}
              />
            </label>
          </div>
          {/* Modules in a grid instead of one long column — keeps the page a sensible height. */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 2xl:grid-cols-3">
            {visibleModules.length === 0 && (
              <p className="text-sm text-on-surface-variant sm:col-span-2">No modules match “{filter}”.</p>
            )}
            {visibleModules.map((module) => {
              const permissions = grouped[module]
              const allChecked = permissions.every((permission) => selectedIds.has(permission.id))
              const someChecked = permissions.some((permission) => selectedIds.has(permission.id))
              return (
                <div key={module} className="rounded-control border border-border-base p-3">
                  <label className="mb-2 flex items-center gap-2 border-b border-border-base pb-2">
                    <input
                      type="checkbox"
                      checked={allChecked}
                      disabled={!editing}
                      ref={(el) => {
                        if (el) el.indeterminate = !allChecked && someChecked
                      }}
                      onChange={(event) => toggleModule(module, event.target.checked)}
                      className="h-4 w-4 rounded-control border-border-base"
                    />
                    <span className="text-caption font-bold uppercase tracking-widest text-on-surface-variant">
                      {moduleLabel(module)}
                    </span>
                  </label>
                  <div className="grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2">
                    {permissions.map((permission) => (
                      <label key={permission.id} className="flex items-center gap-2 text-sm text-on-surface">
                        <input
                          type="checkbox"
                          checked={selectedIds.has(permission.id)}
                          disabled={!editing}
                          onChange={() => togglePermission(permission.id)}
                          className="h-4 w-4 rounded-control border-border-base"
                        />
                        <span title={permission.description ?? undefined}>{permission.action}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Pinned so Save is reachable without scrolling past every module. */}
      {editing && (
        <div className="sticky bottom-0 -mx-5 -mb-5 flex items-center justify-end gap-3 rounded-b-xl border-t border-border-base bg-surface-container-lowest px-5 py-3">
          <button
            type="button"
            onClick={cancelEdit}
            disabled={saveMutation.isPending}
            className="rounded-control border border-border-base px-4 py-2 text-sm font-semibold text-on-surface hover:bg-surface-container-low disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => saveMutation.mutate()}
            disabled={saveMutation.isPending || !name.trim()}
            className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:opacity-50"
          >
            {saveMutation.isPending ? 'Saving...' : 'Save Role'}
          </button>
        </div>
      )}
    </Card>
  )
}

export default RolePermissionsPanel
