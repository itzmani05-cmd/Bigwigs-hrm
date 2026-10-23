import { useState } from 'react'
import { URGENCY_LABEL, type AssetCategoryOption, type MyAsset, type NewAssetRequest, type Urgency } from '../../lib/assetsApi'
import { Modal } from '../ui/Modal'
import { inputClass, selectClass, textareaClass } from './constants'
import type { ActionModalMode } from './types'

interface AssetActionModalProps {
  mode: ActionModalMode
  assets: MyAsset[]
  categories: AssetCategoryOption[]
  presetAssetId?: string
  submitting: boolean
  onClose: () => void
  onSubmit: (data: NewAssetRequest) => void
}

const MODE_COPY: Record<ActionModalMode, { title: string; subtitle: string; submitLabel: string; reasonLabel: string }> = {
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

const REQUEST_TYPE: Record<ActionModalMode, NewAssetRequest['requestType']> = {
  new: 'NEW_ASSET',
  issue: 'REPORT_ISSUE',
  replacement: 'REPLACEMENT',
  return: 'RETURN',
}

const AssetActionModal = ({ mode, assets, categories, presetAssetId, submitting, onClose, onSubmit }: AssetActionModalProps) => {
  const copy = MODE_COPY[mode]
  const needsAssetPicker = mode !== 'new'
  const presetAsset = presetAssetId ? assets.find((a) => a.id === presetAssetId) : undefined
  // An asset already on its way back can't be returned again; one in repair can't be reported again.
  const pickable = assets.filter((a) => !a.returnPending && !(mode === 'issue' && a.status === 'UNDER_MAINTENANCE'))

  const [assetId, setAssetId] = useState(presetAssetId ?? pickable[0]?.id ?? '')
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? '')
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

  return (
    <Modal title={copy.title} subtitle={copy.subtitle} onClose={onClose}>
      <div className="space-y-3">
        {mode === 'new' && (
          <div>
            <label className="mb-1 block text-xs font-semibold text-on-surface-variant">Asset Category</label>
            <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className={`${selectClass} w-full`}>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {needsAssetPicker && (
          <div>
            <label className="mb-1 block text-xs font-semibold text-on-surface-variant">Asset</label>
            {presetAsset ? (
              <div className={`${inputClass} bg-surface-container-lowest text-on-surface`}>
                {presetAsset.name} <span className="text-on-surface-variant">({presetAsset.assetTag})</span>
              </div>
            ) : pickable.length === 0 ? (
              <p className="text-sm text-on-surface-variant">You have no assets this applies to.</p>
            ) : (
              <select value={assetId} onChange={(e) => setAssetId(e.target.value)} className={`${selectClass} w-full`}>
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
          <label className="mb-1 block text-xs font-semibold text-on-surface-variant">{copy.reasonLabel}</label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={3}
            placeholder={mode === 'return' ? 'Any notes for IT...' : 'Describe your request...'}
            className={textareaClass}
          />
        </div>

        {mode !== 'return' && (
          <div>
            <label className="mb-1 block text-xs font-semibold text-on-surface-variant">Urgency</label>
            <select value={urgency} onChange={(e) => setUrgency(e.target.value as Urgency)} className={`${selectClass} w-full`}>
              {Object.entries(URGENCY_LABEL).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="mt-5 flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="rounded-control px-4 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!canSubmit}
          className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? 'Submitting...' : copy.submitLabel}
        </button>
      </div>
    </Modal>
  )
}

export default AssetActionModal
