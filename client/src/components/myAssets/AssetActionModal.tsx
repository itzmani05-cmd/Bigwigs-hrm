import { useState } from 'react'
import { Modal } from '../ui/Modal'
import { CATEGORIES, inputClass, selectClass, textareaClass } from './constants'
import type { ActionModalMode, MyAsset, MyAssetCategory, Urgency } from './types'

export interface AssetActionSubmission {
  assetId?: string
  category?: MyAssetCategory
  reason: string
  urgency?: Urgency
}

interface AssetActionModalProps {
  mode: ActionModalMode
  assets: MyAsset[]
  presetAssetId?: string
  onClose: () => void
  onSubmit: (data: AssetActionSubmission) => void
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
    subtitle: 'Initiate a return for an asset you no longer need.',
    submitLabel: 'Return Asset',
    reasonLabel: 'Notes (optional)',
  },
}

const AssetActionModal = ({ mode, assets, presetAssetId, onClose, onSubmit }: AssetActionModalProps) => {
  const copy = MODE_COPY[mode]
  const needsAssetPicker = mode !== 'new'
  const presetAsset = presetAssetId ? assets.find((a) => a.id === presetAssetId) : undefined

  const [assetId, setAssetId] = useState(presetAssetId ?? assets[0]?.id ?? '')
  const [category, setCategory] = useState<MyAssetCategory>('Laptop')
  const [reason, setReason] = useState('')
  const [urgency, setUrgency] = useState<Urgency>('Medium')

  const canSubmit = mode === 'return' ? Boolean(assetId) : Boolean(reason.trim()) && (mode !== 'new' ? Boolean(assetId) : true)

  const handleSubmit = () => {
    if (!canSubmit) return
    onSubmit({
      assetId: needsAssetPicker ? assetId : undefined,
      category: mode === 'new' ? category : undefined,
      reason: reason.trim() || (mode === 'return' ? 'No longer needed' : ''),
      urgency: mode !== 'return' ? urgency : undefined,
    })
  }

  return (
    <Modal title={copy.title} subtitle={copy.subtitle} onClose={onClose}>
      <div className="space-y-3">
        {mode === 'new' && (
          <div>
            <label className="mb-1 block text-xs font-semibold text-on-surface-variant">Asset Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value as MyAssetCategory)} className={`${selectClass} w-full`}>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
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
                {presetAsset.name} <span className="text-on-surface-variant">({presetAsset.assetId})</span>
              </div>
            ) : (
              <select value={assetId} onChange={(e) => setAssetId(e.target.value)} className={`${selectClass} w-full`}>
                {assets.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} ({a.assetId})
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
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
        )}
      </div>

      <div className="mt-5 flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg px-4 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!canSubmit}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
        >
          {copy.submitLabel}
        </button>
      </div>
    </Modal>
  )
}

export default AssetActionModal
