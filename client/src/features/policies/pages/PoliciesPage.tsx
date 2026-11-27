import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ExternalLink, FileText, Pencil, Plus, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { toast } from 'sonner'
import PolicyFormModal from '@/features/policies/components/PolicyFormModal'
import { Card } from '@/shared/components/ui/Card'
import PageHeader from '@/shared/components/ui/PageHeader'
import { ListSkeleton } from '@/shared/components/ui/Skeleton'
import { EmptyState, ErrorState, emptyActionClass } from '@/shared/components/ui/States'
import { useAuth } from '@/shared/context/AuthContext'
import { useConfirm } from '@/shared/context/confirmContext'
import { getApiErrorMessage, toastApiError } from '@/shared/api/client'
import { formatDate } from '@/shared/utils/format'
import {
  deletePolicy,
  fetchPolicies,
  fetchPolicyUrl,
  formatFileSize,
  type Policy,
} from '@/features/policies/api/policies'
import FilterBar, { filterFieldClass } from '@/shared/components/ui/FilterBar'

/** Sends a tab opened with window.open to `url`, cutting it off from this page first. */
const pointTabAt = (tab: Window, url: string) => {
  tab.opener = null
  tab.location.href = url
}

const matches = (policy: Policy, text: string) => {
  const needle = text.trim().toLowerCase()
  if (!needle) return true
  return [policy.title, policy.description ?? '', policy.fileName, policy.category].some((field) =>
    field.toLowerCase().includes(needle),
  )
}

const PoliciesPage = () => {
  const queryClient = useQueryClient()
  const confirm = useConfirm()
  const { hasPermission } = useAuth()
  const canManage = hasPermission('policies:manage')

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [editing, setEditing] = useState<Policy | 'new' | null>(null)

  const { data, isLoading, error } = useQuery({ queryKey: ['policies'], queryFn: fetchPolicies })

  const categories = useMemo(
    () => [...new Set((data ?? []).map((p) => p.category))].sort((a, b) => a.localeCompare(b)),
    [data],
  )

  const groups = useMemo(() => {
    const visible = (data ?? []).filter((p) => (!category || p.category === category) && matches(p, search))
    const byCategory = new Map<string, Policy[]>()
    for (const policy of visible) byCategory.set(policy.category, [...(byCategory.get(policy.category) ?? []), policy])
    return [...byCategory.entries()].sort(([a], [b]) => a.localeCompare(b))
  }, [data, category, search])

  const remove = useMutation({
    mutationFn: (id: string) => deletePolicy(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['policies'] })
      queryClient.invalidateQueries({ queryKey: ['policy-categories'] })
      toast.success('Policy deleted')
    },
    onError: (err) => toastApiError(err, 'Could not delete the policy.'),
  })

  const open = async (policy: Policy) => {
    // Open the tab first so popup blockers allow it, then point it at the signed link.
    const tab = window.open('', '_blank')
    try {
      const url = await fetchPolicyUrl(policy.id)
      if (tab) pointTabAt(tab, url)
      else window.location.assign(url)
    } catch (err) {
      tab?.close()
      toastApiError(err, 'Could not open the policy.')
    }
  }

  const confirmDelete = async (policy: Policy) => {
    const ok = await confirm({
      title: `Delete "${policy.title}"?`,
      message: 'Employees will no longer be able to view it. This cannot be undone.',
      confirmLabel: 'Delete',
    })
    if (ok) remove.mutate(policy.id)
  }

  const total = data?.length ?? 0

  return (
    <div className="space-y-6">
      <PageHeader
        title="Company Policies"
        subtitle="Leave, overtime, shift and other company policies. Open any document to read or download it."
        actions={
          canManage && (
            <button
              type="button"
              onClick={() => setEditing('new')}
              className="flex items-center gap-1.5 rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary hover:bg-primary-container"
            >
              <Plus size={16} /> Upload policy
            </button>
          )
        }
      />

      {total > 0 && (
        <FilterBar
          search={{ value: search, onChange: setSearch, placeholder: 'Search policies' }}
          onReset={() => {
            setSearch('')
            setCategory('')
          }}
          hasFilters={Boolean(search || category)}
        >
          <select
            aria-label="Filter by category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={filterFieldClass}
          >
            <option value="">All categories</option>
            {categories.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </FilterBar>
      )}

      {isLoading ? (
        <Card>
          <ListSkeleton rows={4} trailing label="Loading policies" />
        </Card>
      ) : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load the policies.')} />
      ) : total === 0 ? (
        <Card>
          <EmptyState
            message="No policies yet."
            hint={
              canManage
                ? 'Upload your leave, overtime and shift policies. Every employee can read them here.'
                : 'HR will publish company policies here when they are ready.'
            }
            action={
              canManage ? (
                <button type="button" onClick={() => setEditing('new')} className={emptyActionClass}>
                  Upload policy
                </button>
              ) : undefined
            }
          />
        </Card>
      ) : groups.length === 0 ? (
        <Card>
          <EmptyState message="No policies match your search." hint="Try different words, or pick another category." />
        </Card>
      ) : (
        groups.map(([name, policies]) => (
          <section key={name} aria-label={name} className="space-y-2">
            <h2 className="text-section-heading text-on-surface">
              {name} <span className="text-caption font-normal text-on-surface-variant">({policies.length})</span>
            </h2>
            <Card className="p-0">
              <ul className="divide-y divide-border-base">
                {policies.map((policy) => (
                  <li
                    key={policy.id}
                    className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <FileText size={20} className="mt-0.5 shrink-0 text-on-surface-variant" />
                      <div className="min-w-0">
                        <p className="text-body-semibold text-on-surface">{policy.title}</p>
                        {policy.description && (
                          <p className="mt-0.5 text-sm text-on-surface-variant">{policy.description}</p>
                        )}
                        <p className="mt-1 text-caption text-on-surface-variant">
                          {[
                            policy.fileName,
                            formatFileSize(policy.fileSize),
                            `Updated ${formatDate(policy.updatedAt)}`,
                            policy.uploadedByName ? `by ${policy.uploadedByName}` : '',
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => open(policy)}
                        aria-label={`View ${policy.title}`}
                        className="flex items-center gap-1.5 rounded-control border border-border-base px-3 py-1.5 text-sm font-semibold text-primary hover:bg-primary/5"
                      >
                        <ExternalLink size={14} /> View
                      </button>
                      {canManage && (
                        <>
                          <button
                            type="button"
                            onClick={() => setEditing(policy)}
                            aria-label={`Edit ${policy.title}`}
                            className="rounded-control p-2 text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            type="button"
                            onClick={() => confirmDelete(policy)}
                            aria-label={`Delete ${policy.title}`}
                            className="rounded-control p-2 text-on-surface-variant hover:bg-danger/10 hover:text-danger-text"
                          >
                            <Trash2 size={16} />
                          </button>
                        </>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          </section>
        ))
      )}

      {editing && <PolicyFormModal policy={editing === 'new' ? undefined : editing} onClose={() => setEditing(null)} />}
    </div>
  )
}

export default PoliciesPage
