import { useState } from 'react'
import { Modal } from '../ui/Modal'
import { CATEGORIES, inputClass, selectClass } from './constants'
import type { Asset, AssetCategory } from './types'
import { formatDate } from '../../lib/format'

interface AddAssetModalProps {
  onClose: () => void
  onAdd: (asset: Omit<Asset, 'id' | 'assetId'>) => void
}

const AddAssetModal = ({ onClose, onAdd }: AddAssetModalProps) => {
  const [name, setName] = useState('')
  const [category, setCategory] = useState<AssetCategory>('Laptop')
  const [brand, setBrand] = useState('')
  const [model, setModel] = useState('')
  const [serialNumber, setSerialNumber] = useState('')
  const [purchaseDate, setPurchaseDate] = useState('')
  const [purchaseCost, setPurchaseCost] = useState('')

  const handleSubmit = () => {
    if (!name.trim()) return
    onAdd({
      name: name.trim(),
      specs: [brand, model].filter(Boolean).join(' · ') || '—',
      category,
      brand: brand || '—',
      model: model || '—',
      serialNumber: serialNumber || '—',
      purchaseDate: purchaseDate
        ? formatDate(purchaseDate)
        : '—',
      purchaseCost: purchaseCost ? `₹${purchaseCost}` : '—',
      warrantyExpiry: '—',
      status: 'In Stock',
    })
  }

  return (
    <Modal title="Add Asset" subtitle="Register a new asset into inventory." onClose={onClose}>
      <div className="space-y-3">
        <div>
          <label className="mb-1 block text-xs font-semibold text-on-surface-variant">Asset Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. MacBook Pro 16&quot;"
            className={inputClass}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-on-surface-variant">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as AssetCategory)}
              className={`${selectClass} w-full`}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-on-surface-variant">Brand</label>
            <input value={brand} onChange={(e) => setBrand(e.target.value)} className={inputClass} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-on-surface-variant">Model</label>
            <input value={model} onChange={(e) => setModel(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-on-surface-variant">Serial Number</label>
            <input value={serialNumber} onChange={(e) => setSerialNumber(e.target.value)} className={inputClass} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-on-surface-variant">Purchase Date</label>
            <input
              type="date"
              value={purchaseDate}
              onChange={(e) => setPurchaseDate(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-on-surface-variant">Purchase Cost (₹)</label>
            <input
              value={purchaseCost}
              onChange={(e) => setPurchaseCost(e.target.value)}
              placeholder="e.g. 45,000"
              className={inputClass}
            />
          </div>
        </div>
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
          disabled={!name.trim()}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
        >
          Add Asset
        </button>
      </div>
    </Modal>
  )
}

export default AddAssetModal
