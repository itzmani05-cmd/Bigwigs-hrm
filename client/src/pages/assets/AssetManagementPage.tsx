import { Plus } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import AddAssetModal from '../../components/assets/AddAssetModal'
import AssetDetailPanel from '../../components/assets/AssetDetailPanel'
import AssetFilterBar from '../../components/assets/AssetFilterBar'
import AssetStatsRow from '../../components/assets/AssetStatsRow'
import AssetTable from '../../components/assets/AssetTable'
import AssetTabsBar from '../../components/assets/AssetTabsBar'
import { CATEGORY_PREFIX, PAGE_SIZE } from '../../components/assets/constants'
import { INITIAL_ASSETS } from '../../components/assets/mockAssets'
import type { Asset, DetailTab, Tab } from '../../components/assets/types'

const AssetManagementPage = () => {
  const [assets, setAssets] = useState<Asset[]>(INITIAL_ASSETS)
  const [tab, setTab] = useState<Tab>('All Assets')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [department, setDepartment] = useState('')
  const [page, setPage] = useState(1)
  // Nothing selected by default — the detail drawer opens when a row is clicked.
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [detailTab, setDetailTab] = useState<DetailTab>('Details')
  const [addOpen, setAddOpen] = useState(false)

  useEffect(() => {
    if (!selectedId) return
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && setSelectedId(null)
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [selectedId])

  const departments = useMemo(
    () => Array.from(new Set(assets.filter((a) => a.assignedTo).map((a) => a.assignedTo!.department))).sort(),
    [assets],
  )

  const hasFilters = Boolean(search || category || department || tab !== 'All Assets')

  const resetFilters = () => {
    setSearch('')
    setCategory('')
    setDepartment('')
    setTab('All Assets')
    setPage(1)
  }

  const filtered = useMemo(() => {
    return assets.filter((asset) => {
      if (tab !== 'All Assets' && asset.status !== tab) return false
      if (category && asset.category !== category) return false
      if (department && asset.assignedTo?.department !== department) return false
      if (search) {
        const q = search.toLowerCase()
        const haystack = `${asset.name} ${asset.assetId} ${asset.assignedTo?.name ?? ''}`.toLowerCase()
        if (!haystack.includes(q)) return false
      }
      return true
    })
  }, [assets, tab, category, department, search])

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const rangeStart = total === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1
  const rangeEnd = Math.min(currentPage * PAGE_SIZE, total)
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const stats = useMemo(() => {
    const totalCount = assets.length
    const assigned = assets.filter((a) => a.status === 'Assigned').length
    const inStock = assets.filter((a) => a.status === 'In Stock').length
    const maintenance = assets.filter((a) => a.status === 'Maintenance').length
    return {
      totalCount,
      assigned,
      inStock,
      maintenance,
      assignedPct: totalCount ? Math.round((assigned / totalCount) * 100) : 0,
      inStockPct: totalCount ? Math.round((inStock / totalCount) * 100) : 0,
      maintenancePct: totalCount ? Math.round((maintenance / totalCount) * 100) : 0,
    }
  }, [assets])

  const selected = assets.find((a) => a.id === selectedId) ?? null

  const updateAsset = (id: string, patch: Partial<Asset>) => {
    setAssets((prev) => prev.map((a) => (a.id === id ? { ...a, ...patch } : a)))
  }

  const markReturned = (id: string) => updateAsset(id, { status: 'In Stock', assignedTo: undefined })
  const sendForRepair = (id: string) => updateAsset(id, { status: 'Maintenance' })
  const retireAsset = (id: string) => updateAsset(id, { status: 'Retired', assignedTo: undefined })
  const restoreAsset = (id: string) => updateAsset(id, { status: 'In Stock' })

  const selectAsset = (id: string) => {
    setSelectedId(id)
    setDetailTab('Details')
  }

  const handleAddAsset = (asset: Omit<Asset, 'id' | 'assetId'>) => {
    const prefix = CATEGORY_PREFIX[asset.category]
    const nextNumber = assets.filter((a) => a.category === asset.category).length + 1
    const newAsset: Asset = {
      ...asset,
      id: `new-${Date.now()}`,
      assetId: `BW-${prefix}-${String(nextNumber).padStart(3, '0')}N`,
    }
    setAssets((prev) => [newAsset, ...prev])
    selectAsset(newAsset.id)
    setPage(1)
    setAddOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-page-title text-on-surface">Asset Management</h1>
          <p className="text-sm text-on-surface-variant">
            Track and manage company assets like laptops, accessories, and office equipment.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setAddOpen(true)}
          className="flex items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
        >
          <Plus size={16} />
          Add Asset
        </button>
      </div>

      <AssetStatsRow stats={stats} />

      <div className="space-y-4">
          <AssetTabsBar
            tab={tab}
            onChange={(t) => {
              setTab(t)
              setPage(1)
            }}
          />

          <AssetFilterBar
            search={search}
            category={category}
            department={department}
            departments={departments}
            hasFilters={hasFilters}
            onSearchChange={(value) => {
              setSearch(value)
              setPage(1)
            }}
            onCategoryChange={(value) => {
              setCategory(value)
              setPage(1)
            }}
            onDepartmentChange={(value) => {
              setDepartment(value)
              setPage(1)
            }}
            onReset={resetFilters}
          />

          <AssetTable
            assets={pageItems}
            selectedId={selectedId}
            total={total}
            rangeStart={rangeStart}
            rangeEnd={rangeEnd}
            page={currentPage}
            totalPages={totalPages}
            onPageChange={setPage}
            onSelect={selectAsset}
            onMarkReturned={markReturned}
            onSendForRepair={sendForRepair}
            onRetire={retireAsset}
          />
      </div>

      {/* Slide-over, so the table keeps its full width. */}
      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-scrim/50" onClick={() => setSelectedId(null)} aria-hidden="true" />
          <div className="relative h-full w-full max-w-md overflow-y-auto bg-surface p-3 shadow-xl">
            <AssetDetailPanel
              asset={selected}
              detailTab={detailTab}
              onDetailTabChange={setDetailTab}
              onClose={() => setSelectedId(null)}
              onMarkReturned={markReturned}
              onSendForRepair={sendForRepair}
              onRetire={retireAsset}
              onRestore={restoreAsset}
            />
          </div>
        </div>
      )}

      {addOpen && <AddAssetModal onClose={() => setAddOpen(false)} onAdd={handleAddAsset} />}
    </div>
  )
}

export default AssetManagementPage
