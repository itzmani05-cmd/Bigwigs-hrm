import { MapPin, Store, Tags } from 'lucide-react'
import type { FormValues, SetupConfig } from '../companySetup/SetupSection'

const text = (values: FormValues, key: string) => String(values[key] ?? '').trim()
const optionalText = (values: FormValues, key: string) => text(values, key) || undefined

const MANAGE = 'asset-setup:manage'
const permissions = { create: MANAGE, update: MANAGE, delete: MANAGE }
// The register's filter dropdowns and add/edit forms read these lists too.
const relatedQueryKeys = [['assets', 'filters']]

interface AssetCount {
  _count?: { assets: number }
}

export interface AssetCategoryRow extends AssetCount {
  id: string
  name: string
  code: string
  description: string | null
  isActive: boolean
}

export interface AssetLocationRow extends AssetCount {
  id: string
  name: string
  address: string | null
  isActive: boolean
}

export interface AssetVendorRow extends AssetCount {
  id: string
  name: string
  contactEmail: string | null
  contactPhone: string | null
  address: string | null
  isActive: boolean
}

const AssetCountCell = ({ row }: { row: AssetCount }) => (
  <span className="whitespace-nowrap text-on-surface-variant">
    {row._count?.assets ?? 0} {row._count?.assets === 1 ? 'asset' : 'assets'}
  </span>
)

const Primary = ({ title, detail }: { title: string; detail?: string | null }) => (
  <div className="min-w-0">
    <p className="font-semibold text-on-surface">{title}</p>
    {detail && <p className="truncate text-xs text-on-surface-variant">{detail}</p>}
  </div>
)

export const assetCategoriesConfig: SetupConfig<AssetCategoryRow> = {
  endpoint: '/asset-categories',
  queryKey: 'asset-categories',
  title: 'Asset categories',
  description: 'Kinds of assets, e.g. laptops. The code goes into asset tags.',
  noun: 'category',
  icon: Tags,
  permissions,
  relatedQueryKeys,
  fields: [
    { key: 'name', label: 'Name', type: 'text', required: true, placeholder: 'e.g. Laptop', half: true },
    { key: 'code', label: 'Code', type: 'text', required: true, placeholder: 'Auto from name', half: true, hint: '2–10 letters or digits; LAP gives tags like BW-LAP-001.' },
    { key: 'description', label: 'Description', type: 'textarea', placeholder: 'What belongs in this category (optional)' },
  ],
  columns: [
    {
      label: 'Category',
      render: (row) => <Primary title={row.name} detail={[row.code, row.description].filter(Boolean).join(' · ')} />,
    },
    { label: 'In use', render: (row) => <AssetCountCell row={row} /> },
  ],
  emptyValues: { name: '', code: '', description: '' },
  toForm: (row) => ({ name: row.name, code: row.code, description: row.description ?? '' }),
  toPayload: (values) => ({
    name: text(values, 'name'),
    code: text(values, 'code').toUpperCase(),
    description: optionalText(values, 'description'),
  }),
}

export const assetLocationsConfig: SetupConfig<AssetLocationRow> = {
  endpoint: '/asset-locations',
  queryKey: 'asset-locations',
  title: 'Asset locations',
  description: 'Offices or rooms where assets are kept.',
  noun: 'location',
  icon: MapPin,
  permissions,
  relatedQueryKeys,
  fields: [
    { key: 'name', label: 'Name', type: 'text', required: true, placeholder: 'e.g. Chennai HQ – 2nd floor' },
    { key: 'address', label: 'Address', type: 'textarea', placeholder: 'Optional' },
  ],
  columns: [
    { label: 'Location', render: (row) => <Primary title={row.name} detail={row.address} /> },
    { label: 'In use', render: (row) => <AssetCountCell row={row} /> },
  ],
  emptyValues: { name: '', address: '' },
  toForm: (row) => ({ name: row.name, address: row.address ?? '' }),
  toPayload: (values) => ({ name: text(values, 'name'), address: optionalText(values, 'address') }),
}

export const assetVendorsConfig: SetupConfig<AssetVendorRow> = {
  endpoint: '/asset-vendors',
  queryKey: 'asset-vendors',
  title: 'Asset vendors',
  description: 'Suppliers assets are bought from.',
  noun: 'vendor',
  icon: Store,
  permissions,
  relatedQueryKeys,
  fields: [
    { key: 'name', label: 'Name', type: 'text', required: true, placeholder: 'e.g. Dell India' },
    { key: 'contactEmail', label: 'Contact email', type: 'text', placeholder: 'sales@vendor.com', half: true },
    { key: 'contactPhone', label: 'Contact phone', type: 'text', placeholder: 'Optional', half: true },
    { key: 'address', label: 'Address', type: 'textarea', placeholder: 'Optional' },
  ],
  columns: [
    {
      label: 'Vendor',
      render: (row) => <Primary title={row.name} detail={[row.contactEmail, row.contactPhone].filter(Boolean).join(' · ')} />,
    },
    { label: 'In use', render: (row) => <AssetCountCell row={row} /> },
  ],
  emptyValues: { name: '', contactEmail: '', contactPhone: '', address: '' },
  toForm: (row) => ({
    name: row.name,
    contactEmail: row.contactEmail ?? '',
    contactPhone: row.contactPhone ?? '',
    address: row.address ?? '',
  }),
  toPayload: (values) => ({
    name: text(values, 'name'),
    contactEmail: optionalText(values, 'contactEmail'),
    contactPhone: optionalText(values, 'contactPhone'),
    address: optionalText(values, 'address'),
  }),
}
