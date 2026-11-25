import type { MyAsset } from '@/features/assets/api/assets'

export { categoryMeta, REQUEST_STATUS_STYLES } from '@/features/assets/constants'

/** How an asset reads to the person holding it. */
export const myAssetStatus = (asset: Pick<MyAsset, 'status' | 'returnPending'>) => {
  if (asset.status === 'UNDER_MAINTENANCE') return { label: 'Under Service', style: 'bg-warning/10 text-warning-text' }
  if (asset.returnPending) return { label: 'Return Pending', style: 'bg-info/10 text-info-text' }
  return { label: 'In Use', style: 'bg-success/10 text-success-text' }
}

export const inputClass =
  'w-full rounded-control border border-border-base bg-surface px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'
