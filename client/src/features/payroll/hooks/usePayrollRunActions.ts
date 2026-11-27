import {
  calculateRun,
  deleteRun,
  exportRun,
  markPaymentsPaid,
  publishPayslips,
  runAction,
  type RunDetail,
} from '@/features/payroll/api/payroll'
import { toastApiError } from '@/shared/api/client'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

/** Every state change a payroll run supports, each refreshing the screens that show it. */
export const usePayrollRunActions = (runId: string, run: RunDetail | undefined) => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const refresh = (run?: RunDetail) => {
    if (run) queryClient.setQueryData(['payroll', 'run', runId], run)
    queryClient.invalidateQueries({ queryKey: ['payroll', 'run', runId] })
    queryClient.invalidateQueries({ queryKey: ['payroll', 'run-items', runId] })
    queryClient.invalidateQueries({ queryKey: ['payroll', 'run-item', runId] })
    queryClient.invalidateQueries({ queryKey: ['payroll', 'runs'] })
    queryClient.invalidateQueries({ queryKey: ['payroll', 'overview'] })
  }

  const calculateMutation = useMutation({
    mutationFn: () => calculateRun(runId),
    onSuccess: ({ run, calculated, skipped }) => {
      refresh(run)
      if (skipped.length) {
        toast.warning(
          `Calculated ${calculated} employee(s). Skipped ${skipped.length}: ${skipped.map((s) => `${s.name} (${s.reason})`).join('; ')}`,
        )
      } else {
        toast.success(`Calculated payroll for ${calculated} employee(s)`)
      }
    },
    onError: (err) => toastApiError(err, 'Could not calculate payroll.'),
  })
  const actionMutation = useMutation({
    mutationFn: (action: 'approve' | 'reopen' | 'finalize' | 'cancel') => runAction(runId, action),
    onSuccess: (run, action) => {
      refresh(run)
      toast.success(
        {
          approve: 'Payroll approved',
          reopen: 'Payroll reopened',
          finalize: 'Payroll finalized',
          cancel: 'Payroll cancelled',
        }[action],
      )
    },
    onError: (err) => toastApiError(err, 'Could not update the payroll run.'),
  })
  const payMutation = useMutation({
    mutationFn: () => markPaymentsPaid(runId),
    onSuccess: ({ updated, run }) => {
      refresh(run)
      toast.success(`Marked ${updated} payment(s) as paid`)
    },
    onError: (err) => toastApiError(err, 'Could not mark payments as paid.'),
  })
  const publishMutation = useMutation({
    mutationFn: () => publishPayslips(runId),
    onSuccess: ({ published, run }) => {
      refresh(run)
      toast.success(`Published ${published} payslip(s) to employees`)
    },
    onError: (err) => toastApiError(err, 'Could not publish payslips.'),
  })
  const deleteMutation = useMutation({
    mutationFn: () => deleteRun(runId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payroll', 'runs'] })
      queryClient.invalidateQueries({ queryKey: ['payroll', 'overview'] })
      toast.success('Payroll run deleted')
      navigate('/payroll/runs')
    },
    onError: (err) => toastApiError(err, 'Could not delete the payroll run.'),
  })

  const exportMutation = useMutation({
    mutationFn: () => exportRun(runId, `payroll-${run?.label.replace(/\s+/g, '-').toLowerCase() ?? runId}.csv`),
    onError: (err) => toastApiError(err, 'Could not export the payroll run.'),
  })

  const busy =
    calculateMutation.isPending ||
    actionMutation.isPending ||
    payMutation.isPending ||
    publishMutation.isPending ||
    deleteMutation.isPending

  return { calculateMutation, actionMutation, payMutation, publishMutation, deleteMutation, exportMutation, busy }
}

export type PayrollRunActions = ReturnType<typeof usePayrollRunActions>
