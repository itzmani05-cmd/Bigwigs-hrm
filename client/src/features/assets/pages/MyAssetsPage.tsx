import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import AssetActionModal from '@/features/assets/components/mine/AssetActionModal'
import AssetDetailDrawer from '@/features/assets/components/mine/AssetDetailDrawer'
import HistoryTimeline from '@/features/assets/components/mine/HistoryTimeline'
import MyAssetCards from '@/features/assets/components/mine/MyAssetCards'
import { NeedSomethingNew, RecentActivity } from '@/features/assets/components/mine/MyAssetsSidePanels'
import MyAssetsStatsRow from '@/features/assets/components/mine/MyAssetsStatsRow'
import MyAssetsTabsBar from '@/features/assets/components/mine/MyAssetsTabsBar'
import RequestsTable from '@/features/assets/components/mine/RequestsTable'
import type { ActionModalMode, MyAssetsTab } from '@/features/assets/types/mine'
import { ErrorState } from '@/shared/components/ui/States'
import { CardSkeleton, ListSkeleton } from '@/shared/components/ui/Skeleton'
import { StatStripSkeleton } from '@/shared/components/ui/StatStrip'
import { useConfirm } from '@/shared/context/confirmContext'
import { getApiErrorMessage, toastApiError } from '@/shared/api/client'
import {
  cancelMyAssetRequest,
  createMyAssetRequest,
  fetchMyAssets,
  invalidateAssets,
  REQUEST_TYPE_LABEL,
  type AssetRequestItem,
  type NewAssetRequest,
} from '@/features/assets/api/assets'
import PageHeader from '@/shared/components/ui/PageHeader'

interface ActionModalState {
  mode: ActionModalMode
  presetAssetId?: string
  presetCategoryId?: string
}

const MyAssetsPage = () => {
  const queryClient = useQueryClient()
  const confirm = useConfirm()
  const [tab, setTab] = useState<MyAssetsTab>('My Assets')
  const [selectedAssetId, setSelectedAssetId] = useState<string | null>(null)
  const [actionModal, setActionModal] = useState<ActionModalState | null>(null)

  const { data, isLoading, error } = useQuery({ queryKey: ['my-assets'], queryFn: fetchMyAssets })
  const assets = data?.assets ?? []
  const selectedAsset = assets.find((a) => a.id === selectedAssetId) ?? null

  const stats = {
    totalAssigned: assets.length,
    inUse: assets.filter((a) => a.status === 'ASSIGNED').length,
    underService: assets.filter((a) => a.status === 'UNDER_MAINTENANCE').length,
    returnPending: assets.filter((a) => a.returnPending).length,
    openRequests: (data?.requests ?? []).filter((request) => request.status === 'PENDING').length,
    categories: [...new Set(assets.map((a) => a.category.name))],
  }

  const createMutation = useMutation({
    mutationFn: createMyAssetRequest,
    onSuccess: (request) => {
      invalidateAssets(queryClient)
      toast.success(`${REQUEST_TYPE_LABEL[request.requestType]} request submitted`)
      setActionModal(null)
      setTab('Requests')
    },
    onError: (err) => toastApiError(err, 'Could not submit the request.'),
  })

  const cancelMutation = useMutation({
    mutationFn: (request: AssetRequestItem) => cancelMyAssetRequest(request.id),
    onSuccess: () => {
      invalidateAssets(queryClient)
      toast.success('Request cancelled')
    },
    onError: (err) => toastApiError(err, 'Could not cancel the request.'),
  })

  const openActionModal = (mode: ActionModalMode, presetAssetId?: string, presetCategoryId?: string) => {
    setSelectedAssetId(null)
    setActionModal({ mode, presetAssetId, presetCategoryId })
  }

  const cancelRequest = async (request: AssetRequestItem) => {
    const ok = await confirm({
      title: `Cancel this ${REQUEST_TYPE_LABEL[request.requestType].toLowerCase()} request?`,
      confirmLabel: 'Cancel Request',
      cancelLabel: 'Keep',
    })
    if (ok) cancelMutation.mutate(request)
  }

  return (
    <div className="profile-soft space-y-6">
      <PageHeader
        display
        eyebrow="Issued by IT"
        title="My assets"
        subtitle="Equipment issued to you. Report a problem, ask for something new or start a return."
        actions={
          <>
            <button
              type="button"
              onClick={() => openActionModal('new')}
              disabled={!data}
              className="flex h-10 items-center justify-center gap-2 rounded-full bg-accent px-[18px] text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover disabled:opacity-50"
            >
              <Plus size={16} strokeWidth={2.2} />
              Request asset
            </button>
          </>
        }
      />

      {isLoading ? (
        <>
          <StatStripSkeleton count={4} />
          <CardSkeleton label="Loading your assets">
            <ListSkeleton rows={4} variant="boxed" trailing label="Loading your assets" />
          </CardSkeleton>
        </>
      ) : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load your assets.')} />
      ) : (
        <>
          <MyAssetsStatsRow stats={stats} />

          <MyAssetsTabsBar
            tab={tab}
            onChange={setTab}
            counts={{
              'My Assets': assets.length,
              Requests: (data?.requests ?? []).filter((request) => request.status === 'PENDING').length,
            }}
          />

          {tab === 'My Assets' && (
            <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
              <MyAssetCards
                assets={assets}
                onAction={(mode, assetId) => openActionModal(mode, assetId)}
                onDetails={setSelectedAssetId}
              />
              <aside className="flex flex-col gap-5">
                <NeedSomethingNew
                  categories={data?.categories ?? []}
                  onPick={(categoryId) => openActionModal('new', undefined, categoryId)}
                />
                <RecentActivity events={data?.history ?? []} onViewAll={() => setTab('History')} />
              </aside>
            </div>
          )}

          {tab === 'Requests' && <RequestsTable requests={data?.requests ?? []} onCancel={cancelRequest} />}

          {tab === 'History' && <HistoryTimeline events={data?.history ?? []} />}
        </>
      )}

      {selectedAsset && (
        <AssetDetailDrawer
          asset={selectedAsset}
          onClose={() => setSelectedAssetId(null)}
          onReportIssue={() => openActionModal('issue', selectedAsset.id)}
          onRequestReplacement={() => openActionModal('replacement', selectedAsset.id)}
          onReturn={() => openActionModal('return', selectedAsset.id)}
        />
      )}

      {actionModal && data && (
        <AssetActionModal
          mode={actionModal.mode}
          assets={assets}
          categories={data.categories}
          presetAssetId={actionModal.presetAssetId}
          presetCategoryId={actionModal.presetCategoryId}
          submitting={createMutation.isPending}
          onClose={() => setActionModal(null)}
          onSubmit={(request: NewAssetRequest) => createMutation.mutate(request)}
        />
      )}
    </div>
  )
}

export default MyAssetsPage
