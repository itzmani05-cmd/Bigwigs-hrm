import type { ReactNode } from 'react'

const PayrollPageHeader = ({
  title,
  subtitle,
  actions,
}: {
  title: string
  subtitle: string
  actions?: ReactNode
}) => (
  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
    <div>
      <h1 className="text-page-title text-on-surface">{title}</h1>
      <p className="mt-1 text-sm text-on-surface-variant">{subtitle}</p>
    </div>
    {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
  </div>
)

export default PayrollPageHeader
