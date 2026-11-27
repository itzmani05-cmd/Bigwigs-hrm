import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { Plus } from 'lucide-react'
import { Suspense, useEffect, useState } from 'react'
import { toast } from 'sonner'
import AssetFilterBar from '@/features/assets/components/AssetFilterBar'
import type { LifecycleMode } from '@/features/assets/components/AssetLifecycleModal'
import AssetRequestsBanner from '@/features/assets/components/AssetRequestsBanner'
import AssetStatsRow from '@/features/assets/components/AssetStatsRow'
import AssetTable from '@/features/assets/components/AssetTable'
import AssetTabsBar from '@/features/assets/components/AssetTabsBar'
import { assetCategoriesConfig } from '@/features/assets/components/assetSetupConfigs'
import SetupSection from '@/features/companySetup/components/SetupSection'
import { PAGE_SIZE } from '@/features/assets/constants'
import { TAB_STATUS, type AssetAction, type DetailTab, type Tab } from '@/features/assets/types'
import { useAssetAccess } from '@/features/assets/hooks/useAssetAccess'
import { CardSkeleton } from '@/shared/components/ui/Skeleton'
import { Drawer } from '@/shared/components/ui/Drawer'
import { lazyPage } from '@/shared/utils/lazyPage'
import { useConfirm } from '@/shared/context/confirmContext'
import { getApiErrorMessage, toastApiError } from '@/shared/api/client'
import {
  fetchAssetFilters,
  fetchAssetRequests,
  fetchAssets,
  invalidateAssets,
  restoreAsset,
  retireAsset,
  deleteAsset,
  type AssetListItem,
} from '@/features/assets/api/assets'
import PageHeader from '@/shared/components/ui/PageHeader'

// Panels, setup and modals are only needed after a click or on other tabs.
const AddAssetModal = lazyPage(() => import('@/features/assets/components/AddAssetModal'))
const AssetDetailPanel = lazyPage(() => import('@/features/assets/components/AssetDetailPanel'))
const AssetLifecycleModal = lazyPage(() => import('@/features/assets/components/AssetLifecycleModal'))
const AssetRequestsReview = lazyPage(() => import('@/features/assets/components/AssetRequestsReview'))

const SEARCH_DEBOUNCE_MS = 300

type LifecycleTarget = Pick<AssetListItem, 'id' | 'name' | 'assetTag' | 'currentAssignment'>

