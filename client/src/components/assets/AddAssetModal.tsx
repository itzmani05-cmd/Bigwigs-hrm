import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { toastApiError } from '../../lib/api'
import {
  ASSET_CONDITION_LABEL,
  createAsset,
  updateAsset,
  type AssetCondition,
  type AssetFilters,
  type AssetInput,
  type AssetListItem,
  type AssetUpdate,
} from '../../lib/assetsApi'
import { Modal } from '../ui/Modal'
import { inputClass, labelClass, selectClass } from './constants'

interface AddAssetModalProps {
  filters: AssetFilters | undefined
  /** When given, the modal edits this asset instead of adding a new one. */
  asset?: AssetListItem
  onClose: () => void
  onSaved: (asset: AssetListItem) => void
}

/** Includes an inactive current value so editing never silently drops it. */
const withCurrent = <T extends { id: string; name: string }>(options: T[], current: { id: string; name: string } | null | undefined) =>
  current && !options.some((option) => option.id === current.id) ? [...options, current as T] : options

const AddAssetModal = ({ filters, asset, onClose, onSaved }: AddAssetModalProps) => {
  const isEdit = Boolean(asset)
  const categories = withCurrent(filters?.categories ?? [], asset?.category)
  const vendors = withCurrent(filters?.vendors ?? [], asset?.purchaseVendor)
  const locations = withCurrent(filters?.locations ?? [], asset?.location)
  const [name, setName] = useState(asset?.name ?? '')
  const [categoryId, setCategoryId] = useState(asset?.category.id ?? '')
  const [brand, setBrand] = useState(asset?.brand ?? '')
  const [model, setModel] = useState(asset?.model ?? '')
  const [serialNumber, setSerialNumber] = useState(asset?.serialNumber ?? '')
  const [condition, setCondition] = useState<AssetCondition>(asset?.condition ?? 'NEW')
  const [purchaseDate, setPurchaseDate] = useState(asset?.purchaseDate?.slice(0, 10) ?? '')
  const [purchaseCost, setPurchaseCost] = useState(asset?.purchaseCost != null ? String(asset.purchaseCost) : '')
  const [warrantyExpiresAt, setWarrantyExpiresAt] = useState(asset?.warrantyExpiresAt?.slice(0, 10) ?? '')
  const [purchaseVendorId, setPurchaseVendorId] = useState(asset?.purchaseVendor?.id ?? '')
  const [currentLocationId, setCurrentLocationId] = useState(asset?.location?.id ?? '')
  const [specification, setSpecification] = useState(asset?.specification ?? '')

  const effectiveCategoryId = categoryId || categories[0]?.id || ''
  const cost = purchaseCost.replace(/,/g, '').trim()
  const costValid = cost === '' || (/^\d+(\.\d{1,2})?$/.test(cost) && Number(cost) >= 0)
  const warrantyValid = !purchaseDate || !warrantyExpiresAt || warrantyExpiresAt >= purchaseDate
  const canSubmit = name.trim().length >= 2 && Boolean(effectiveCategoryId) && costValid && warrantyValid

  const mutation = useMutation({
    mutationFn: async () => {
      const values: Omit<AssetInput, 'assetTag'> = {
        name: name.trim(),
        categoryId: effectiveCategoryId,
        brand: brand.trim() || undefined,
        model: model.trim() || undefined,
        serialNumber: serialNumber.trim() || undefined,
        specification: specification.trim() || undefined,
        condition,
        purchaseDate: purchaseDate || undefined,
        purchaseCost: cost ? Number(cost) : undefined,
        warrantyExpiresAt: warrantyExpiresAt || undefined,
        purchaseVendorId: purchaseVendorId || undefined,
        currentLocationId: currentLocationId || undefined,
      }
      if (!asset) return createAsset(values)

      // Send only what changed (an emptied field becomes null to clear it), so
      // an untouched vendor or location that was since deactivated still saves.
      const original: Record<keyof typeof values, unknown> = {
        name: asset.name,
        categoryId: asset.category.id,
        brand: asset.brand ?? undefined,
        model: asset.model ?? undefined,
        serialNumber: asset.serialNumber ?? undefined,
        specification: asset.specification ?? undefined,
        condition: asset.condition,
        purchaseDate: asset.purchaseDate?.slice(0, 10) ?? undefined,
        purchaseCost: asset.purchaseCost ?? undefined,
        warrantyExpiresAt: asset.warrantyExpiresAt?.slice(0, 10) ?? undefined,
        purchaseVendorId: asset.purchaseVendor?.id ?? undefined,
        currentLocationId: asset.location?.id ?? undefined,
      }
      const changes: Record<string, unknown> = {}
      for (const key of Object.keys(values) as Array<keyof typeof values>) {
        if (values[key] !== original[key]) changes[key] = values[key] ?? null
      }
      return updateAsset(asset.id, changes as AssetUpdate)
    },
    onSuccess: onSaved,
    onError: (err) => toastApiError(err, isEdit ? 'Could not save the asset.' : 'Could not add the asset.'),
  })

  return (
    <Modal
      title={asset ? `Edit ${asset.assetTag}` : 'Add Asset'}
      subtitle={
        asset
          ? 'Update the asset record. Its asset ID stays the same.'
          : 'Register a new asset into inventory. The asset ID is generated from the category.'
      }
      onClose={onClose}
    >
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
              {vendors.map((v) => (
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
            {locations.map((l) => (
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
          className="rounded-control px-4 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => mutation.mutate()}
          disabled={!canSubmit || mutation.isPending}
          className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
        >
          {mutation.isPending ? (isEdit ? 'Saving...' : 'Adding...') : isEdit ? 'Save Changes' : 'Add Asset'}
        </button>
      </div>
    </Modal>
  )
}

export default AddAssetModal
