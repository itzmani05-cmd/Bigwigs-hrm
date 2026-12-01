import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ArrowLeft, ArrowRight, Check, ExternalLink, FileText } from 'lucide-react'
import { useState } from 'react'
import { getApiErrorMessage, toastApiError } from '@/shared/api/client'
import { formatDate } from '@/shared/utils/format'
import {
  acknowledgePolicy,
  fetchMyPolicyAcknowledgements,
  fetchPolicies,
  fetchPolicyUrl,
  formatFileSize,
  POLICY_ACKNOWLEDGEMENTS_KEY,
  type Policy,
} from '@/features/policies/api/policies'

const primaryButton =
  'ui-btn-cta inline-flex h-11 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-on-accent transition hover:bg-accent-hover disabled:opacity-60'
const ghostButton =
  'ui-btn ui-btn-secondary inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold text-on-surface-variant transition hover:bg-page disabled:opacity-60'

/** Policies and their acknowledgement state, shared by the step and the setup page's progress. */
export const usePolicyProgress = (enabled: boolean) => {
  // The page and the step both call this. Without retryOnMount: false, a failed load is refetched each
  // time the step mounts, which flips the page back to "Loading" and unmounts the step again, forever.
  const policies = useQuery({ queryKey: ['policies', 'setup'], queryFn: fetchPolicies, enabled, retryOnMount: false })
  const acknowledged = useQuery({
    queryKey: POLICY_ACKNOWLEDGEMENTS_KEY,
    queryFn: fetchMyPolicyAcknowledgements,
    enabled,
    retryOnMount: false,
  })
  const ackById = new Map((acknowledged.data ?? []).map((row) => [row.policyId, row.acknowledgedAt]))
  const list = policies.data ?? []
  const remaining = list.filter((policy) => !ackById.has(policy.id)).length
  const error = policies.error ?? acknowledged.error
  return {
    isLoading: policies.isLoading || acknowledged.isLoading,
    error,
    policies: list,
    ackById,
    remaining,
    // With no policies on file there is nothing to read, so the step counts as done.
    done: !policies.isLoading && !acknowledged.isLoading && !error && remaining === 0,
  }
}

const pointTabAt = (tab: Window, url: string) => {
  tab.opener = null
  tab.location.href = url
}

