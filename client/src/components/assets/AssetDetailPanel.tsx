import { Download, FileText, X } from 'lucide-react'
import Avatar from '../ui/Avatar'
import { Card } from '../ui/Card'
import { EmptyState } from '../ui/States'
import { buildHistory } from './assetHistory'
import { CATEGORY_META, STATUS_STYLES } from './constants'
import { DETAIL_TABS, type Asset, type DetailTab } from './types'

interface AssetDetailPanelProps {
  asset: Asset
  detailTab: DetailTab
  onDetailTabChange: (tab: DetailTab) => void
  onClose: () => void
  onMarkReturned: (id: string) => void
  onSendForRepair: (id: string) => void
  onRetire: (id: string) => void
  onRestore: (id: string) => void
}

const AssetDetailPanel = ({
  asset,
  detailTab,
  onDetailTabChange,
  onClose,
  onMarkReturned,
  onSendForRepair,
  onRetire,
  onRestore,
}: AssetDetailPanelProps) => {
  const CategoryIcon = CATEGORY_META[asset.category].icon

  return (
    <Card className="p-0">
      <div className="flex items-start justify-between gap-2 border-b border-border-base p-4">
        <div className="flex items-center gap-3">
          <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-lg ${CATEGORY_META[asset.category].tone}`}>
            <CategoryIcon size={26} />
          </span>
          <div className="min-w-0">
            <p className="font-bold text-on-surface">{asset.name}</p>
            <p className="text-xs text-on-surface-variant">{asset.specs}</p>
            <span className={`mt-1 inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${STATUS_STYLES[asset.status]}`}>
              {asset.status}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-1.5 text-on-surface-variant transition hover:bg-surface-container-low hover:text-on-surface"
          aria-label="Close details"
        >
          <X size={18} />
        </button>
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
              ['Asset ID', asset.assetId],
              ['Category', asset.category],
              ['Brand', asset.brand],
              ['Model', asset.model],
              ['Serial Number', asset.serialNumber],
              ['Purchase Date', asset.purchaseDate],
              ['Purchase Cost', asset.purchaseCost],
              ['Warranty Expiry', asset.warrantyExpiry],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between gap-3">
                <dt className="text-on-surface-variant">{label}</dt>
                <dd className="font-medium text-on-surface">{value}</dd>
              </div>
            ))}
            <div className="flex items-center justify-between gap-3">
              <dt className="text-on-surface-variant">Status</dt>
              <dd>
                <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLES[asset.status]}`}>
                  {asset.status}
                </span>
              </dd>
            </div>
          </dl>
        )}

        {detailTab === 'Assignment' && (
          <div className="space-y-4">
            {asset.assignedTo ? (
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-on-surface">Current Assignment</h3>
                  <button type="button" className="text-xs font-semibold text-primary hover:underline">
                    View Employee
                  </button>
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <Avatar name={asset.assignedTo.name} size="md" />
                  <div className="min-w-0">
                    <p className="font-semibold text-on-surface">{asset.assignedTo.name}</p>
                    <p className="text-xs text-on-surface-variant">{asset.assignedTo.role}</p>
                  </div>
                </div>
                <dl className="mt-3 space-y-2 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-on-surface-variant">Assigned Date</dt>
                    <dd className="font-medium text-on-surface">{asset.assignedTo.assignedDate}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-on-surface-variant">Department</dt>
                    <dd className="font-medium text-on-surface">{asset.assignedTo.department}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-on-surface-variant">Location</dt>
                    <dd className="font-medium text-on-surface">{asset.assignedTo.location}</dd>
                  </div>
                </dl>
              </div>
            ) : (
              <EmptyState
                message={
                  asset.status === 'Retired'
                    ? 'This asset has been retired and cannot be assigned.'
                    : 'This asset is not currently assigned to anyone.'
                }
              />
            )}
          </div>
        )}

        {detailTab === 'History' && (
          <ul className="space-y-4">
            {buildHistory(asset).map((event, index, all) => (
              <li key={`${event.label}-${index}`} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                  {index < all.length - 1 && <span className="mt-1 w-px flex-1 bg-border-base" />}
                </div>
                <div className="pb-1">
                  <p className="text-sm font-medium text-on-surface">{event.label}</p>
                  <p className="text-xs text-on-surface-variant">{event.date}</p>
                </div>
              </li>
            ))}
          </ul>
        )}

        {detailTab === 'Files' && (
          <ul className="space-y-2">
            {[`Invoice_${asset.assetId}.pdf`, `Warranty_Card_${asset.assetId}.pdf`, `Asset_Photo_${asset.assetId}.jpg`].map((file) => (
              <li key={file} className="flex items-center justify-between gap-2 rounded-lg border border-border-base px-3 py-2">
                <div className="flex min-w-0 items-center gap-2">
                  <FileText size={16} className="shrink-0 text-on-surface-variant" />
                  <span className="truncate text-sm text-on-surface">{file}</span>
                </div>
                <Download size={15} className="shrink-0 text-on-surface-variant" />
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex flex-wrap gap-2 border-t border-border-base p-4">
        {asset.status === 'Assigned' && (
          <>
            <button
              type="button"
              onClick={() => onMarkReturned(asset.id)}
              className="flex-1 whitespace-nowrap rounded-lg border border-info/30 px-3 py-2 text-xs font-bold text-info-text transition hover:bg-info/10"
            >
              Mark as Returned
            </button>
            <button
              type="button"
              onClick={() => onSendForRepair(asset.id)}
              className="flex-1 whitespace-nowrap rounded-lg border border-warning/30 px-3 py-2 text-xs font-bold text-warning-text transition hover:bg-warning/10"
            >
              Send for Repair
            </button>
            <button
              type="button"
              onClick={() => onRetire(asset.id)}
              className="flex-1 whitespace-nowrap rounded-lg bg-danger-text px-3 py-2 text-xs font-bold text-on-primary transition hover:opacity-90"
            >
              Retire Asset
            </button>
          </>
        )}
        {asset.status === 'In Stock' && (
          <>
            <button
              type="button"
              onClick={() => onSendForRepair(asset.id)}
              className="flex-1 whitespace-nowrap rounded-lg border border-warning/30 px-3 py-2 text-xs font-bold text-warning-text transition hover:bg-warning/10"
            >
              Send for Repair
            </button>
            <button
              type="button"
              onClick={() => onRetire(asset.id)}
              className="flex-1 whitespace-nowrap rounded-lg bg-danger-text px-3 py-2 text-xs font-bold text-on-primary transition hover:opacity-90"
            >
              Retire Asset
            </button>
          </>
        )}
        {asset.status === 'Maintenance' && (
          <>
            <button
              type="button"
              onClick={() => onRestore(asset.id)}
              className="flex-1 whitespace-nowrap rounded-lg border border-success/30 px-3 py-2 text-xs font-bold text-success-text transition hover:bg-success/10"
            >
              Mark as Fixed
            </button>
            <button
              type="button"
              onClick={() => onRetire(asset.id)}
              className="flex-1 whitespace-nowrap rounded-lg bg-danger-text px-3 py-2 text-xs font-bold text-on-primary transition hover:opacity-90"
            >
              Retire Asset
            </button>
          </>
        )}
        {asset.status === 'Retired' && (
          <button
            type="button"
            onClick={() => onRestore(asset.id)}
            className="flex-1 whitespace-nowrap rounded-lg border border-border-base px-3 py-2 text-xs font-bold text-on-surface-variant transition hover:bg-surface-container-low"
          >
            Restore to Stock
          </button>
        )}
      </div>
    </Card>
  )
}

export default AssetDetailPanel