const AssetManagementPage = () => {
  const can = useAssetAccess()
  const confirm = useConfirm()
  const queryClient = useQueryClient()
  const [tab, setTab] = useState<Tab>('All Assets')
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [departmentId, setDepartmentId] = useState('')
  const [page, setPage] = useState(1)
  // Nothing selected by default — the detail drawer opens when a row is clicked.
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [detailTab, setDetailTab] = useState<DetailTab>('Details')
  const [addOpen, setAddOpen] = useState(false)
  const [editingAsset, setEditingAsset] = useState<AssetListItem | null>(null)
  const [lifecycle, setLifecycle] = useState<{ mode: LifecycleMode; asset: LifecycleTarget } | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), SEARCH_DEBOUNCE_MS)
    return () => clearTimeout(timer)
  }, [search])

  useEffect(() => {
    if (!selectedId) return
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && !lifecycle && setSelectedId(null)
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [selectedId, lifecycle])

  const query = {
    search: debouncedSearch || undefined,
    status: TAB_STATUS[tab],
    categoryId: categoryId || undefined,
    departmentId: departmentId || undefined,
  }

  const { data, isLoading, error } = useQuery({
    queryKey: ['assets', 'list', { ...query, page }],
    queryFn: () => fetchAssets({ ...query, page, limit: PAGE_SIZE }),
    // Stays on in the Requests tab too: it feeds the stat tiles.
    placeholderData: keepPreviousData,
  })
  const { data: filters } = useQuery({ queryKey: ['assets', 'filters'], queryFn: fetchAssetFilters })
  const { data: pendingRequests } = useQuery({
    queryKey: ['asset-requests', 'list', { status: 'PENDING', page: 1 }],
    queryFn: () => fetchAssetRequests({ status: 'PENDING', page: 1, limit: PAGE_SIZE }),
    enabled: can.reviewRequests,
  })

  const statusMutation = useMutation({
    mutationFn: ({ id, action }: { id: string; action: 'retire' | 'restore' }) =>
      action === 'retire' ? retireAsset(id) : restoreAsset(id),
    onSuccess: (asset, { action }) => {
      invalidateAssets(queryClient)
      toast.success(`${asset.name} ${action === 'retire' ? 'retired' : 'restored to stock'}`)
    },
    onError: (err) => toastApiError(err, 'Could not update the asset.'),
  })

  const deleteMutation = useMutation({
    mutationFn: (asset: Pick<AssetListItem, 'id' | 'name'>) => deleteAsset(asset.id),
    onSuccess: (_data, asset) => {
      setSelectedId(null)
      invalidateAssets(queryClient)
      toast.success(`${asset.name} deleted`)
    },
    onError: (err) => {
      // 409: the asset was assigned, repaired, requested or has files, so the
      // server keeps it for the audit trail.
      if (axios.isAxiosError(err) && err.response?.status === 409) {
        toast.error('This asset has history, so it can’t be deleted. Retire it instead to keep its record.')
        return
      }
      toastApiError(err, 'Could not delete the asset.')
    },
  })

  const confirmDelete = async (asset: Pick<AssetListItem, 'id' | 'name' | 'assetTag'>) => {
    const ok = await confirm({
      title: `Delete ${asset.name} (${asset.assetTag})?`,
      message:
        'This permanently removes the asset. Only assets that were never assigned, repaired, requested or given files can be deleted — otherwise retire it instead.',
      confirmLabel: 'Delete Asset',
      tone: 'danger',
    })
    if (ok) deleteMutation.mutate(asset)
  }

  const hasFilters = Boolean(search || categoryId || departmentId || tab !== 'All Assets')
  const items = data?.items ?? []
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const rangeStart = total === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1
  const rangeEnd = Math.min(currentPage * PAGE_SIZE, total)

  const counts = data?.statusCounts
  const tabCounts: Partial<Record<Tab, number>> = {
    ...(counts && {
      'All Assets': counts.ALL,
      Assigned: counts.ASSIGNED,
      'In Stock': counts.IN_STOCK,
      Maintenance: counts.UNDER_MAINTENANCE,
      Retired: counts.RETIRED,
    }),
    ...(pendingRequests && { Requests: pendingRequests.pendingCount }),
  }

  const resetFilters = () => {
    setSearch('')
    setDebouncedSearch('')
    setCategoryId('')
    setDepartmentId('')
    setTab('All Assets')
    setPage(1)
  }

  const selectAsset = (id: string) => {
    setSelectedId(id)
    setDetailTab('Details')
  }

  const runAction = async (asset: LifecycleTarget, action: AssetAction) => {
    if (action === 'retire' || action === 'restore') {
      const ok = await confirm(
        action === 'retire'
          ? {
              title: `Retire ${asset.name}?`,
              message: asset.currentAssignment
                ? `It will be taken back from ${asset.currentAssignment.employee.name}, and any open repair job or pending request for it will be cancelled.`
                : 'Any open repair job or pending request for it will be cancelled. You can restore it to stock later.',
              confirmLabel: 'Retire Asset',
            }
          : { title: `Restore ${asset.name} to stock?`, confirmLabel: 'Restore', tone: 'primary' },
      )
      if (ok) statusMutation.mutate({ id: asset.id, action })
      return
    }
    setLifecycle({ mode: action, asset })
  }

  const tabsBar = (
    <AssetTabsBar
      tab={tab}
      counts={tabCounts}
      hiddenTabs={[
        ...(can.reviewRequests ? [] : (['Requests'] as const)),
        ...(can.manageSetup ? [] : (['Setup'] as const)),
      ]}
      onChange={(t) => {
        setTab(t)
        setPage(1)
      }}
    />
  )

  return (
    <div className="space-y-6">
      <PageHeader
        display
        eyebrow="Company assets · all offices"
        title="Assets"
        subtitle="Laptops, accessories and office equipment: who has what, and what's free."
        actions={
          <>
            {can.create && (
              <button
                type="button"
                onClick={() => setAddOpen(true)}
                className="flex h-11 items-center justify-center gap-1.5 rounded-full bg-accent px-5 text-sm font-semibold text-on-accent transition hover:bg-accent-hover"
              >
                <Plus size={16} />
                Add asset
              </button>
            )}
          </>
        }
      />

      <AssetStatsRow counts={data?.stats} />

      {can.reviewRequests && tab !== 'Requests' && pendingRequests && (
        <AssetRequestsBanner
          requests={pendingRequests.items}
          pendingCount={pendingRequests.pendingCount}
          inStock={data?.stats?.IN_STOCK ?? 0}
          onReview={() => {
            setTab('Requests')
            setPage(1)
          }}
        />
      )}

      <div className="space-y-4">
        {tab === 'Requests' || tab === 'Setup' ? tabsBar : null}

        {tab === 'Requests' ? (
          <Suspense fallback={<CardSkeleton lines={6} label="Loading requests" />}>
            <AssetRequestsReview />
          </Suspense>
        ) : tab === 'Setup' ? (
          <Suspense fallback={<CardSkeleton lines={6} label="Loading setup" />}>
            <div className="space-y-6">
              <SetupSection config={assetCategoriesConfig} />
            </div>
          </Suspense>
        ) : (
          <>
            <AssetTable
              assets={items}
              loading={isLoading}
              error={error ? getApiErrorMessage(error, 'Could not load assets.') : undefined}
              toolbar={
                <>
                  {tabsBar}
                  <AssetFilterBar
                    search={search}
                    categoryId={categoryId}
                    departmentId={departmentId}
                    categories={filters?.categories ?? []}
                    departments={filters?.departments ?? []}
                    hasFilters={hasFilters}
                    total={total}
                    onSearchChange={(value) => {
                      setSearch(value)
                      setPage(1)
                    }}
                    onCategoryChange={(value) => {
                      setCategoryId(value)
                      setPage(1)
                    }}
                    onDepartmentChange={(value) => {
                      setDepartmentId(value)
                      setPage(1)
                    }}
                    onReset={resetFilters}
                  />
                </>
              }
              selectedId={selectedId}
              total={total}
              rangeStart={rangeStart}
              rangeEnd={rangeEnd}
              page={currentPage}
              totalPages={totalPages}
              onPageChange={setPage}
              onSelect={selectAsset}
              onAction={runAction}
            />
          </>
        )}
      </div>

      {/* Slide-over, so the table keeps its full width. */}
      {selectedId && (
        <Suspense
          fallback={
            <Drawer title="Asset details" onClose={() => setSelectedId(null)}>
              <CardSkeleton lines={8} label="Loading asset" />
            </Drawer>
          }
        >
          <AssetDetailPanel
            assetId={selectedId}
            detailTab={detailTab}
            onDetailTabChange={setDetailTab}
            onClose={() => setSelectedId(null)}
            onAction={runAction}
            onEdit={can.update ? setEditingAsset : undefined}
            onDelete={can.remove ? (asset) => void confirmDelete(asset) : undefined}
            deleting={deleteMutation.isPending}
          />
        </Suspense>
      )}

      {addOpen && (
        <Suspense fallback={null}>
          <AddAssetModal
            filters={filters}
            onClose={() => setAddOpen(false)}
            onSaved={(asset) => {
              invalidateAssets(queryClient)
              toast.success(`${asset.name} added as ${asset.assetTag}`)
              setAddOpen(false)
              setPage(1)
              selectAsset(asset.id)
            }}
          />
        </Suspense>
      )}

      {editingAsset && (
        <Suspense fallback={null}>
          <AddAssetModal
            filters={filters}
            asset={editingAsset}
            onClose={() => setEditingAsset(null)}
            onSaved={(asset) => {
              invalidateAssets(queryClient)
              toast.success(`${asset.name} updated`)
              setEditingAsset(null)
            }}
          />
        </Suspense>
      )}

      {lifecycle && (
        <Suspense fallback={null}>
          <AssetLifecycleModal
            mode={lifecycle.mode}
            asset={lifecycle.asset}
            filters={filters}
            onClose={() => setLifecycle(null)}
            onDone={(asset) => {
              invalidateAssets(queryClient)
              toast.success(`${asset.name} updated`)
              setLifecycle(null)
            }}
          />
        </Suspense>
      )}
    </div>
  )
}

export default AssetManagementPage
