export interface AssetCount {
  _count?: { assets: number }
}

export const AssetCountCell = ({ row }: { row: AssetCount }) => (
  <span className="whitespace-nowrap text-on-surface-variant">
    {row._count?.assets ?? 0} {row._count?.assets === 1 ? 'asset' : 'assets'}
  </span>
)

export const Primary = ({ title, detail }: { title: string; detail?: string | null }) => (
  <div className="min-w-0">
    <p className="font-semibold text-on-surface">{title}</p>
    {detail && <p className="truncate text-xs text-on-surface-variant">{detail}</p>}
  </div>
)
