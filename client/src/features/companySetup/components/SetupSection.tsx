import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Pencil, Plus, Trash2, type LucideIcon } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { toast } from 'sonner'
import { useAuth } from '@/shared/context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import { Card } from '@/shared/components/ui/Card'
import { Modal } from '@/shared/components/ui/Modal'
import { EmptyState, ErrorState, emptyActionClass } from '@/shared/components/ui/States'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'
import { useConfirm } from '@/shared/context/confirmContext'
import { inputClass } from '@/shared/components/ui/formStyles'

type FieldType = 'text' | 'textarea' | 'time' | 'number' | 'checkbox'
export type FormValues = Record<string, string | boolean>

interface FieldDef {
  key: string
  label: string
  type: FieldType
  required?: boolean
  placeholder?: string
  hint?: string
  /** Half-width field (sits next to another half-width field). */
  half?: boolean
}

interface ColumnDef<T> {
  label: string
  render: (row: T) => ReactNode
  className?: string
}

export interface SetupConfig<T extends { id: string; name: string; isActive: boolean }> {
  /** REST collection, e.g. '/departments'. */
  endpoint: string
  queryKey: string
  title: string
  description: string
  /** Singular noun for buttons and messages, e.g. 'department'. */
  noun: string
  icon: LucideIcon
  permissions: { create: string; update: string; delete: string }
  fields: FieldDef[]
  columns: ColumnDef<T>[]
  emptyValues: FormValues
  toForm: (row: T) => FormValues
  toPayload: (values: FormValues) => Record<string, unknown>
  /** Optional block under the header (e.g. a summary). */
  summary?: (rows: T[]) => ReactNode
  /** Query params for the list request, e.g. { includeInactive: true }. */
  listParams?: Record<string, unknown>
  /** Other cached queries that show these rows (e.g. dropdown options) to refresh after a change. */
  relatedQueryKeys?: unknown[][]
}

/** Refreshes the section's own list and any related queries. */
const invalidateSetup = (
  queryClient: ReturnType<typeof useQueryClient>,
  config: { queryKey: string; relatedQueryKeys?: unknown[][] },
) => {
  queryClient.invalidateQueries({ queryKey: [config.queryKey] })
  config.relatedQueryKeys?.forEach((queryKey) => queryClient.invalidateQueries({ queryKey }))
}

/** "Software Engineer" -> "SE", "Engineering" -> "ENG" — a starting point the user can edit. */
const suggestCode = (name: string) => {
  const words = name.trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return ''
  if (words.length === 1) return words[0].slice(0, 3).toUpperCase()
  return words
    .map((word) => word[0])
    .join('')
    .slice(0, 6)
    .toUpperCase()
}

