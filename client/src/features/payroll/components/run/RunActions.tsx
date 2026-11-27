import { formatInr, type RunDetail } from '@/features/payroll/api/payroll'
import { dangerButtonClass, primaryButtonClass, secondaryButtonClass } from '@/features/payroll/components/ui'
import type { PayrollRunActions } from '@/features/payroll/hooks/usePayrollRunActions'
import { useAuth } from '@/shared/context/AuthContext'
import { useConfirm } from '@/shared/context/confirmContext'
import { Banknote, Calculator, CheckCircle2, Download, Lock, RotateCcw, Send, Trash2, XCircle } from 'lucide-react'

interface RunActionsProps {
  run: RunDetail
  actions: PayrollRunActions
}

/** The buttons that move a run forward (or back), depending on its status and the viewer's permissions. */
export const RunActions = ({ run, actions }: RunActionsProps) => {
  const { hasPermission } = useAuth()
  const canProcess = hasPermission('payroll:process')
  const canApprove = hasPermission('payroll:approve')
  const confirm = useConfirm()
  const { calculateMutation, actionMutation, payMutation, publishMutation, deleteMutation, exportMutation, busy } =
    actions

  const confirmThen = async (options: Parameters<typeof confirm>[0], action: () => void) => {
    if (await confirm(options)) action()
  }

  return (
    <>
      {run.employees > 0 && run.status !== 'DRAFT' && (
        <button
          type="button"
          disabled={exportMutation.isPending}
          onClick={() => exportMutation.mutate()}
          className={secondaryButtonClass}
        >
          <Download size={16} />
          {exportMutation.isPending ? 'Exporting…' : 'Export'}
        </button>
      )}
      {canProcess && (run.status === 'DRAFT' || run.status === 'CALCULATED') && (
        <button
          type="button"
          disabled={busy}
          onClick={() => calculateMutation.mutate()}
          className={run.status === 'DRAFT' ? primaryButtonClass : secondaryButtonClass}
        >
          <Calculator size={16} />
          {calculateMutation.isPending ? 'Calculating…' : run.status === 'DRAFT' ? 'Calculate Payroll' : 'Recalculate'}
        </button>
      )}
      {canApprove && run.status === 'CALCULATED' && (
        <button
          type="button"
          disabled={busy || run.employees === 0}
          onClick={() => actionMutation.mutate('approve')}
          className={primaryButtonClass}
        >
          <CheckCircle2 size={16} />
          Approve
        </button>
      )}
      {canApprove && run.status === 'APPROVED' && (
        <>
          <button
            type="button"
            disabled={busy}
            onClick={() => actionMutation.mutate('reopen')}
            className={secondaryButtonClass}
          >
            <RotateCcw size={16} />
            Reopen
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() =>
              confirmThen(
                {
                  title: `Finalize ${run.label} payroll?`,
                  message: `This locks the run for good — amounts can no longer change. Payments and payslips are queued for ${run.employees - run.itemCounts.hold} employee(s)${run.itemCounts.hold ? `; ${run.itemCounts.hold} on hold are skipped until released` : ''}.`,
                  confirmLabel: 'Finalize',
                },
                () => actionMutation.mutate('finalize'),
              )
            }
            className={primaryButtonClass}
          >
            <Lock size={16} />
            Finalize
          </button>
        </>
      )}
      {canApprove && run.status === 'FINALIZED' && run.payments.pending + run.payments.failed > 0 && (
        <button
          type="button"
          disabled={busy}
          onClick={() =>
            confirmThen(
              {
                title: 'Mark all payments as paid?',
                message: `${run.payments.pending + run.payments.failed} payment(s) totalling ${formatInr(run.payments.pendingAmount)} will be marked paid.`,
                confirmLabel: 'Mark paid',
              },
              () => payMutation.mutate(),
            )
          }
          className={primaryButtonClass}
        >
          <Banknote size={16} />
          Mark Payments Paid
        </button>
      )}
      {canApprove && run.status === 'FINALIZED' && run.payslips.generated > 0 && (
        <button
          type="button"
          disabled={busy}
          onClick={() => publishMutation.mutate()}
          className={run.payments.pending ? secondaryButtonClass : primaryButtonClass}
        >
          <Send size={16} />
          Publish Payslips
        </button>
      )}
      {canProcess && ['DRAFT', 'CALCULATED', 'APPROVED'].includes(run.status) && (
        <button
          type="button"
          disabled={busy}
          onClick={() =>
            confirmThen(
              {
                title: `Cancel ${run.label} payroll?`,
                message:
                  'All calculated amounts and adjustments for this run are discarded. You can create the month again later.',
                confirmLabel: 'Cancel run',
                tone: 'danger',
              },
              () => actionMutation.mutate('cancel'),
            )
          }
          className={dangerButtonClass}
        >
          <XCircle size={16} />
          Cancel
        </button>
      )}
      {canProcess && (run.status === 'DRAFT' || run.status === 'CANCELLED') && (
        <button
          type="button"
          disabled={busy}
          onClick={() =>
            confirmThen({ title: `Delete ${run.label} payroll run?`, confirmLabel: 'Delete', tone: 'danger' }, () =>
              deleteMutation.mutate(),
            )
          }
          className={dangerButtonClass}
        >
          <Trash2 size={16} />
          Delete
        </button>
      )}
    </>
  )
}
