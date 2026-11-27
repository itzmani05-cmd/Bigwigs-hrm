import { useState } from 'react'
import { Check } from 'lucide-react'
import {
  URGENCY_LABEL,
  type AssetCategoryOption,
  type MyAsset,
  type NewAssetRequest,
  type Urgency,
} from '@/features/assets/api/assets'
import { Modal } from '@/shared/components/ui/Modal'
import { categoryMeta, inputClass } from '@/features/assets/constants/mine'
import type { ActionModalMode } from '@/features/assets/types/mine'

interface AssetActionModalProps {
  mode: ActionModalMode
  assets: MyAsset[]
  categories: AssetCategoryOption[]
  presetAssetId?: string
  /** Category to start a new-asset request on (from the"Need something new?" buttons). */
  presetCategoryId?: string
  submitting: boolean
  onClose: () => void
  onSubmit: (data: NewAssetRequest) => void
}

const MODE_COPY: Record<
  ActionModalMode,
  { title: string; subtitle: string; submitLabel: string; reasonLabel: string }
> = {
  new: {
    title: 'Request New Asset',
    subtitle: 'Tell us what you need and why.',
    submitLabel: 'Submit Request',
    reasonLabel: 'Reason',
  },
  issue: {
    title: 'Report an Issue',
    subtitle: 'Describe the problem you are facing with this asset.',
    submitLabel: 'Report Issue',
    reasonLabel: 'Issue Description',
  },
  replacement: {
    title: 'Request Replacement',
    subtitle: 'Tell us why you need a replacement.',
    submitLabel: 'Request Replacement',
    reasonLabel: 'Reason',
  },
  return: {
    title: 'Return Asset',
    subtitle: 'Ask to hand back an asset you no longer need. IT will confirm once they collect it.',
    submitLabel: 'Request Return',
    reasonLabel: 'Notes (optional)',
  },
}

const URGENCY_DOT: Record<Urgency, string> = {
  LOW: 'bg-outline',
  MEDIUM: 'bg-primary',
  HIGH: 'bg-warning',
  URGENT: 'bg-danger',
}

const REQUEST_TYPE: Record<ActionModalMode, NewAssetRequest['requestType']> = {
  new: 'NEW_ASSET',
  issue: 'REPORT_ISSUE',
  replacement: 'REPLACEMENT',
  return: 'RETURN',
}

