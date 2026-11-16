import type { ReactNode } from 'react'

export const Skeleton = ({ className = '' }: { className?: string }) => (
  <span aria-hidden="true" className={`skeleton block rounded-control ${className}`} />
)

export const SkeletonRegion = ({
  label,
  className = '',
  children,
}: {
  label: string
  className?: string
  children: ReactNode
}) => (
  <div role="status" aria-busy="true" aria-live="polite" className={className}>
    <span className="sr-only">{label}</span>
    <div aria-hidden="true" className="contents">
      {children}
    </div>
  </div>
)

const LINE_WIDTHS = ['w-full', 'w-11/12', 'w-4/5', 'w-2/3', 'w-3/4', 'w-1/2']

export const SkeletonText = ({ lines = 3, className = '' }: { lines?: number; className?: string }) => (
  <div className={`flex flex-col gap-2 ${className}`}>
    {Array.from({ length: lines }, (_, index) => (
      <Skeleton key={index} className={`h-3.5 ${index === lines - 1 && lines > 1 ? 'w-1/2' : LINE_WIDTHS[index % LINE_WIDTHS.length]}`} />
    ))}
  </div>
)

export const StatTilesSkeleton = ({
  count = 4,
  label = 'Loading summary',
  className = 'grid grid-cols-2 gap-gutter lg:grid-cols-4',
}: {
  count?: number
  label?: string
  className?: string
}) => (
  <SkeletonRegion label={label} className={className}>
    {Array.from({ length: count }, (_, index) => (
      <div key={index} className="flex min-w-0 items-start gap-3 rounded-surface border border-border-base bg-surface-container-lowest shadow-sm p-4">
        <Skeleton className="h-11 w-11 shrink-0 rounded-control" />
        <div className="min-w-0 flex-1 space-y-2 pt-1">
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-3.5 w-24" />
        </div>
      </div>
    ))}
  </SkeletonRegion>
)

const COLUMN_WIDTHS = ['w-3/4', 'w-1/2', 'w-2/3', 'w-1/3', 'w-3/5', 'w-2/5']

export const TableSkeleton = ({
  columns = 5,
  rows = 6,
  header = true,
  label = 'Loading table',
}: {
  columns?: number
  rows?: number
  header?: boolean
  label?: string
}) => {
  const template = { gridTemplateColumns: `minmax(0,2fr) repeat(${columns - 1}, minmax(0,1fr))` }
  return (
    <SkeletonRegion label={label} className="block overflow-hidden">
      {header && (
        <div className="grid gap-4 border-b border-border-base bg-surface-container-low/50 px-5 py-3" style={template}>
          {Array.from({ length: columns }, (_, index) => (
            <Skeleton key={index} className={`h-3 ${index === 0 ? 'w-24' : 'w-16'}`} />
          ))}
        </div>
      )}
      <div className="divide-y divide-border-base">
        {Array.from({ length: rows }, (_, row) => (
          <div key={row} className="anim-fade grid items-center gap-4 px-5 py-3.5" style={{ ...template, animationDelay: `${row * 45}ms` }}>
            {Array.from({ length: columns }, (_, column) =>
              column === 0 ? (
                <div key={column} className="flex min-w-0 items-center gap-3">
                  <Skeleton className="h-8 w-8 shrink-0 rounded-full" />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <Skeleton className={`h-3.5 ${COLUMN_WIDTHS[row % COLUMN_WIDTHS.length]}`} />
                    <Skeleton className="h-3 w-1/3" />
                  </div>
                </div>
              ) : (
                <Skeleton key={column} className={`h-3.5 ${COLUMN_WIDTHS[(row + column) % COLUMN_WIDTHS.length]}`} />
              ),
            )}
          </div>
        ))}
      </div>
    </SkeletonRegion>
  )
}

export const ListSkeleton = ({
  rows = 4,
  avatar = true,
  trailing = false,
  variant = 'divided',
  label = 'Loading list',
}: {
  rows?: number
  avatar?: boolean
  trailing?: boolean
  variant?: 'divided' | 'boxed'
  label?: string
}) => (
  <SkeletonRegion
    label={label}
    className={variant === 'boxed' ? 'flex flex-col gap-2.5' : 'flex flex-col divide-y divide-border-base'}
  >
    {Array.from({ length: rows }, (_, index) => (
      <div
        key={index}
        className={`flex items-center gap-3 ${variant === 'boxed' ? 'rounded-control bg-bg-subtle p-3' : 'py-2.5 first:pt-0 last:pb-0'}`}
      >
        {avatar && <Skeleton className={variant === 'boxed' ? 'h-12 w-12 shrink-0 rounded-control' : 'h-9 w-9 shrink-0 rounded-full'} />}
        <div className="min-w-0 flex-1 space-y-1.5">
          <Skeleton className={`h-3.5 ${COLUMN_WIDTHS[index % COLUMN_WIDTHS.length]}`} />
          <Skeleton className="h-3 w-1/3" />
        </div>
        {trailing && <Skeleton className="h-6 w-16 shrink-0 rounded-full" />}
      </div>
    ))}
  </SkeletonRegion>
)

export const DetailRowsSkeleton = ({ rows = 6, label = 'Loading details' }: { rows?: number; label?: string }) => (
  <SkeletonRegion label={label} className="flex flex-col gap-3">
    {Array.from({ length: rows }, (_, index) => (
      <div key={index} className="flex items-center justify-between gap-4">
        <Skeleton className="h-3.5 w-24" />
        <Skeleton className={`h-3.5 ${index % 2 ? 'w-28' : 'w-36'}`} />
      </div>
    ))}
  </SkeletonRegion>
)

