import { ChevronRight, Menu } from 'lucide-react'
import { Fragment } from 'react'
import { Link, useLocation } from 'react-router-dom'

const LABELS: Record<string, string> = {
  'my-team': 'My Team',
  'my-assets': 'My Assets',
  'company-setup': 'Company Setup',
  'invoice-billing': 'Invoice & Billing',
  'checklist-templates': 'Checklists',
  'exit-tasks': 'Exit Tasks',
  'audit-flags': 'Audit Flags',
  'salary-structures': 'Salary Structures',
  'statutory-rules': 'Statutory Rules',
  'tax-declarations': 'Tax Declarations',
  calendar: 'Holidays & Events',
  settings: 'Profile',
  roles: 'Roles & Permissions',
}

/** Anything that looks like an id (number, uuid, long token or invoice number) is a detail page. */
const isDynamic = (segment: string) => /^\d+$/.test(segment) || /\d/.test(segment) || segment.length > 24

const labelOf = (segment: string) =>
  LABELS[segment] ??
  (isDynamic(segment)
    ? 'Details'
    : segment
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' '))

/** Trail built from the URL, shown on the left of the top bar. */
const Breadcrumbs = () => {
  const { pathname } = useLocation()
  const segments = pathname.split('/').filter(Boolean)
  if (segments.length === 0) return null

  const crumbs = segments.map((segment, index) => ({
    label: labelOf(segment),
    to: `/${segments.slice(0, index + 1).join('/')}`,
  }))

  return (
    <nav aria-label="Breadcrumb" className="min-w-0">
      <ol className="flex items-center gap-1.5 text-sm">
        <li className="hidden shrink-0 sm:block">
          <Link
            to="/dashboard"
            aria-label="Dashboard"
            className="flex text-on-surface-variant transition-colors hover:text-on-surface"
          >
            <Menu size={18} strokeWidth={1.75} />
          </Link>
        </li>
        {crumbs.map((crumb, index) => {
          const last = index === crumbs.length - 1
          return (
            <Fragment key={crumb.to}>
              <li aria-hidden="true" className={`shrink-0 text-outline ${index === 0 ? 'hidden sm:block' : ''} ${!last && index < crumbs.length - 2 ? 'hidden sm:block' : ''}`}>
                <ChevronRight size={14} />
              </li>
              <li className={`min-w-0 ${last || index === crumbs.length - 2 ? '' : 'hidden sm:block'}`}>
                {last ? (
                  <span aria-current="page" className="block truncate font-semibold text-on-surface">
                    {crumb.label}
                  </span>
                ) : (
                  <Link to={crumb.to} className="block truncate text-on-surface-variant transition-colors hover:text-on-surface">
                    {crumb.label}
                  </Link>
                )}
              </li>
            </Fragment>
          )
        })}
      </ol>
    </nav>
  )
}

export default Breadcrumbs
