import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ExternalLink, FileText, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { toast } from 'sonner'
import PolicyFormModal from '../../components/policies/PolicyFormModal'
import { Card } from '../../components/ui/Card'
import PageHeader from '../../components/ui/PageHeader'
import { ListSkeleton } from '../../components/ui/Skeleton'
import { EmptyState, ErrorState, emptyActionClass } from '../../components/ui/States'
import { useAuth } from '../../context/AuthContext'
import { useConfirm } from '../../context/confirmContext'
import { getApiErrorMessage, toastApiError } from '../../lib/api'
import { formatDate } from '../../lib/format'
import { deletePolicy, fetchPolicies, fetchPolicyUrl, formatFileSize, type Policy } from '../../lib/policiesApi'

const inputClass =
  'rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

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

  const categories = useMemo(() => [...new Set((data ?? []).map((p) => p.category))].sort((a, b) => a.localeCompare(b)), [data])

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
              className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary hover:bg-primary-container"
            >
              <Plus size={16} /> Upload policy
            </button>
          )
        }
      />

      {total > 0 && (
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-outline" />
            <input
              type="search"
              aria-label="Search policies"
              placeholder="Search policies"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={`${inputClass} w-full pl-9`}
            />
          </div>
          <select
            aria-label="Filter by category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={inputClass}
          >
            <option value="">All categories</option>
            {categories.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>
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
                  <li key={policy.id} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-start gap-3">
                      <FileText size={20} className="mt-0.5 shrink-0 text-on-surface-variant" />
                      <div className="min-w-0">
                        <p className="text-body-semibold text-on-surface">{policy.title}</p>
                        {policy.description && <p className="mt-0.5 text-sm text-on-surface-variant">{policy.description}</p>}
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
                        className="flex items-center gap-1.5 rounded-lg border border-border-base px-3 py-1.5 text-sm font-semibold text-primary hover:bg-primary/5"
                      >
                        <ExternalLink size={14} /> View
                      </button>
                      {canManage && (
                        <>
                          <button
                            type="button"
                            onClick={() => setEditing(policy)}
                            aria-label={`Edit ${policy.title}`}
                            className="rounded-lg p-2 text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            type="button"
                            onClick={() => confirmDelete(policy)}
                            aria-label={`Delete ${policy.title}`}
                            className="rounded-lg p-2 text-on-surface-variant hover:bg-danger/10 hover:text-danger-text"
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
