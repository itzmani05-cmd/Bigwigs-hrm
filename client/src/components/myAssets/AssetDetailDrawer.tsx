import { RotateCcw, Undo2, Wrench } from 'lucide-react'
import { Drawer } from '../ui/Drawer'
import { CATEGORY_META, STATUS_STYLES } from './constants'
import type { MyAsset } from './types'

interface AssetDetailDrawerProps {
  asset: MyAsset
  onClose: () => void
  onReportIssue: () => void
  onRequestReplacement: () => void
  onReturn: () => void
}

const AssetDetailDrawer = ({ asset, onClose, onReportIssue, onRequestReplacement, onReturn }: AssetDetailDrawerProps) => {
  const CategoryIcon = CATEGORY_META[asset.category].icon

  return (
    <Drawer
      title={asset.name}
      subtitle={asset.specs}
      onClose={onClose}
      footer={
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onReportIssue}
            className="flex-1 rounded-lg border border-warning/30 px-3 py-2 text-xs font-bold text-warning-text transition hover:bg-warning/10"
          >
            <Wrench size={14} className="mr-1.5 inline-block" />
            Report an Issue
          </button>
          <button
            type="button"
            onClick={onRequestReplacement}
            className="flex-1 rounded-lg border border-info/30 px-3 py-2 text-xs font-bold text-info-text transition hover:bg-info/10"
          >
            <RotateCcw size={14} className="mr-1.5 inline-block" />
            Request Replacement
          </button>
          <button
            type="button"
            onClick={onReturn}
            className="flex-1 rounded-lg bg-danger-text px-3 py-2 text-xs font-bold text-on-primary transition hover:opacity-90"
          >
            <Undo2 size={14} className="mr-1.5 inline-block" />
            Return Asset
          </button>
        </div>
      }
    >
      <div className="flex items-center gap-3">
        <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-lg ${CATEGORY_META[asset.category].tone}`}>
          <CategoryIcon size={26} />
        </span>
        <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLES[asset.status]}`}>
          {asset.status}
        </span>
      </div>

      <dl className="mt-5 space-y-2.5 text-sm">
        {[
          ['Asset ID', asset.assetId],
          ['Category', asset.category],
          ['Assigned Date', asset.assignedDate],
        ].map(([label, value]) => (
          <div key={label} className="flex items-center justify-between gap-3">
            <dt className="text-on-surface-variant">{label}</dt>
            <dd className="font-medium text-on-surface">{value}</dd>
          </div>
        ))}
      </dl>
    </Drawer>
  )
}

export default AssetDetailDrawer
