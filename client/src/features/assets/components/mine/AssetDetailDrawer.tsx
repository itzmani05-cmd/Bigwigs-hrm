import { RotateCcw, Undo2, Wrench } from 'lucide-react'
import { ASSET_CONDITION_LABEL, assetSpecLine, type MyAsset } from '@/features/assets/api/assets'
import { formatDate } from '@/shared/utils/format'
import { Drawer } from '@/shared/components/ui/Drawer'
import { categoryMeta, myAssetStatus } from '@/features/assets/constants/mine'

interface AssetDetailDrawerProps {
  asset: MyAsset
  onClose: () => void
  onReportIssue: () => void
  onRequestReplacement: () => void
  onReturn: () => void
}

const AssetDetailDrawer = ({
  asset,
  onClose,
  onReportIssue,
  onRequestReplacement,
  onReturn,
}: AssetDetailDrawerProps) => {
  const meta = categoryMeta(asset.category.code)
  const CategoryIcon = meta.icon
  const status = myAssetStatus(asset)
  // Nothing more to ask for while it's in the repair shop or already on its way back.
  const canReport = asset.status !== 'UNDER_MAINTENANCE' && !asset.returnPending

  return (
    <Drawer
      title={asset.name}
      subtitle={assetSpecLine(asset)}
      onClose={onClose}
      footer={
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onReportIssue}
            disabled={!canReport}
            className="flex-1 rounded-control border border-warning/30 px-3 py-2 text-xs font-bold text-warning-text transition hover:bg-warning/10 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Wrench size={14} className="mr-1.5 inline-block" />
            Report an Issue
          </button>
          <button
            type="button"
            onClick={onRequestReplacement}
            disabled={asset.returnPending}
            className="flex-1 rounded-control border border-info/30 px-3 py-2 text-xs font-bold text-info-text transition hover:bg-info/10 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RotateCcw size={14} className="mr-1.5 inline-block" />
            Request Replacement
          </button>
          <button
            type="button"
            onClick={onReturn}
            disabled={asset.returnPending}
            className="flex-1 rounded-control bg-danger-text px-3 py-2 text-xs font-bold text-on-primary transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Undo2 size={14} className="mr-1.5 inline-block" />
            Return Asset
          </button>
        </div>
      }
    >
      <div className="flex items-center gap-3">
        <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-control ${meta.tone}`}>
          <CategoryIcon size={26} />
        </span>
        <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${status.style}`}>
          {status.label}
        </span>
      </div>

      <dl className="mt-5 space-y-2.5 text-sm">
        {[
          ['Asset ID', asset.assetTag],
          ['Category', asset.category.name],
          ['Serial Number', asset.serialNumber ?? '—'],
          ['Specification', asset.specification ?? '—'],
          ['Condition', ASSET_CONDITION_LABEL[asset.condition]],
          ['Location', asset.location?.name ?? '—'],
          ['Assigned Date', formatDate(asset.assignedDate)],
          ['Warranty Expiry', formatDate(asset.warrantyExpiresAt)],
        ].map(([label, value]) => (
          <div key={label} className="flex items-start justify-between gap-3">
            <dt className="shrink-0 text-on-surface-variant">{label}</dt>
            <dd className="text-right font-medium text-on-surface">{value}</dd>
          </div>
        ))}
      </dl>
    </Drawer>
  )
}

export default AssetDetailDrawer
