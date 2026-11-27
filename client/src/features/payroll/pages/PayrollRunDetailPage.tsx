import { useQuery } from '@tanstack/react-query'
import { CalendarDays, Scale, ShieldCheck, Wallet } from 'lucide-react'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import RequirePermission from '@/features/layout/components/RequirePermission'
import PayrollItemDrawer from '@/features/payroll/components/PayrollItemDrawer'
import PayrollBreadcrumb from '@/features/payroll/components/PayrollBreadcrumb'
import Badge from '@/shared/components/ui/Badge'
import { Card } from '@/shared/components/ui/Card'
import { DetailPageSkeleton } from '@/shared/components/ui/Skeleton'
import { ErrorState } from '@/shared/components/ui/States'
import { getApiErrorMessage } from '@/shared/api/client'
import { formatDate } from '@/shared/utils/format'
import { fetchRun, LOP_METHOD_LABEL } from '@/features/payroll/api/payroll'
import { RunActions } from '@/features/payroll/components/run/RunActions'
import { RunHistory } from '@/features/payroll/components/run/RunHistory'
import { RunItemsFilterBar } from '@/features/payroll/components/run/RunItemsFilterBar'
import { RunItemsTable } from '@/features/payroll/components/run/RunItemsTable'
import { RunMissingSalaryNotice } from '@/features/payroll/components/run/RunMissingSalaryNotice'
import { RunSettlementCards } from '@/features/payroll/components/run/RunSettlementCards'
import { RunStats } from '@/features/payroll/components/run/RunStats'
import { MetaItem, Timeline } from '@/features/payroll/components/run/RunTimeline'
import { usePayrollRunActions } from '@/features/payroll/hooks/usePayrollRunActions'
import { usePayrollRunItems } from '@/features/payroll/hooks/usePayrollRunItems'

const PayrollRunDetailContent = ({ runId }: { runId: string }) => {
  const [selectedItem, setSelectedItem] = useState<string | null>(null)
  const list = usePayrollRunItems(runId)
  const runQuery = useQuery({ queryKey: ['payroll', 'run', runId], queryFn: () => fetchRun(runId) })
  const actions = usePayrollRunActions(runId, runQuery.data)

  if (runQuery.isLoading) return <DetailPageSkeleton tiles={4} label="Loading payroll run" />
  if (runQuery.error || !runQuery.data) {
    return <ErrorState message={getApiErrorMessage(runQuery.error, 'Could not load this payroll run.')} />
  }
  const run = runQuery.data
  const missing = run.readiness?.missingSalary ?? []

  return (
    <div className="space-y-6">
      <Card className="p-0">
        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <PayrollBreadcrumb trail={['Payroll Runs', run.label]} />
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-page-title text-on-surface">{`${run.label} Payroll`}</h1>
              <Badge status={run.status} />
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <RunActions run={run} actions={actions} />
          </div>
        </div>
        <dl className="grid grid-cols-1 gap-4 border-t border-border-base bg-surface-container-low/50 px-5 py-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetaItem
            icon={CalendarDays}
            label="Period"
            value={`${formatDate(run.periodStart)} – ${formatDate(run.periodEnd)}`}
          />
          <MetaItem icon={Scale} label="LOP basis" value={LOP_METHOD_LABEL[run.lopCalculationMethod]} />
          <MetaItem icon={Wallet} label="Pay date" value={run.payDate ? formatDate(run.payDate) : '—'} />
          <MetaItem
            icon={ShieldCheck}
            label="Statutory rules"
            value={run.statutoryRuleVersion ? run.statutoryRuleVersion.split(/\s+/).join(' · ') : '—'}
          />
        </dl>
        <div className="border-t border-border-base px-5 py-5">
          <Timeline run={run} />
        </div>
      </Card>

      {missing.length > 0 && <RunMissingSalaryNotice missing={missing} />}

      <RunStats run={run} />

      {run.status === 'FINALIZED' && <RunSettlementCards run={run} />}

      <RunItemsFilterBar list={list} />

      <RunItemsTable run={run} list={list} onSelect={setSelectedItem} />

      {run.history.length > 0 && <RunHistory history={run.history} />}

      {selectedItem && (
        <PayrollItemDrawer
          runId={runId}
          runStatus={run.status}
          itemId={selectedItem}
          onClose={() => setSelectedItem(null)}
          onItemReplaced={setSelectedItem}
        />
      )}
    </div>
  )
}

const PayrollRunDetailPage = () => {
  const { runId } = useParams()
  return (
    <RequirePermission permission="payroll:read">
      {runId && <PayrollRunDetailContent key={runId} runId={runId} />}
    </RequirePermission>
  )
}

export default PayrollRunDetailPage
