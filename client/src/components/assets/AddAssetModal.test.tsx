import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { AssetFilters, AssetListItem } from '../../lib/assetsApi'
import { renderWithProviders } from '../../test/utils'
import AddAssetModal from './AddAssetModal'

const { createAsset, updateAsset } = vi.hoisted(() => ({ createAsset: vi.fn(), updateAsset: vi.fn() }))
vi.mock('../../lib/assetsApi', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../lib/assetsApi')>()),
  createAsset,
  updateAsset,
}))

const filters: AssetFilters = {
  categories: [
    { id: 'cat-lap', name: 'Laptop', code: 'LAP' },
    { id: 'cat-mon', name: 'Monitor', code: 'MON' },
  ],
  locations: [{ id: 'loc-chn', name: 'Chennai HQ' }],
  vendors: [{ id: 'ven-dell', name: 'Dell India' }],
  departments: [],
}

const asset: AssetListItem = {
  id: 'asset-1',
  assetTag: 'BW-LAP-001',
  name: 'MacBook Pro',
  category: { id: 'cat-lap', name: 'Laptop', code: 'LAP' },
  brand: 'Apple',
  model: 'M3',
  serialNumber: 'SN-1',
  specification: null,
  status: 'IN_STOCK',
  condition: 'GOOD',
  purchaseDate: '2026-01-15',
  purchaseCost: 150000,
  // A vendor that has since been deactivated, so it's no longer in `filters`.
  purchaseVendor: { id: 'ven-old', name: 'Old Supplier' },
  warrantyExpiresAt: null,
  location: { id: 'loc-chn', name: 'Chennai HQ' },
  currentAssignment: null,
  openMaintenance: null,
  createdAt: '2026-01-15T00:00:00Z',
  updatedAt: '2026-01-15T00:00:00Z',
}

describe('AddAssetModal', () => {
  beforeEach(() => {
    createAsset.mockClear()
    updateAsset.mockClear()
  })

  it('creates a new asset with only the filled-in fields', async () => {
    createAsset.mockResolvedValue({ ...asset, id: 'asset-new' })
    const onSaved = vi.fn()
    renderWithProviders(<AddAssetModal filters={filters} onClose={vi.fn()} onSaved={onSaved} />)

    await userEvent.type(screen.getByPlaceholderText(/MacBook Pro 16/), 'Dell Monitor')
    await userEvent.click(screen.getByRole('button', { name: 'Add Asset' }))

    await waitFor(() => expect(onSaved).toHaveBeenCalled())
    expect(createAsset.mock.calls[0][0]).toEqual({
      name: 'Dell Monitor',
      categoryId: 'cat-lap',
      condition: 'NEW',
      brand: undefined,
      model: undefined,
      serialNumber: undefined,
      specification: undefined,
      purchaseDate: undefined,
      purchaseCost: undefined,
      warrantyExpiresAt: undefined,
      purchaseVendorId: undefined,
      currentLocationId: undefined,
    })
    expect(updateAsset).not.toHaveBeenCalled()
  })

  it('prefills the form when editing, keeping an inactive vendor selectable', () => {
    renderWithProviders(<AddAssetModal filters={filters} asset={asset} onClose={vi.fn()} onSaved={vi.fn()} />)

    expect(screen.getByText('Edit BW-LAP-001')).toBeInTheDocument()
    expect(screen.getByDisplayValue('MacBook Pro')).toBeInTheDocument()
    expect(screen.getByDisplayValue('Old Supplier')).toBeInTheDocument()
    expect(screen.getByDisplayValue('150000')).toBeInTheDocument()
  })

  it('sends only the fields that changed, and null for a cleared field', async () => {
    updateAsset.mockResolvedValue(asset)
    const onSaved = vi.fn()
    renderWithProviders(<AddAssetModal filters={filters} asset={asset} onClose={vi.fn()} onSaved={onSaved} />)

    const name = screen.getByDisplayValue('MacBook Pro')
    await userEvent.clear(name)
    await userEvent.type(name, 'MacBook Pro 14')
    await userEvent.clear(screen.getByDisplayValue('SN-1'))
    await userEvent.click(screen.getByRole('button', { name: 'Save Changes' }))

    await waitFor(() => expect(onSaved).toHaveBeenCalled())
    // The untouched (now inactive) vendor is not re-sent, so the save can't fail on it.
    expect(updateAsset).toHaveBeenCalledWith('asset-1', { name: 'MacBook Pro 14', serialNumber: null })
    expect(createAsset).not.toHaveBeenCalled()
  })

  it('blocks saving an invalid cost', async () => {
    renderWithProviders(<AddAssetModal filters={filters} asset={asset} onClose={vi.fn()} onSaved={vi.fn()} />)

    const cost = screen.getByDisplayValue('150000')
    await userEvent.clear(cost)
    await userEvent.type(cost, '12abc')

    expect(screen.getByText(/Enter an amount like 45000/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Save Changes' })).toBeDisabled()
  })
})
