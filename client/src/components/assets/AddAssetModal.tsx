import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { toastApiError } from '../../lib/api'
import { ASSET_CONDITION_LABEL, createAsset, type AssetCondition, type AssetFilters, type AssetListItem } from '../../lib/assetsApi'
import { Modal } from '../ui/Modal'
import { inputClass, labelClass, selectClass } from './constants'

interface AddAssetModalProps {
  filters: AssetFilters | undefined
  onClose: () => void
  onCreated: (asset: AssetListItem) => void
}

const AddAssetModal = ({ filters, onClose, onCreated }: AddAssetModalProps) => {
  const categories = filters?.categories ?? []
  const [name, setName] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [brand, setBrand] = useState('')
  const [model, setModel] = useState('')
  const [serialNumber, setSerialNumber] = useState('')
  const [condition, setCondition] = useState<AssetCondition>('NEW')
  const [purchaseDate, setPurchaseDate] = useState('')
  const [purchaseCost, setPurchaseCost] = useState('')
  const [warrantyExpiresAt, setWarrantyExpiresAt] = useState('')
  const [purchaseVendorId, setPurchaseVendorId] = useState('')
  const [currentLocationId, setCurrentLocationId] = useState('')
  const [specification, setSpecification] = useState('')

  const effectiveCategoryId = categoryId || categories[0]?.id || ''
  const cost = purchaseCost.replace(/,/g, '').trim()
  const costValid = cost === '' || (/^\d+(\.\d{1,2})?$/.test(cost) && Number(cost) >= 0)
  const warrantyValid = !purchaseDate || !warrantyExpiresAt || warrantyExpiresAt >= purchaseDate
  const canSubmit = name.trim().length >= 2 && Boolean(effectiveCategoryId) && costValid && warrantyValid

  const mutation = useMutation({
    mutationFn: () =>
      createAsset({
        name: name.trim(),
        categoryId: effectiveCategoryId,
        brand: brand || undefined,
        model: model || undefined,
        serialNumber: serialNumber || undefined,
        specification: specification || undefined,
        condition,
        purchaseDate: purchaseDate || undefined,
        purchaseCost: cost ? Number(cost) : undefined,
        warrantyExpiresAt: warrantyExpiresAt || undefined,
        purchaseVendorId: purchaseVendorId || undefined,
        currentLocationId: currentLocationId || undefined,
      }),
    onSuccess: onCreated,
    onError: (err) => toastApiError(err, 'Could not add the asset.'),
  })

  return (
    <Modal title="Add Asset" subtitle="Register a new asset into inventory. The asset ID is generated from the category." onClose={onClose}>
      <div className="space-y-3">
        <div>
          <label className={labelClass}>Asset Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder='e.g. MacBook Pro 16"' className={inputClass} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass}>Category</label>
            <select value={effectiveCategoryId} onChange={(e) => setCategoryId(e.target.value)} className={`${selectClass} w-full`}>
              {categories.length === 0 && <option value="">No categories set up</option>}
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>Condition</label>
            <select value={condition} onChange={(e) => setCondition(e.target.value as AssetCondition)} className={`${selectClass} w-full`}>
              {Object.entries(ASSET_CONDITION_LABEL).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass}>Brand</label>
            <input value={brand} onChange={(e) => setBrand(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Model</label>
            <input value={model} onChange={(e) => setModel(e.target.value)} className={inputClass} />
          </div>
        </div>
        <div>
          <label className={labelClass}>Serial Number</label>
          <input value={serialNumber} onChange={(e) => setSerialNumber(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Specification</label>
          <input
            value={specification}
            onChange={(e) => setSpecification(e.target.value)}
            placeholder="e.g. M3 Pro · 18GB · 512GB SSD"
            className={inputClass}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass}>Purchase Date</label>
            <input type="date" value={purchaseDate} onChange={(e) => setPurchaseDate(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Purchase Cost (₹)</label>
            <input
              value={purchaseCost}
              onChange={(e) => setPurchaseCost(e.target.value)}
              placeholder="e.g. 45000"
              inputMode="decimal"
              className={inputClass}
            />
            {!costValid && <p className="mt-1 text-xs text-danger-text">Enter an amount like 45000 or 45000.50</p>}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass}>Warranty Expiry</label>
            <input type="date" value={warrantyExpiresAt} onChange={(e) => setWarrantyExpiresAt(e.target.value)} className={inputClass} />
            {!warrantyValid && <p className="mt-1 text-xs text-danger-text">Must be after the purchase date</p>}
          </div>
          <div>
            <label className={labelClass}>Vendor</label>
            <select value={purchaseVendorId} onChange={(e) => setPurchaseVendorId(e.target.value)} className={`${selectClass} w-full`}>
              <option value="">—</option>
              {(filters?.vendors ?? []).map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className={labelClass}>Location</label>
          <select value={currentLocationId} onChange={(e) => setCurrentLocationId(e.target.value)} className={`${selectClass} w-full`}>
            <option value="">—</option>
            {(filters?.locations ?? []).map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </select>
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
          onClick={() => mutation.mutate()}
          disabled={!canSubmit || mutation.isPending}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
        >
          {mutation.isPending ? 'Adding...' : 'Add Asset'}
        </button>
      </div>
    </Modal>
  )
}

export default AddAssetModal
