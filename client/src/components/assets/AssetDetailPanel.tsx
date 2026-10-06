import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Download, FileText, Pencil, Trash2, Upload, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { toast } from 'sonner'
import { useConfirm } from '../../context/confirmContext'
import { getApiErrorMessage, toastApiError } from '../../lib/api'
import {
  ASSET_CONDITION_LABEL,
  ASSET_STATUS_LABEL,
  assetSpecLine,
  deleteAssetDocument,
  downloadAssetDocument,
  fetchAsset,
  invalidateAssets,
  uploadAssetDocument,
  type AssetDetail,
} from '../../lib/assetsApi'
import { formatDate, formatDateTime } from '../../lib/format'
import Avatar from '../ui/Avatar'
import { Card } from '../ui/Card'
import { EmptyState, ErrorState } from '../ui/States'
import { DetailRowsSkeleton } from '../ui/Skeleton'
import { ACTION_LABEL, availableActions } from './assetActions'
import { categoryMeta, selectClass, STATUS_STYLES } from './constants'
import { DETAIL_TABS, type AssetAction, type DetailTab } from './types'
import { useAssetAccess } from './useAssetAccess'
import { employeePhotoSrc } from '../../lib/employeePhoto'
import { MAX_UPLOAD_LABEL, uploadSizeError } from '../../lib/uploads'

interface AssetDetailPanelProps {
  assetId: string
  detailTab: DetailTab
  onDetailTabChange: (tab: DetailTab) => void
  onClose: () => void
  onAction: (asset: AssetDetail, action: AssetAction) => void
  /** Opens the edit form; omitted when the user can't edit assets. */
  onEdit?: (asset: AssetDetail) => void
  /** Asks to delete the asset; omitted when the user can't delete assets. */
  onDelete?: (asset: AssetDetail) => void
  deleting?: boolean
}

const ACTION_STYLES: Record<AssetAction, string> = {
  assign: 'border border-primary/30 text-primary hover:bg-primary/10',
  return: 'border border-info/30 text-info-text hover:bg-info/10',
  repair: 'border border-warning/30 text-warning-text hover:bg-warning/10',
  fixed: 'border border-success/30 text-success-text hover:bg-success/10',
  retire: 'bg-danger-text text-on-primary hover:opacity-90',
  restore: 'border border-border-base text-on-surface-variant hover:bg-surface-container-low',
}

const DOCUMENT_TYPES = ['Invoice', 'Warranty', 'Photo', 'Other']

