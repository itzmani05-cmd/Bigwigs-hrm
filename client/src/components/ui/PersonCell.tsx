import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Avatar from './Avatar'

interface PersonCellProps {
  name: string
  /** Photo URL (see employeePhotoSrc); falls back to initials. */
  src?: string | null
  /** Keeps a person's avatar color steady; pass the row index or a hash. */
  seed?: number
  /** Second line, e.g. "SHF203 · kriti@company.com". */
  secondary?: ReactNode
  /** Makes the name a link. */
  to?: string
  size?: 'xs' | 'sm' | 'md'
}

/** Avatar + name + one muted line: the identity cell used in people tables. */
const PersonCell = ({ name, src, seed, secondary, to, size = 'xs' }: PersonCellProps) => (
  <div className="flex items-center gap-3">
    <Avatar name={name} src={src} seed={seed} size={size} />
    <div className="min-w-0">
      {to ? (
        <Link to={to} className="font-semibold text-on-surface hover:text-primary hover:underline">
          {name}
        </Link>
      ) : (
        <span className="font-semibold text-on-surface">{name}</span>
      )}
      {secondary && <p className="truncate text-xs text-on-surface-variant">{secondary}</p>}
    </div>
  </div>
)

export default PersonCell
