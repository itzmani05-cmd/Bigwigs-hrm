import { useMutation, useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { toastApiError } from '@/shared/api/client'
import {
  ASSET_CONDITION_LABEL,
  assignAsset,
  fetchAssignableEmployees,
  resolveMaintenance,
  returnAsset,
  startMaintenance,
  type AssetCondition,
  type AssetDetail,
  type AssetFilters,
} from '@/features/assets/api/assets'
import { formatDate } from '@/shared/utils/format'
import { Modal } from '@/shared/components/ui/Modal'
import { inputClass, labelClass, selectClass } from '@/features/assets/constants'

export type LifecycleMode = 'assign' | 'return' | 'repair' | 'fixed'

interface AssetLifecycleModalProps {
  mode: LifecycleMode
  asset: {
    id: string
    name: string
    assetTag: string
    currentAssignment: { assignedDate: string; employee: { name: string } } | null
  }
  filters: AssetFilters | undefined
  onClose: () => void
  onDone: (asset: AssetDetail) => void
}

const COPY: Record<LifecycleMode, { title: string; submit: string; pending: string }> = {
  assign: { title: 'Assign Asset', submit: 'Assign', pending: 'Assigning...' },
  return: { title: 'Mark as Returned', submit: 'Mark Returned', pending: 'Saving...' },
  repair: { title: 'Send for Repair', submit: 'Send for Repair', pending: 'Saving...' },
  fixed: { title: 'Mark as Fixed', submit: 'Mark Fixed', pending: 'Saving...' },
}

const todayKey = () => {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

const SEARCH_DEBOUNCE_MS = 300

/** One form per lifecycle step that needs input: assign, return, send for repair, repair done. */
const AssetLifecycleModal = ({ mode, asset, filters, onClose, onDone }: AssetLifecycleModalProps) => {
  const copy = COPY[mode]
  const [employeeSearch, setEmployeeSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [employeeId, setEmployeeId] = useState('')
  const [date, setDate] = useState(todayKey())
  const [locationId, setLocationId] = useState('')
  const [vendorId, setVendorId] = useState('')
  const [condition, setCondition] = useState<'' | AssetCondition>('')
  const [notes, setNotes] = useState('')
  const [cost, setCost] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(employeeSearch.trim()), SEARCH_DEBOUNCE_MS)
    return () => clearTimeout(timer)
  }, [employeeSearch])

  const { data: employees = [], isFetching: searching } = useQuery({
    queryKey: ['assets', 'assignable-employees', debouncedSearch],
    queryFn: () => fetchAssignableEmployees(debouncedSearch),
    enabled: mode === 'assign',
  })

  const costValue = cost.replace(/,/g, '').trim()
  const costValid = costValue === '' || /^\d+(\.\d{1,2})?$/.test(costValue)

  const canSubmit =
    (mode === 'assign' && Boolean(employeeId) && Boolean(date)) ||
    mode === 'return' ||
    (mode === 'repair' && notes.trim().length >= 3) ||
    (mode === 'fixed' && costValid)

  const mutation = useMutation({
    mutationFn: () => {
      switch (mode) {
        case 'assign':
          return assignAsset(asset.id, {
            employeeId,
            assignedDate: date,
            locationId: locationId || undefined,
            notes: notes.trim() || undefined,
          })
        case 'return':
          return returnAsset(asset.id, { condition: condition || undefined, notes: notes.trim() || undefined })
        case 'repair':
          return startMaintenance(asset.id, { issueDescription: notes.trim(), vendorId: vendorId || undefined })
        case 'fixed':
          return resolveMaintenance(asset.id, {
            serviceCost: costValue ? Number(costValue) : undefined,
            resolutionNotes: notes.trim() || undefined,
            condition: condition || undefined,
          })
      }
    },
    onSuccess: onDone,
    onError: (err) => toastApiError(err, `Could not ${copy.title.toLowerCase()}.`),
  })

  const conditionPicker = (
    <div>
      <label className={labelClass}>Condition (optional)</label>
      <select
        value={condition}
        onChange={(e) => setCondition(e.target.value as '' | AssetCondition)}
        className={`${selectClass} w-full`}
      >
        <option value="">Unchanged</option>
        {Object.entries(ASSET_CONDITION_LABEL).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </div>
  )

  return (
    <Modal title={copy.title} subtitle={`${asset.name} (${asset.assetTag})`} onClose={onClose}>
      <div className="space-y-3">
        {mode === 'assign' && (
          <>
            <div>
              <label className={labelClass}>Employee</label>
              <input
                value={employeeSearch}
                onChange={(e) => setEmployeeSearch(e.target.value)}
                placeholder="Search by name or employee code..."
                className={inputClass}
              />
              <ul className="mt-2 max-h-48 overflow-y-auto rounded-control border border-border-base">
                {employees.length === 0 ? (
                  <li className="px-3 py-2 text-sm text-on-surface-variant">
                    {searching ? 'Searching...' : 'No matching employees'}
                  </li>
                ) : (
                  employees.map((employee) => (
                    <li key={employee.id}>
                      <button
                        type="button"
                        onClick={() => setEmployeeId(employee.id)}
                        className={`flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-sm transition hover:bg-surface-container-low ${
                          employee.id === employeeId ? 'bg-primary/10' : ''
                        }`}
                      >
                        <span className="min-w-0">
                          <span className="block truncate font-medium text-on-surface">{employee.name}</span>
                          <span className="block truncate text-xs text-on-surface-variant">
                            {[employee.employeeCode, employee.designation?.name, employee.department?.name]
                              .filter(Boolean)
                              .join(' · ')}
                          </span>
                        </span>
                        {employee.id === employeeId && (
                          <span className="text-xs font-semibold text-primary">Selected</span>
                        )}
                      </button>
                    </li>
                  ))
                )}
              </ul>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Assigned Date</label>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Location</label>
                <select
                  value={locationId}
                  onChange={(e) => setLocationId(e.target.value)}
                  className={`${selectClass} w-full`}
                >
                  <option value="">—</option>
                  {(filters?.locations ?? []).map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </>
        )}

        {mode === 'return' && asset.currentAssignment && (
          <>
            <p className="text-sm text-on-surface-variant">
              Taking this asset back from{' '}
              <span className="font-semibold text-on-surface">{asset.currentAssignment.employee.name}</span>, assigned
              on {formatDate(asset.currentAssignment.assignedDate)}.
            </p>
            {conditionPicker}
          </>
        )}

        {mode === 'repair' && (
          <div>
            <label className={labelClass}>Repair Vendor (optional)</label>
            <select value={vendorId} onChange={(e) => setVendorId(e.target.value)} className={`${selectClass} w-full`}>
              <option value="">In-house</option>
              {(filters?.vendors ?? []).map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {mode === 'fixed' && (
          <>
            <div>
              <label className={labelClass}>Service Cost (₹, optional)</label>
              <input
                value={cost}
                onChange={(e) => setCost(e.target.value)}
                inputMode="decimal"
                className={inputClass}
              />
              {!costValid && <p className="mt-1 text-xs text-danger-text">Enter an amount like 1500 or 1500.50</p>}
            </div>
            {conditionPicker}
          </>
        )}

        <div>
          <label className={labelClass}>
            {mode === 'repair'
              ? 'Issue Description'
              : mode === 'fixed'
                ? 'Resolution Notes (optional)'
                : 'Notes (optional)'}
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            placeholder={mode === 'repair' ? 'What is wrong with the asset?' : undefined}
            className={inputClass}
          />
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
          {mutation.isPending ? copy.pending : copy.submit}
        </button>
      </div>
    </Modal>
  )
}

export default AssetLifecycleModal
