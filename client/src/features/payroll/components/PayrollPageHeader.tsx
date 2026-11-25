import type { ReactNode } from 'react'
import PayrollBreadcrumb from './PayrollBreadcrumb'

const PayrollPageHeader = ({
  trail,
  title,
  subtitle,
  actions,
}: {
  trail: string[]
  title: string
  subtitle: string
  actions?: ReactNode
}) => (
  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
    <div>
      {/* The payroll tab bar already shows the section, so only deeper pages (e.g. a run) need a trail. */}
      {trail.length > 1 && <PayrollBreadcrumb trail={trail} />}
      <h1 className="text-page-title text-on-surface">{title}</h1>
      <p className="mt-1 text-sm text-on-surface-variant">{subtitle}</p>
    </div>
    {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
  </div>
)

export default PayrollPageHeader
