import { Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import AssetActionModal, { type AssetActionSubmission } from '../../components/myAssets/AssetActionModal'
import AssetDetailDrawer from '../../components/myAssets/AssetDetailDrawer'
import HistoryTimeline from '../../components/myAssets/HistoryTimeline'
import InfoCards from '../../components/myAssets/InfoCards'
import { todayFormatted } from '../../components/myAssets/constants'
import { INITIAL_HISTORY, INITIAL_MY_ASSETS, INITIAL_REQUESTS } from '../../components/myAssets/mockData'
import MyAssetsStatsRow from '../../components/myAssets/MyAssetsStatsRow'
import MyAssetsTable from '../../components/myAssets/MyAssetsTable'
import MyAssetsTabsBar from '../../components/myAssets/MyAssetsTabsBar'
import QuickActionsPanel from '../../components/myAssets/QuickActionsPanel'
import RequestsTable from '../../components/myAssets/RequestsTable'
import type { ActionModalMode, AssetRequest, HistoryEvent, MyAsset, MyAssetsTab } from '../../components/myAssets/types'

interface ActionModalState {
  mode: ActionModalMode
  presetAssetId?: string
}

const MyAssetsPage = () => {
  const [assets, setAssets] = useState<MyAsset[]>(INITIAL_MY_ASSETS)
  const [requests, setRequests] = useState<AssetRequest[]>(INITIAL_REQUESTS)
  const [history, setHistory] = useState<HistoryEvent[]>(INITIAL_HISTORY)
  const [tab, setTab] = useState<MyAssetsTab>('My Assets')
  const [selectedAssetId, setSelectedAssetId] = useState<string | null>(null)
  const [actionModal, setActionModal] = useState<ActionModalState | null>(null)

  const selectedAsset = assets.find((a) => a.id === selectedAssetId) ?? null

  const stats = useMemo(
    () => ({
      totalAssigned: assets.length,
      inUse: assets.filter((a) => a.status === 'In Use').length,
      underService: assets.filter((a) => a.status === 'Under Service').length,
      dueForReturn: assets.filter((a) => a.dueForReturn).length,
    }),
    [assets],
  )

  const addHistory = (label: string) => {
    setHistory((prev) => [{ id: `h-${Date.now()}`, label, date: todayFormatted() }, ...prev])
  }

  const openActionModal = (mode: ActionModalMode, presetAssetId?: string) => {
    setSelectedAssetId(null)
    setActionModal({ mode, presetAssetId })
  }

  const handleActionSubmit = (data: AssetActionSubmission) => {
    if (!actionModal) return
    const { mode } = actionModal
    const asset = data.assetId ? assets.find((a) => a.id === data.assetId) : undefined

    if (mode === 'new') {
      setRequests((prev) => [
        {
          id: `req-${Date.now()}`,
          type: 'New Asset',
          category: data.category,
          reason: data.reason,
          urgency: data.urgency,
          status: 'Pending',
          requestedDate: todayFormatted(),
        },
        ...prev,
      ])
    } else if (mode === 'issue' && asset) {
      setAssets((prev) => prev.map((a) => (a.id === asset.id ? { ...a, status: 'Under Service' } : a)))
      setRequests((prev) => [
        {
          id: `req-${Date.now()}`,
          type: 'Report Issue',
          assetName: asset.name,
          reason: data.reason,
          urgency: data.urgency,
          status: 'Pending',
          requestedDate: todayFormatted(),
        },
        ...prev,
      ])
      addHistory(`Reported an issue with ${asset.name}`)
    } else if (mode === 'replacement' && asset) {
      setRequests((prev) => [
        {
          id: `req-${Date.now()}`,
          type: 'Replacement',
          assetName: asset.name,
          reason: data.reason,
          urgency: data.urgency,
          status: 'Pending',
          requestedDate: todayFormatted(),
        },
        ...prev,
      ])
      addHistory(`Requested a replacement for ${asset.name}`)
    } else if (mode === 'return' && asset) {
      setAssets((prev) => prev.filter((a) => a.id !== asset.id))
      setRequests((prev) => [
        {
          id: `req-${Date.now()}`,
          type: 'Return',
          assetName: asset.name,
          reason: data.reason,
          status: 'Approved',
          requestedDate: todayFormatted(),
        },
        ...prev,
      ])
      addHistory(`Returned ${asset.name}`)
    }

    setActionModal(null)
    setTab('Requests')
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-page-title text-on-surface">Asset Management</h1>
          <p className="text-sm text-on-surface-variant">
            View and manage the assets assigned to you. Raise a request for new assets or report an issue.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openActionModal('new')}
          className="flex items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
        >
          <Plus size={16} />
          Request Asset
        </button>
      </div>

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

      {tab === 'Requests' && <RequestsTable requests={requests} />}

      {tab === 'History' && <HistoryTimeline events={history} />}

      {tab === 'My Assets' && <InfoCards />}

      {selectedAsset && (
        <AssetDetailDrawer
          asset={selectedAsset}
          onClose={() => setSelectedAssetId(null)}
          onReportIssue={() => openActionModal('issue', selectedAsset.id)}
          onRequestReplacement={() => openActionModal('replacement', selectedAsset.id)}
          onReturn={() => openActionModal('return', selectedAsset.id)}
        />
      )}

      {actionModal && (
        <AssetActionModal
          mode={actionModal.mode}
          assets={assets}
          presetAssetId={actionModal.presetAssetId}
          onClose={() => setActionModal(null)}
          onSubmit={handleActionSubmit}
        />
      )}
    </div>
  )
}

export default MyAssetsPage
