import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export const ViewAllLink = ({ to, onClick }: { to?: string; onClick?: () => void }) =>
  to ? (
    <Link to={to} className="shrink-0 text-caption font-semibold text-primary hover:underline">
      View All
    </Link>
  ) : (
    <button
      type="button"
      onClick={onClick}
      className="shrink-0 text-caption font-semibold text-primary hover:underline"
    >
      View All
    </button>
  )

const SectionHeader = ({ title, action }: { title: string; action?: ReactNode }) => (
  <div className="flex items-center justify-between gap-3">
    <h2 className="text-section-heading text-on-surface">{title}</h2>
    {action}
  </div>
)

export default SectionHeader