const formatSize = (bytes: number | null) => {
  if (!bytes) return ''
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

const AssetDetailPanel = ({
  assetId,
  detailTab,
  onDetailTabChange,
  onClose,
  onAction,
  onEdit,
  onDelete,
  deleting,
}: AssetDetailPanelProps) => {
  const can = useAssetAccess()
  const confirm = useConfirm()
  const queryClient = useQueryClient()
  const fileInput = useRef<HTMLInputElement>(null)
  const [documentType, setDocumentType] = useState(DOCUMENT_TYPES[0])

  const { data: asset, isLoading, error } = useQuery({
    queryKey: ['assets', 'detail', assetId],
    queryFn: () => fetchAsset(assetId),
  })

  const uploadMutation = useMutation({
    mutationFn: (file: File) => uploadAssetDocument(assetId, file, documentType),
    onSuccess: () => {
      invalidateAssets(queryClient)
      toast.success('Document uploaded')
    },
    onError: (err) => toastApiError(err, 'Could not upload the document.'),
  })

  const deleteMutation = useMutation({
    mutationFn: deleteAssetDocument,
    onSuccess: () => {
      invalidateAssets(queryClient)
      toast.success('Document deleted')
    },
    onError: (err) => toastApiError(err, 'Could not delete the document.'),
  })

  const closeButton = (
    <button
      type="button"
      onClick={onClose}
      className="rounded-lg p-1.5 text-on-surface-variant transition hover:bg-surface-container-low hover:text-on-surface"
      aria-label="Close details"
    >
      <X size={18} />
    </button>
  )

  if (isLoading || error || !asset) {
    return (
      <Card>
        <div className="flex justify-end">{closeButton}</div>
        {isLoading ? <DetailRowsSkeleton label="Loading asset" /> : <ErrorState message={getApiErrorMessage(error, 'Could not load this asset.')} />}
      </Card>
    )
  }

  const meta = categoryMeta(asset.category.code)
  const CategoryIcon = meta.icon
  const holder = asset.currentAssignment
  const actions = availableActions(asset, can)

  return (
    <Card className="p-0">
      <div className="flex items-start justify-between gap-2 border-b border-border-base p-4">
        <div className="flex items-center gap-3">
          <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-lg ${meta.tone}`}>
            <CategoryIcon size={26} />
          </span>
          <div className="min-w-0">
            <p className="font-bold text-on-surface">{asset.name}</p>
            <p className="text-xs text-on-surface-variant">{assetSpecLine(asset)}</p>
            <span className={`mt-1 inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${STATUS_STYLES[asset.status]}`}>
              {ASSET_STATUS_LABEL[asset.status]}
            </span>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          {onEdit && (
            <button
              type="button"
              onClick={() => onEdit(asset)}
              className="rounded-lg p-1.5 text-on-surface-variant transition hover:bg-surface-container-low hover:text-primary"
              aria-label={`Edit ${asset.name}`}
              title="Edit asset"
            >
              <Pencil size={16} />
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              onClick={() => onDelete(asset)}
              disabled={deleting}
              className="rounded-lg p-1.5 text-on-surface-variant transition hover:bg-danger/10 hover:text-danger-text disabled:opacity-50"
              aria-label={`Delete ${asset.name}`}
              title="Delete asset"
            >
              <Trash2 size={16} />
            </button>
          )}
          {closeButton}
        </div>
      </div>

      <div className="flex items-center gap-1 overflow-x-auto border-b border-border-base px-4">
        {DETAIL_TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => onDetailTabChange(t)}
            className={`shrink-0 border-b-2 px-2.5 py-2.5 text-sm font-semibold transition ${
              detailTab === t ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="p-4">
        {detailTab === 'Details' && (
          <dl className="space-y-2.5 text-sm">
            {[
              ['Asset ID', asset.assetTag],
              ['Category', asset.category.name],
              ['Brand', asset.brand ?? '—'],
              ['Model', asset.model ?? '—'],
              ['Serial Number', asset.serialNumber ?? '—'],
              ['Specification', asset.specification ?? '—'],
              ['Condition', ASSET_CONDITION_LABEL[asset.condition]],
              ['Location', asset.location?.name ?? '—'],
              ['Purchase Date', formatDate(asset.purchaseDate)],
              ['Purchase Cost', asset.purchaseCost === null ? '—' : `₹${asset.purchaseCost.toLocaleString('en-IN')}`],
              ['Vendor', asset.purchaseVendor?.name ?? '—'],
              ['Warranty Expiry', formatDate(asset.warrantyExpiresAt)],
            ].map(([label, value]) => (
              <div key={label} className="flex items-start justify-between gap-3">
                <dt className="shrink-0 text-on-surface-variant">{label}</dt>
                <dd className="text-right font-medium text-on-surface">{value}</dd>
              </div>
            ))}
            {asset.openMaintenance && (
              <div className="mt-3 rounded-lg border border-danger/20 bg-danger/5 p-3">
                <p className="text-xs font-semibold text-danger-text">
                  Under repair since {formatDate(asset.openMaintenance.reportedAt)}
                  {asset.openMaintenance.vendor ? ` · ${asset.openMaintenance.vendor.name}` : ''}
                </p>
                <p className="mt-1 text-sm text-on-surface">{asset.openMaintenance.issueDescription}</p>
              </div>
            )}
          </dl>
        )}

        {detailTab === 'Assignment' &&
          (holder ? (
            <div>
              <h3 className="text-sm font-bold text-on-surface">Current Assignment</h3>
              <div className="mt-3 flex items-center gap-3">
                <Avatar name={holder.employee.name} src={employeePhotoSrc(holder.employee.id, holder.employee.profilePhotoUrl)} size="md" />
                <div className="min-w-0">
                  <p className="font-semibold text-on-surface">{holder.employee.name}</p>
                  <p className="text-xs text-on-surface-variant">
                    {[holder.employee.designation?.name, holder.employee.employeeCode].filter(Boolean).join(' · ')}
                  </p>
                </div>
              </div>
              <dl className="mt-3 space-y-2 text-sm">
                {[
                  ['Assigned Date', formatDate(holder.assignedDate)],
                  ['Department', holder.employee.department?.name ?? '—'],
                  ['Location', holder.location?.name ?? holder.employee.workLocation ?? '—'],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-3">
                    <dt className="text-on-surface-variant">{label}</dt>
                    <dd className="font-medium text-on-surface">{value}</dd>
                  </div>
                ))}
              </dl>
              {holder.notes && <p className="mt-3 whitespace-pre-line text-sm text-on-surface-variant">{holder.notes}</p>}
            </div>
          ) : (
            <EmptyState
              message={
                asset.status === 'RETIRED'
                  ? 'This asset has been retired and cannot be assigned.'
                  : 'This asset is not currently assigned to anyone.'
              }
            />
          ))}

        {detailTab === 'History' && (
          <ul className="space-y-4">
            {asset.history.map((event, index, all) => (
              <li key={`${event.type}-${event.timestamp}-${index}`} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                  {index < all.length - 1 && <span className="mt-1 w-px flex-1 bg-border-base" />}
                </div>
                <div className="min-w-0 pb-1">
                  <p className="text-sm font-medium text-on-surface">{event.label}</p>
                  {event.detail && <p className="text-xs text-on-surface-variant">{event.detail}</p>}
                  <p className="text-xs text-on-surface-variant">
                    {event.type === 'ASSIGNED' || event.type === 'RETURNED' ? formatDate(event.timestamp) : formatDateTime(event.timestamp)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}

        {detailTab === 'Files' && (
          <div className="space-y-3">
            {can.update && (
              <div className="flex items-center gap-2">
                <select value={documentType} onChange={(e) => setDocumentType(e.target.value)} className={selectClass}>
                  {DOCUMENT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => fileInput.current?.click()}
                  disabled={uploadMutation.isPending}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-primary/30 px-3 py-2 text-sm font-semibold text-primary transition hover:bg-primary/10 disabled:opacity-50"
                >
                  <Upload size={14} />
                  {uploadMutation.isPending ? 'Uploading...' : `Upload File (max ${MAX_UPLOAD_LABEL})`}
                </button>
                <input
                  ref={fileInput}
                  type="file"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    e.target.value = ''
                    if (!file) return
                    const tooLarge = uploadSizeError(file)
                    if (tooLarge) toast.error(tooLarge)
                    else uploadMutation.mutate(file)
                  }}
                />
              </div>
            )}
            {asset.documents.length === 0 ? (
              <EmptyState message="No documents uploaded for this asset." />
            ) : (
              <ul className="space-y-2">
                {asset.documents.map((document) => (
                  <li key={document.id} className="flex items-center justify-between gap-2 rounded-lg border border-border-base px-3 py-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <FileText size={16} className="shrink-0 text-on-surface-variant" />
                      <div className="min-w-0">
                        <p className="truncate text-sm text-on-surface">{document.documentName}</p>
                        <p className="text-xs text-on-surface-variant">
                          {[document.documentType, formatSize(document.fileSize), formatDate(document.uploadedAt)].filter(Boolean).join(' · ')}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => downloadAssetDocument(document).catch((err) => toastApiError(err, 'Could not download the file.'))}
                        className="rounded-md p-1.5 text-on-surface-variant transition hover:bg-surface-container-low hover:text-on-surface"
                        aria-label={`Download ${document.documentName}`}
                      >
                        <Download size={15} />
                      </button>
                      {can.update && (
                        <button
                          type="button"
                          onClick={async () => {
                            const ok = await confirm({
                              title: `Delete ${document.documentName}?`,
                              message: 'The file will be removed permanently.',
                              confirmLabel: 'Delete',
                            })
                            if (ok) deleteMutation.mutate(document.id)
                          }}
                          className="rounded-md p-1.5 text-on-surface-variant transition hover:bg-danger/10 hover:text-danger-text"
                          aria-label={`Delete ${document.documentName}`}
                        >
                          <Trash2 size={15} />
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      {actions.length > 0 && (
        <div className="flex flex-wrap gap-2 border-t border-border-base p-4">
          {actions.map((action) => (
            <button
              key={action}
              type="button"
              onClick={() => onAction(asset, action)}
              className={`flex-1 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-bold transition ${ACTION_STYLES[action]}`}
            >
              {ACTION_LABEL[action]}
            </button>
          ))}
        </div>
      )}
    </Card>
  )
}

export default AssetDetailPanel
