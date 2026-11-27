import { differenceInDays } from 'date-fns'
import { RotateCcw, Undo2, Wrench } from 'lucide-react'
import { ASSET_CONDITION_LABEL, type MyAsset } from '@/features/assets/api/assets'
import { formatDate } from '@/shared/utils/format'
import { EmptyState } from '@/shared/components/ui/States'
import { categoryMeta, myAssetStatus } from '@/features/assets/constants/mine'
import type { ActionModalMode } from '@/features/assets/types/mine'

const STATUS_DOT: Record<string, string> = {
  'In Use': 'bg-success',
  'Under Service': 'bg-warning',
  'Return Pending': 'bg-info',
}

/**"Till Oct 2028", amber once it is within six months of running out (or already has). */
const warrantyOf = (expiresAt: string | null) => {
  if (!expiresAt) return { text: '—', tone: '' }
  const date = new Date(expiresAt)
  const daysLeft = differenceInDays(date, new Date())
  const text = `${daysLeft < 0 ? 'Ended' : 'Till'} ${date.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}`
  return { text, tone: daysLeft < 0 ? 'text-danger-text' : daysLeft <= 183 ? 'text-warning-text' : '' }
}

const pillButton =
  'flex h-9 items-center gap-1.5 rounded-full border border-border-base bg-header px-3.5 text-[13px] font-semibold text-on-surface transition-colors hover:bg-page disabled:cursor-not-allowed disabled:opacity-50'

const MyAssetCard = ({
  asset,
  onAction,
  onDetails,
}: {
  asset: MyAsset
  onAction: (mode: ActionModalMode, assetId: string) => void
  onDetails: (assetId: string) => void
}) => {
  const Icon = categoryMeta(asset.category.code).icon
  const status = myAssetStatus(asset)
  const warranty = warrantyOf(asset.warrantyExpiresAt)
  // Nothing more to ask for while it's in the repair shop or already on its way back.
  const canAct = asset.status !== 'UNDER_MAINTENANCE' && !asset.returnPending
  const facts = [
    { label: 'Assigned', value: formatDate(asset.assignedDate), tone: '' },
    { label: 'Condition', value: ASSET_CONDITION_LABEL[asset.condition] ?? asset.condition, tone: '' },
    { label: 'Warranty', value: warranty.text, tone: warranty.tone },
  ]

  return (
    <article className="flex flex-col rounded-[20px] border border-border-soft bg-surface-container-lowest p-5">
      <header className="flex items-start gap-3.5">
        <span
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[16px] bg-sidebar-active text-sidebar-accent"
          aria-hidden="true"
        >
          <Icon size={24} strokeWidth={1.7} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted">{asset.category.name}</p>
          <h3 className="mt-0.5 text-lg font-semibold leading-tight text-on-surface">{asset.name}</h3>
          <p className="mt-0.5 truncate text-[13px] text-ink-muted">
            {asset.assetTag}
            {asset.serialNumber ? ` · S/N ${asset.serialNumber}` : ''}
          </p>
        </div>
        <span
          className={`flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${status.style}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[status.label] ?? 'bg-outline'}`} aria-hidden="true" />
          {status.label}
        </span>
      </header>

      <dl className="mt-4 grid grid-cols-3 border-y border-border-soft">
        {facts.map((fact, index) => (
          <div key={fact.label} className={`py-3 ${index > 0 ? 'border-l border-border-soft pl-4' : ''}`}>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.07em] text-ink-muted">{fact.label}</dt>
            <dd className={`mt-0.5 text-sm font-semibold text-on-surface ${fact.tone}`}>{fact.value}</dd>
          </div>
        ))}
      </dl>

      <footer className="mt-4 flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => onAction('issue', asset.id)} disabled={!canAct} className={pillButton}>
          <Wrench size={14} strokeWidth={1.8} />
          Report issue
        </button>
        <button
          type="button"
          onClick={() => onAction('replacement', asset.id)}
          disabled={!canAct}
          className={pillButton}
        >
          <RotateCcw size={14} strokeWidth={1.8} />
          Replace
        </button>
        <button type="button" onClick={() => onAction('return', asset.id)} disabled={!canAct} className={pillButton}>
          <Undo2 size={14} strokeWidth={1.8} />
          Return
        </button>
        <button
          type="button"
          onClick={() => onDetails(asset.id)}
          className="ml-auto text-sm font-semibold text-sidebar-accent hover:underline"
        >
          Details →
        </button>
      </footer>
    </article>
  )
}

/** The signed-in person's assigned equipment, one card each. */
const MyAssetCards = ({
  assets,
  onAction,
  onDetails,
}: {
  assets: MyAsset[]
  onAction: (mode: ActionModalMode, assetId: string) => void
  onDetails: (assetId: string) => void
}) =>
  assets.length === 0 ? (
    <div className="rounded-[20px] border border-border-soft bg-surface-container-lowest p-5">
      <EmptyState message="No assets are currently assigned to you." />
    </div>
  ) : (
    <div className="grid grid-cols-1 gap-5 2xl:grid-cols-2">
      {assets.map((asset) => (
        <MyAssetCard key={asset.id} asset={asset} onAction={onAction} onDetails={onDetails} />
      ))}
    </div>
  )

export default MyAssetCards
