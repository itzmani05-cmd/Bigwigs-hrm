import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import AssetActionModal from '../../components/myAssets/AssetActionModal'
import AssetDetailDrawer from '../../components/myAssets/AssetDetailDrawer'
import HistoryTimeline from '../../components/myAssets/HistoryTimeline'
import InfoCards from '../../components/myAssets/InfoCards'
import MyAssetsStatsRow from '../../components/myAssets/MyAssetsStatsRow'
import MyAssetsTable from '../../components/myAssets/MyAssetsTable'
import MyAssetsTabsBar from '../../components/myAssets/MyAssetsTabsBar'
import QuickActionsPanel from '../../components/myAssets/QuickActionsPanel'
import RequestsTable from '../../components/myAssets/RequestsTable'
import type { ActionModalMode, MyAssetsTab } from '../../components/myAssets/types'
import { ErrorState } from '../../components/ui/States'
import { CardSkeleton, ListSkeleton, StatTilesSkeleton } from '../../components/ui/Skeleton'
import { useConfirm } from '../../context/confirmContext'
import { getApiErrorMessage, toastApiError } from '../../lib/api'
import {
  cancelMyAssetRequest,
  createMyAssetRequest,
  fetchMyAssets,
  invalidateAssets,
  REQUEST_TYPE_LABEL,
  type AssetRequestItem,
  type NewAssetRequest,
} from '../../lib/assetsApi'

interface ActionModalState {
  mode: ActionModalMode
  presetAssetId?: string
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

  const openActionModal = (mode: ActionModalMode, presetAssetId?: string) => {
    setSelectedAssetId(null)
    setActionModal({ mode, presetAssetId })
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
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-page-title text-on-surface">My Assets</h1>
          <p className="text-sm text-on-surface-variant">
            View and manage the assets assigned to you. Raise a request for new assets or report an issue.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openActionModal('new')}
          disabled={!data}
          className="flex items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:opacity-50"
        >
          <Plus size={16} />
          Request Asset
        </button>
      </div>

      {isLoading ? (
        <>
          <StatTilesSkeleton label="Loading your assets" />
          <CardSkeleton label="Loading your assets">
            <ListSkeleton rows={4} variant="boxed" trailing label="Loading your assets" />
          </CardSkeleton>
        </>
      ) : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load your assets.')} />
      ) : (
        <>
          <MyAssetsStatsRow stats={stats} />

          <MyAssetsTabsBar tab={tab} onChange={setTab} />

          {tab === 'My Assets' && (
            <div className="grid grid-cols-1 gap-gutter xl:grid-cols-3">
              <div className="xl:col-span-2">
                <MyAssetsTable assets={assets} onViewDetails={setSelectedAssetId} />
              </div>
              <div className="xl:col-span-1">
                <QuickActionsPanel onSelect={(mode) => openActionModal(mode)} />
              </div>
            </div>
          )}

          {tab === 'Requests' && <RequestsTable requests={data?.requests ?? []} onCancel={cancelRequest} />}

          {tab === 'History' && <HistoryTimeline events={data?.history ?? []} />}

          {tab === 'My Assets' && <InfoCards onContactSupport={() => openActionModal('issue')} />}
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
          submitting={createMutation.isPending}
          onClose={() => setActionModal(null)}
          onSubmit={(request: NewAssetRequest) => createMutation.mutate(request)}
        />
      )}
    </div>
  )
}

export default MyAssetsPage