const PolicyRow = ({
  policy,
  acknowledgedAt,
  opened,
  onOpened,
  onAcknowledging,
}: {
  policy: Policy
  acknowledgedAt: string | undefined
  opened: boolean
  onOpened: () => void
  onAcknowledging: () => void
}) => {
  const queryClient = useQueryClient()
  const [agreed, setAgreed] = useState(false)

  const accept = useMutation({
    mutationFn: () => acknowledgePolicy(policy.id),
    onMutate: onAcknowledging,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: POLICY_ACKNOWLEDGEMENTS_KEY }),
    onError: (error) => toastApiError(error, 'Could not save your acknowledgement.'),
  })

  const view = async () => {
    // Open the tab first, inside the click, so the browser does not block it.
    const tab = window.open('', '_blank')
    try {
      const url = await fetchPolicyUrl(policy.id)
      if (tab) pointTabAt(tab, url)
      else window.location.assign(url)
      onOpened()
    } catch (error) {
      tab?.close()
      toastApiError(error, 'Could not open the policy.')
    }
  }

  const done = Boolean(acknowledgedAt)

  return (
    <li
      className={`ui-policy rounded-[14px] border p-4 transition ${done ? 'border-success/30 bg-success/5' : 'border-border-base'}`}
    >
      <div className="flex items-start gap-3">
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${done ? 'bg-success text-on-accent' : 'bg-page text-on-surface-variant'}`}
        >
          {done ? <Check size={18} strokeWidth={3} /> : <FileText size={18} />}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-on-surface">{policy.title}</p>
          <p className="text-xs text-on-surface-variant">
            {policy.category}
            {policy.fileSize ? ` · ${formatFileSize(policy.fileSize)}` : ''}
          </p>
          {policy.description && (
            <p className="mt-1 line-clamp-2 text-xs text-on-surface-variant">{policy.description}</p>
          )}
        </div>
        {!done && (
          <span className={`ui-badge hidden shrink-0 items-center gap-1.5 self-center rounded-full px-2.5 py-1 sm:inline-flex ${opened ? 'bg-warning/10 text-warning-text' : 'bg-on-surface-variant/10 text-on-surface-variant'}`}>
            {opened ? 'Pending' : 'Not read'}
          </span>
        )}
        <button
          type="button"
          onClick={view}
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-border-base px-3.5 text-[13px] font-semibold text-on-surface transition hover:bg-page"
        >
          <ExternalLink size={14} /> {opened || done ? 'View again' : 'Read'}
        </button>
      </div>

      {done ? (
        <p className="mt-3 text-xs font-semibold text-success-text">Acknowledged on {formatDate(acknowledgedAt)}</p>
      ) : (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-border-soft pt-3">
          <label
            className={`flex items-center gap-2 text-[13px] ${opened ? 'text-on-surface' : 'text-on-surface-variant'}`}
          >
            <input
              type="checkbox"
              checked={agreed}
              disabled={!opened}
              onChange={(event) => setAgreed(event.target.checked)}
              className="h-4 w-4 rounded border-border-base accent-[var(--accent)] disabled:cursor-not-allowed"
            />
            I have read and agree to this policy
            {!opened && <span className="text-xs text-on-surface-variant">(open it first)</span>}
          </label>
          <button
            type="button"
            disabled={!agreed || accept.isPending}
            onClick={() => accept.mutate()}
            className="inline-flex h-9 items-center rounded-full bg-accent px-4 text-[13px] font-semibold text-on-accent transition hover:bg-accent-hover disabled:opacity-50"
          >
            {accept.isPending ? 'Saving…' : 'Acknowledge'}
          </button>
        </div>
      )}
    </li>
  )
}

/** Step: read each company policy and confirm it. */
const PolicyStep = ({
  onBack,
  onDone,
  onActive,
}: {
  onBack: () => void
  onDone: () => void
  /** Called when the employee starts acknowledging, so the page stays here instead of jumping ahead. */
  onActive: () => void
}) => {
  const progress = usePolicyProgress(true)
  const [opened, setOpened] = useState<Set<string>>(new Set())
  const total = progress.policies.length

  if (progress.isLoading) return <p className="py-16 text-center text-sm text-on-surface-variant">Loading…</p>
  if (progress.error) {
    return (
      <p className="py-10 text-center text-sm text-danger-text">
        {getApiErrorMessage(progress.error, 'Could not load the policies.')}
      </p>
    )
  }

  return (
    <div>
      {total === 0 ? (
        <p className="rounded-[14px] border border-dashed border-border-base py-10 text-center text-sm text-on-surface-variant">
          There are no company policies to review yet. You can continue.
        </p>
      ) : (
        <>
          <p className="mb-4 text-sm font-semibold text-on-surface">
            {total - progress.remaining} of {total} acknowledged
          </p>
          <ul className="space-y-3">
            {progress.policies.map((policy) => (
              <PolicyRow
                key={policy.id}
                policy={policy}
                acknowledgedAt={progress.ackById.get(policy.id)}
                opened={opened.has(policy.id)}
                onOpened={() => setOpened((previous) => new Set(previous).add(policy.id))}
                onAcknowledging={onActive}
              />
            ))}
          </ul>
        </>
      )}

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-border-base pt-5">
        <button type="button" onClick={onBack} className={ghostButton}>
          <ArrowLeft size={16} /> Back
        </button>
        <button type="button" disabled={!progress.done} onClick={onDone} className={primaryButton}>
          Continue <ArrowRight size={16} />
        </button>
      </div>
    </div>
  )
}

export default PolicyStep
