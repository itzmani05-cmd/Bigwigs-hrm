import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export interface BreadcrumbItem {
  label: string
  to?: string
}

const InvoiceBreadcrumb = ({ trail }: { trail: (string | BreadcrumbItem)[] }) => (
  <div className="flex items-center gap-1.5 text-caption text-on-surface-variant">
    <Link to="/invoice-billing" className="hover:text-primary">
      Invoice & Billing
    </Link>
    {trail.map((item) => {
      const entry = typeof item === 'string' ? { label: item } : item
      return (
        <span key={entry.label} className="flex items-center gap-1.5">
          <ChevronRight size={12} />
          {entry.to ? (
            <Link to={entry.to} className="hover:text-primary">
              {entry.label}
            </Link>
          ) : (
            <span>{entry.label}</span>
          )}
        </span>
      )
    })}
  </div>
)

export default InvoiceBreadcrumb
