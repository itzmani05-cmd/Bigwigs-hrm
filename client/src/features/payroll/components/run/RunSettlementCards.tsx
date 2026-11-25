import { Progress } from './RunTimeline'
import { formatInr, type RunDetail } from '@/features/payroll/api/payroll'
import { Card } from '@/shared/components/ui/Card'
import { Banknote, Send } from 'lucide-react'

/** How far paying people and publishing payslips has got, once a run is finalized. */
export const RunSettlementCards = ({ run }: { run: RunDetail }) => {
  const pay = run.payments
  const payTotal = pay.paid + pay.pending + pay.failed
  const slip = run.payslips
  const slipTotal = slip.published + slip.generated
  return (
    <div className="grid grid-cols-1 gap-gutter sm:grid-cols-2">
      <Card>
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-2 text-body-semibold text-on-surface">
            <Banknote size={16} className="text-on-surface-variant" /> Payments
          </p>
          <span className="text-sm font-semibold tabular-nums text-on-surface">
            {pay.paid}/{payTotal} paid
          </span>
        </div>
        <Progress value={pay.paid} total={payTotal} tone="bg-success" />
        <p className="mt-2 text-xs text-on-surface-variant">
          {pay.pending} pending · <span className={pay.failed ? 'text-danger-text' : ''}>{pay.failed} failed</span>
          {pay.pendingAmount > 0 && ` · ${formatInr(pay.pendingAmount)} outstanding`}
        </p>
      </Card>
      <Card>
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-2 text-body-semibold text-on-surface">
            <Send size={16} className="text-on-surface-variant" /> Payslips
          </p>
          <span className="text-sm font-semibold tabular-nums text-on-surface">
            {slip.published}/{slipTotal} published
          </span>
        </div>
        <Progress value={slip.published} total={slipTotal} tone="bg-primary" />
        <p className="mt-2 text-xs text-on-surface-variant">{slip.generated} waiting to publish</p>
      </Card>
    </div>
  )
}