const AssetActionModal = ({
  mode,
  assets,
  categories,
  presetAssetId,
  presetCategoryId,
  submitting,
  onClose,
  onSubmit,
}: AssetActionModalProps) => {
  const copy = MODE_COPY[mode]
  const needsAssetPicker = mode !== 'new'
  const presetAsset = presetAssetId ? assets.find((a) => a.id === presetAssetId) : undefined
  // An asset already on its way back can't be returned again; one in repair can't be reported again.
  const pickable = assets.filter((a) => !a.returnPending && !(mode === 'issue' && a.status === 'UNDER_MAINTENANCE'))

  const [assetId, setAssetId] = useState(presetAssetId ?? pickable[0]?.id ?? '')
  const [categoryId, setCategoryId] = useState(presetCategoryId ?? categories[0]?.id ?? '')
  const [reason, setReason] = useState('')
  const [urgency, setUrgency] = useState<Urgency>('MEDIUM')

  const trimmed = reason.trim()
  const reasonOk = mode === 'return' ? true : trimmed.length >= 3
  const targetOk = mode === 'new' ? Boolean(categoryId) : Boolean(assetId)
  const canSubmit = reasonOk && targetOk && !submitting

  const handleSubmit = () => {
    if (!canSubmit) return
    onSubmit({
      requestType: REQUEST_TYPE[mode],
      assetId: needsAssetPicker ? assetId : undefined,
      categoryId: mode === 'new' ? categoryId : undefined,
      reason: trimmed || 'No longer needed',
      urgency: mode !== 'return' ? urgency : undefined,
    })
  }

  const fieldLabel = 'mb-2 block text-sm font-semibold text-on-surface'
  const field =
    'h-11 w-full rounded-[12px] border border-border-base bg-surface-container-lowest px-3.5 text-sm text-on-surface transition hover:border-outline focus:border-primary focus:outline-none focus:ring-[3px] focus:ring-primary/15'

  return (
    <Modal title={copy.title} subtitle={copy.subtitle} onClose={onClose} widthClassName="max-w-xl">
      <div className="space-y-5">
        {mode === 'new' && (
          <fieldset>
            <legend className={fieldLabel}>What do you need?</legend>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3" role="radiogroup" aria-label="Asset category">
              {categories.map((category) => {
                const Icon = categoryMeta(category.code).icon
                const selected = category.id === categoryId
                return (
                  <label
                    key={category.id}
                    className={`relative flex cursor-pointer items-center gap-2.5 rounded-[12px] border px-3 py-3 text-sm font-semibold transition focus-within:ring-[3px] focus-within:ring-primary/15 ${
                      selected
                        ? 'border-accent bg-accent-tint-2 text-accent-on-tint'
                        : 'border-border-base text-on-surface hover:border-outline'
                    }`}
                  >
                    <input
                      type="radio"
                      name="asset-category"
                      value={category.id}
                      checked={selected}
                      onChange={() => setCategoryId(category.id)}
                      className="sr-only"
                    />
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] ${selected ? 'bg-surface-container-lowest text-accent' : 'bg-page text-on-surface-variant'}`}
                    >
                      <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 truncate">{category.name}</span>
                    {selected && (
                      <Check
                        size={14}
                        strokeWidth={3}
                        className="absolute right-2.5 top-2.5 text-accent"
                        aria-hidden="true"
                      />
                    )}
                  </label>
                )
              })}
            </div>
          </fieldset>
        )}

        {needsAssetPicker && (
          <div>
            <label className={fieldLabel}>Asset</label>
            {presetAsset ? (
              <div className={`${inputClass} flex items-center rounded-[12px] bg-page text-on-surface`}>
                {presetAsset.name} <span className="ml-1.5 text-on-surface-variant">({presetAsset.assetTag})</span>
              </div>
            ) : pickable.length === 0 ? (
              <p className="text-sm text-on-surface-variant">You have no assets this applies to.</p>
            ) : (
              <select value={assetId} onChange={(e) => setAssetId(e.target.value)} className={field}>
                {pickable.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} ({a.assetTag})
                  </option>
                ))}
              </select>
            )}
          </div>
        )}

        <div>
          <label htmlFor="asset-request-reason" className={fieldLabel}>
            {copy.reasonLabel}
            {mode !== 'return' && <span className="text-danger-text"> *</span>}
          </label>
          <textarea
            id="asset-request-reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={4}
            maxLength={500}
            placeholder={
              mode === 'return'
                ? 'Any notes for IT...'
                : mode === 'new'
                  ? 'e.g. My laptop is too slow for the new project'
                  : 'Describe your request...'
            }
            className="w-full resize-y rounded-[12px] border border-border-base bg-surface-container-lowest px-3.5 py-3 text-sm text-on-surface transition placeholder:text-outline hover:border-outline focus:border-primary focus:outline-none focus:ring-[3px] focus:ring-primary/15"
          />
          <p className="mt-1 text-right text-xs text-on-surface-variant">{reason.length}/500</p>
        </div>

        {mode !== 'return' && (
          <fieldset>
            <legend className={fieldLabel}>How urgent is it?</legend>
            <div
              className="grid grid-cols-2 gap-1 rounded-[12px] bg-page p-1 sm:grid-cols-4"
              role="radiogroup"
              aria-label="Urgency"
            >
              {(Object.entries(URGENCY_LABEL) as [Urgency, string][]).map(([value, label]) => (
                <label
                  key={value}
                  className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-[9px] py-2 text-sm font-semibold transition focus-within:ring-2 focus-within:ring-primary/30 ${
                    urgency === value
                      ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <input
                    type="radio"
                    name="asset-urgency"
                    value={value}
                    checked={urgency === value}
                    onChange={() => setUrgency(value)}
                    className="sr-only"
                  />
                  <span aria-hidden="true" className={`h-2 w-2 rounded-full ${URGENCY_DOT[value]}`} />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
        )}
      </div>

      <div className="mt-6 flex justify-end gap-2 border-t border-border-base pt-4">
        <button
          type="button"
          onClick={onClose}
          className="h-11 rounded-full px-5 text-sm font-semibold text-on-surface-variant transition hover:bg-page"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!canSubmit}
          className="h-11 rounded-full bg-accent px-6 text-sm font-semibold text-on-accent transition hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? 'Submitting...' : copy.submitLabel}
        </button>
      </div>
    </Modal>
  )
}

export default AssetActionModal
