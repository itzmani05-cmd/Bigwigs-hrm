import { Tags } from 'lucide-react'
import type { FormValues, SetupConfig } from '@/features/companySetup/components/SetupSection'
import { AssetCountCell, Primary, type AssetCount } from './assetSetupCells'

const text = (values: FormValues, key: string) => String(values[key] ?? '').trim()
const optionalText = (values: FormValues, key: string) => text(values, key) || undefined

const MANAGE = 'asset-setup:manage'
const permissions = { create: MANAGE, update: MANAGE, delete: MANAGE }
// The register's filter dropdowns and add/edit forms read these lists too.
const relatedQueryKeys = [['assets', 'filters']]

interface AssetCategoryRow extends AssetCount {
  id: string
  name: string
  code: string
  description: string | null
  isActive: boolean
}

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
    {
      key: 'code',
      label: 'Code',
      type: 'text',
      required: true,
      placeholder: 'Auto from name',
      half: true,
      hint: '2–10 letters or digits; LAP gives tags like BW-LAP-001.',
    },
    {
      key: 'description',
      label: 'Description',
      type: 'textarea',
      placeholder: 'What belongs in this category (optional)',
    },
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