const Switch = ({
  checked,
  onChange,
  label,
  disabled,
}: {
  checked: boolean
  onChange: (value: boolean) => void
  label: string
  disabled?: boolean
}) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    disabled={disabled}
    onClick={() => onChange(!checked)}
    className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
      checked ? 'bg-primary' : 'bg-outline-variant'
    }`}
  >
    <span
      className={`inline-block h-4 w-4 rounded-full bg-surface-container-lowest shadow transition-transform ${
        checked ? 'translate-x-4' : 'translate-x-0.5'
      }`}
    />
  </button>
)

function SetupForm<T extends { id: string; name: string; isActive: boolean }>({
  config,
  row,
  onClose,
}: {
  config: SetupConfig<T>
  row: T | null
  onClose: () => void
}) {
  const queryClient = useQueryClient()
  const [values, setValues] = useState<FormValues>(row ? config.toForm(row) : config.emptyValues)
  // Once the user edits the code themselves, stop overwriting it from the name.
  const [codeTouched, setCodeTouched] = useState(Boolean(row))

  const set = (key: string, value: string | boolean) =>
    setValues((current) => {
      const next = { ...current, [key]: value }
      if (key === 'name' && !codeTouched && 'code' in current) next.code = suggestCode(String(value))
      return next
    })

  const save = useMutation({
    mutationFn: async () => {
      const body = config.toPayload(values)
      return row ? api.patch(`${config.endpoint}/${row.id}`, body) : api.post(config.endpoint, body)
    },
    onSuccess: () => {
      invalidateSetup(queryClient, config)
      toast.success(row ? `${capitalize(config.noun)} updated` : `${capitalize(config.noun)} added`)
      onClose()
    },
    onError: (error) => toastApiError(error, `Could not save ${config.noun}.`),
  })

  const missing = config.fields.some((field) => field.required && !String(values[field.key] ?? '').trim())

  return (
    <Modal title={row ? `Edit ${config.noun}` : `Add ${config.noun}`} subtitle={config.description} onClose={onClose}>
      <form
        className="grid grid-cols-2 gap-3"
        onSubmit={(event) => {
          event.preventDefault()
          if (!missing) save.mutate()
        }}
      >
        {config.fields.map((field) => {
          const id = `setup-${config.queryKey}-${field.key}`
          if (field.type === 'checkbox') {
            return (
              <label
                key={field.key}
                className="col-span-2 flex items-center justify-between gap-3 rounded-control border border-border-base px-3 py-2.5"
              >
                <span>
                  <span className="block text-sm font-semibold text-on-surface">{field.label}</span>
                  {field.hint && <span className="block text-xs text-on-surface-variant">{field.hint}</span>}
                </span>
                <Switch
                  checked={Boolean(values[field.key])}
                  onChange={(value) => set(field.key, value)}
                  label={field.label}
                />
              </label>
            )
          }
          return (
            <div key={field.key} className={field.half ? 'col-span-2 sm:col-span-1' : 'col-span-2'}>
              <label htmlFor={id} className="mb-1 block text-xs font-semibold text-on-surface-variant">
                {field.label}
                {field.required && <span className="text-danger-text"> *</span>}
              </label>
              {field.type === 'textarea' ? (
                <textarea
                  id={id}
                  rows={2}
                  value={String(values[field.key] ?? '')}
                  onChange={(event) => set(field.key, event.target.value)}
                  placeholder={field.placeholder}
                  className={inputClass}
                />
              ) : (
                <input
                  id={id}
                  type={field.type}
                  min={field.type === 'number' ? 0 : undefined}
                  step={field.type === 'number' ? 'any' : undefined}
                  value={String(values[field.key] ?? '')}
                  onChange={(event) => {
                    if (field.key === 'code') setCodeTouched(true)
                    set(field.key, field.key === 'code' ? event.target.value.toUpperCase() : event.target.value)
                  }}
                  placeholder={field.placeholder}
                  className={inputClass}
                />
              )}
              {field.hint && <p className="mt-1 text-xs text-on-surface-variant">{field.hint}</p>}
            </div>
          )
        })}

        <div className="col-span-2 mt-2 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-control px-4 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={missing || save.isPending}
            className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
          >
            {save.isPending ? 'Saving...' : row ? 'Save changes' : `Add ${config.noun}`}
          </button>
        </div>
      </form>
    </Modal>
  )
}

const capitalize = (value: string) => value.charAt(0).toUpperCase() + value.slice(1)

/** One company-setup list: header, optional summary, table with edit / active switch / delete. */
function SetupSection<T extends { id: string; name: string; isActive: boolean }>({
  config,
}: {
  config: SetupConfig<T>
}) {
  const queryClient = useQueryClient()
  const confirm = useConfirm()
  const { hasPermission } = useAuth()
  const [editing, setEditing] = useState<T | 'new' | null>(null)
  const canCreate = hasPermission(config.permissions.create)
  const canUpdate = hasPermission(config.permissions.update)
  const canDelete = hasPermission(config.permissions.delete)

  const {
    data: rows,
    isLoading,
    error,
  } = useQuery({
    queryKey: [config.queryKey],
    queryFn: async () => (await api.get<T[]>(config.endpoint, { params: config.listParams })).data,
  })

  const toggle = useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
      api.patch(`${config.endpoint}/${id}`, { isActive }),
    onSuccess: (_data, { isActive }) => {
      invalidateSetup(queryClient, config)
      toast.success(`${capitalize(config.noun)} ${isActive ? 'activated' : 'deactivated'}`)
    },
    onError: (err) => toastApiError(err, `Could not update ${config.noun}.`),
  })

  const remove = useMutation({
    mutationFn: (id: string) => api.delete(`${config.endpoint}/${id}`),
    onSuccess: () => {
      invalidateSetup(queryClient, config)
      toast.success(`${capitalize(config.noun)} deleted`)
    },
    onError: (err) => toastApiError(err, `Could not delete ${config.noun}.`),
  })

  const Icon = config.icon
  const activeCount = rows?.filter((row) => row.isActive).length ?? 0

  return (
    <Card className="p-0">
      <div className="flex flex-col gap-3 border-b border-border-base px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-primary/10 text-primary">
            <Icon size={20} />
          </span>
          <div>
            <h2 className="text-base font-bold text-on-surface">{config.title}</h2>
            <p className="text-sm text-on-surface-variant">
              {config.description}
              {rows && (
                <span className="ml-1 whitespace-nowrap">
                  · {activeCount} active{rows.length !== activeCount ? `, ${rows.length - activeCount} inactive` : ''}
                </span>
              )}
            </p>
          </div>
        </div>
        {canCreate && (
          <button
            type="button"
            onClick={() => setEditing('new')}
            className="flex shrink-0 items-center justify-center gap-1.5 rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
          >
            <Plus size={16} />
            Add {config.noun}
          </button>
        )}
      </div>

      {rows && config.summary && <div className="border-b border-border-base px-5 py-4">{config.summary(rows)}</div>}

      {isLoading ? (
        <TableSkeleton columns={Math.max(2, config.columns.length)} label={`Loading ${config.title.toLowerCase()}`} />
      ) : error ? (
        <div className="p-5">
          <ErrorState message={getApiErrorMessage(error, `Could not load ${config.title.toLowerCase()}.`)} />
        </div>
      ) : !rows || rows.length === 0 ? (
        <EmptyState
          message={`No ${config.title.toLowerCase()} yet.`}
          hint={canCreate ? `Add your first ${config.noun} to get started.` : 'Ask an administrator to set these up.'}
          action={
            canCreate ? (
              <button type="button" onClick={() => setEditing('new')} className={emptyActionClass}>
                Add {config.noun}
              </button>
            ) : undefined
          }
        />
      ) : (
        <div className="table-scroll overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-border-base bg-surface-container-low text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
              <tr>
                {config.columns.map((column) => (
                  <th key={column.label} className={`px-5 py-3 ${column.className ?? ''}`}>
                    {column.label}
                  </th>
                ))}
                <th className="px-5 py-3">Active</th>
                {(canUpdate || canDelete) && <th className="px-5 py-3 text-right">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-border-base">
              {rows.map((row) => (
                <tr key={row.id} className={`hover:bg-primary/5 ${row.isActive ? '' : 'opacity-60'}`}>
                  {config.columns.map((column) => (
                    <td key={column.label} className={`px-5 py-3 ${column.className ?? ''}`}>
                      {column.render(row)}
                    </td>
                  ))}
                  <td className="px-5 py-3">
                    <Switch
                      checked={row.isActive}
                      disabled={!canUpdate || toggle.isPending}
                      onChange={(value) => toggle.mutate({ id: row.id, isActive: value })}
                      label={`${row.isActive ? 'Deactivate' : 'Activate'} ${row.name}`}
                    />
                  </td>
                  {(canUpdate || canDelete) && (
                    <td className="px-5 py-3">
                      <div className="flex justify-end gap-1">
                        {canUpdate && (
                          <button
                            type="button"
                            onClick={() => setEditing(row)}
                            aria-label={`Edit ${row.name}`}
                            title="Edit"
                            className="rounded-control p-1.5 text-on-surface-variant transition hover:bg-surface-container-high hover:text-primary"
                          >
                            <Pencil size={15} />
                          </button>
                        )}
                        {canDelete && (
                          <button
                            type="button"
                            onClick={async () => {
                              if (
                                await confirm({
                                  title: `Delete ${config.noun} "${row.name}"?`,
                                  message: 'This cannot be undone.',
                                  confirmLabel: 'Delete',
                                })
                              ) {
                                remove.mutate(row.id)
                              }
                            }}
                            aria-label={`Delete ${row.name}`}
                            title="Delete"
                            className="rounded-control p-1.5 text-on-surface-variant transition hover:bg-danger/10 hover:text-danger-text"
                          >
                            <Trash2 size={15} />
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <SetupForm config={config} row={editing === 'new' ? null : editing} onClose={() => setEditing(null)} />
      )}
    </Card>
  )
}

export default SetupSection