export const CardSkeleton = ({
  lines = 4,
  className = '',
  label = 'Loading',
  children,
}: {
  lines?: number
  className?: string
  label?: string
  children?: ReactNode
}) => (
  <SkeletonRegion
    label={label}
    className={`block rounded-surface border border-border-base bg-surface-container-lowest p-5 shadow-sm ${className}`}
  >
    <div className="mb-4 space-y-2">
      <Skeleton className="h-4 w-40" />
      <Skeleton className="h-3 w-56 max-w-full" />
    </div>
    {children ?? <SkeletonText lines={lines} />}
  </SkeletonRegion>
)

const BAR_HEIGHTS = ['h-2/5', 'h-3/5', 'h-1/2', 'h-4/5', 'h-3/4', 'h-2/3']

export const ChartSkeleton = ({ className = 'h-64', label = 'Loading chart' }: { className?: string; label?: string }) => (
  <SkeletonRegion label={label} className={`flex items-end gap-3 px-2 ${className}`}>
    {BAR_HEIGHTS.map((height, index) => (
      <div key={index} className="flex h-full flex-1 items-end gap-1">
        <Skeleton className={`w-1/2 rounded-b-none ${height}`} />
        <Skeleton className={`w-1/2 rounded-b-none ${BAR_HEIGHTS[(index + 2) % BAR_HEIGHTS.length]}`} />
      </div>
    ))}
  </SkeletonRegion>
)

export const ChatSkeleton = ({ rows = 6 }: { rows?: number }) => (
  <SkeletonRegion label="Loading messages" className="flex flex-col gap-4">
    {Array.from({ length: rows }, (_, index) => {
      const mine = index % 3 === 2
      return (
        <div key={index} className={`flex gap-2.5 ${mine ? 'flex-row-reverse' : ''}`}>
          {!mine && <Skeleton className="h-8 w-8 shrink-0 rounded-full" />}
          <div className={`flex w-full flex-col gap-1.5 ${mine ? 'items-end' : 'items-start'}`}>
            {!mine && <Skeleton className="h-3 w-24" />}
            <Skeleton className={`h-9 rounded-bubble ${['w-3/5', 'w-2/5', 'w-1/2'][index % 3]}`} />
          </div>
        </div>
      )
    })}
  </SkeletonRegion>
)

export const DetailPageSkeleton = ({
  tiles = 0,
  label = 'Loading page',
}: {
  tiles?: number
  label?: string
}) => (
  <SkeletonRegion label={label} className="flex flex-col gap-6">
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div className="flex items-center gap-3">
        <Skeleton className="h-14 w-14 shrink-0 rounded-surface" />
        <div className="space-y-2">
          <Skeleton className="h-6 w-56 max-w-[60vw]" />
          <Skeleton className="h-3.5 w-40" />
        </div>
      </div>
      <div className="flex gap-2">
        <Skeleton className="h-9 w-24 rounded-control" />
        <Skeleton className="h-9 w-24 rounded-control" />
      </div>
    </div>
    {tiles > 0 && (
      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        {Array.from({ length: tiles }, (_, index) => (
          <div key={index} className="flex items-start gap-3 rounded-surface border border-border-base bg-surface-container-lowest shadow-sm p-4">
            <Skeleton className="h-11 w-11 shrink-0 rounded-control" />
            <div className="flex-1 space-y-2 pt-1">
              <Skeleton className="h-6 w-16" />
              <Skeleton className="h-3.5 w-24" />
            </div>
          </div>
        ))}
      </div>
    )}
    <div className="flex gap-2 border-b border-border-base pb-2">
      {Array.from({ length: 4 }, (_, index) => (
        <Skeleton key={index} className="h-5 w-20" />
      ))}
    </div>
    <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
      <div className="rounded-surface border border-border-base bg-surface-container-lowest shadow-sm p-5 lg:col-span-8">
        <Skeleton className="mb-4 h-4 w-40" />
        <SkeletonText lines={6} />
      </div>
      <div className="rounded-surface border border-border-base bg-surface-container-lowest shadow-sm p-5 lg:col-span-4">
        <Skeleton className="mb-4 h-4 w-32" />
        <div className="flex flex-col gap-3">
          {Array.from({ length: 5 }, (_, index) => (
            <div key={index} className="flex justify-between gap-4">
              <Skeleton className="h-3.5 w-20" />
              <Skeleton className="h-3.5 w-24" />
            </div>
          ))}
        </div>
      </div>
    </div>
  </SkeletonRegion>
)

/** Generic page placeholder shown while a page's code chunk downloads. */
export const PageSkeleton = () => (
  <SkeletonRegion label="Loading page" className="flex flex-col gap-6">
    <div className="flex flex-col gap-3 border-b border-border-base pb-5 sm:flex-row sm:items-start sm:justify-between">
      <div className="space-y-2">
        <Skeleton className="h-7 w-56 max-w-[60vw]" />
        <Skeleton className="h-3.5 w-80 max-w-full" />
      </div>
      <Skeleton className="h-9 w-32 rounded-control" />
    </div>
    <StatTilesSkeleton label="Loading summary" />
    <div className="flex flex-wrap gap-2">
      <Skeleton className="h-10 w-64 max-w-full rounded-control" />
      <Skeleton className="h-10 w-36 rounded-control" />
      <Skeleton className="h-10 w-36 rounded-control" />
    </div>
    <div className="rounded-surface border border-border-base bg-surface-container-lowest shadow-sm">
      <TableSkeleton columns={5} rows={6} header label="Loading page" />
    </div>
  </SkeletonRegion>
)
