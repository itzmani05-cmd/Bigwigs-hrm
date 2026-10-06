import { Factory } from 'lucide-react'
import type { FormValues, SetupConfig } from '../companySetup/SetupSection'

const text = (values: FormValues, key: string) => String(values[key] ?? '').trim()

export interface ClientIndustryRow {
  id: string
  name: string
  label: string
  isActive: boolean
  _count?: { clients: number }
}

const MANAGE = 'client-industries:manage'

export const clientIndustriesConfig: SetupConfig<ClientIndustryRow> = {
  endpoint: '/client-industries',
  queryKey: 'client-industries',
  // Include deactivated ones so they can be switched back on.
  listParams: { includeInactive: true },
  // The client form and the industry filter read the active list from here.
  relatedQueryKeys: [['clients', 'filters']],
  title: 'Client industries',
  description: 'Industries you can tag clients with and filter by.',
  noun: 'industry',
  icon: Factory,
  permissions: { create: MANAGE, update: MANAGE, delete: MANAGE },
  fields: [
    { key: 'name', label: 'Name', type: 'text', required: true, placeholder: 'e.g. IT Services', half: true, hint: 'Short name used in filters.' },
    { key: 'label', label: 'Display label', type: 'text', placeholder: 'e.g. IT Services & Consulting', half: true, hint: 'Defaults to the name.' },
  ],
  columns: [
    {
      label: 'Industry',
      render: (row) => (
        <div className="min-w-0">
          <p className="font-semibold text-on-surface">{row.name}</p>
          {row.label !== row.name && <p className="truncate text-xs text-on-surface-variant">{row.label}</p>}
        </div>
      ),
    },
    {
      label: 'Clients',
      render: (row) => (
        <span className="whitespace-nowrap text-on-surface-variant">
          {row._count?.clients ?? 0} {row._count?.clients === 1 ? 'client' : 'clients'}
        </span>
      ),
    },
  ],
  emptyValues: { name: '', label: '' },
  toForm: (row) => ({ name: row.name, label: row.label === row.name ? '' : row.label }),
  toPayload: (values) => ({ name: text(values, 'name'), label: text(values, 'label') || text(values, 'name') }),
}
