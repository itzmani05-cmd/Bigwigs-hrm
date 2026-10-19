import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Pencil, Plus } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import { useAuth } from '../../context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import type { LeaveBalance, LeaveType } from '../../types/api'
import { Card, CardHeader } from '../ui/Card'
import { EmptyState, ErrorState } from '../ui/States'
import { TableSkeleton } from '../ui/Skeleton'

const currentYear = new Date().getFullYear()

const allocateSchema = z.object({
  leaveTypeId: z.string().min(1, 'Select a leave type'),
  year: z.string().min(1, 'Year is required'),
  allocatedDays: z.string().min(1, 'Allocated days is required'),
  carriedForwardDays: z.string().optional(),
})

type AllocateFormValues = z.infer<typeof allocateSchema>

const inputClass =
  'w-full rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

const LeaveBalancesSection = ({ employeeId }: { employeeId: string }) => {
  const queryClient = useQueryClient()
  const { hasPermission } = useAuth()
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editValues, setEditValues] = useState({ allocatedDays: '', carriedForwardDays: '' })

  const canView = hasPermission('leave-balances:read')
  const canCreate = hasPermission('leave-balances:create')
  const canUpdate = hasPermission('leave-balances:update')

  const queryKey = ['leave-balances', employeeId]

  const { data, isLoading, error } = useQuery({
    queryKey,
    queryFn: async () => {
      const { data } = await api.get<LeaveBalance[]>(`/employees/${employeeId}/leave-balances`)
      return data
    },
    enabled: canView,
  })

  const { data: leaveTypes } = useQuery({
    queryKey: ['leave-types'],
    queryFn: async () => (await api.get<LeaveType[]>('/leave-types')).data,
    enabled: canCreate,
  })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AllocateFormValues>({
    resolver: zodResolver(allocateSchema),
    defaultValues: { year: String(currentYear), allocatedDays: '0', carriedForwardDays: '0' },
  })

  const createMutation = useMutation({
    mutationFn: async (values: AllocateFormValues) => {
      const { data } = await api.post(`/employees/${employeeId}/leave-balances`, {
        leaveTypeId: values.leaveTypeId,
        year: Number(values.year),
        allocatedDays: Number(values.allocatedDays),
        carriedForwardDays: values.carriedForwardDays ? Number(values.carriedForwardDays) : undefined,
      })
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey })
      reset({ leaveTypeId: '', year: String(currentYear), allocatedDays: '0', carriedForwardDays: '0' })
      setShowForm(false)
      toast.success('Leave allocated')
    },
    onError: (error) => toastApiError(error, 'Could not allocate leave.'),
  })

  const updateMutation = useMutation({
    mutationFn: async ({
      balanceId,
      allocatedDays,
      carriedForwardDays,
    }: {
      balanceId: string
      allocatedDays: number
      carriedForwardDays: number
    }) => {
      const { data } = await api.patch(`/employees/${employeeId}/leave-balances/${balanceId}`, {
        allocatedDays,
        carriedForwardDays,
      })
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey })
      setEditingId(null)
      toast.success('Leave balance updated')
    },
    onError: (error) => toastApiError(error, 'Could not update leave balance.'),
  })

  if (!canView) return null

  const startEdit = (balance: LeaveBalance) => {
    setEditingId(balance.id)
    setEditValues({
      allocatedDays: String(balance.allocatedDays),
      carriedForwardDays: String(balance.carriedForwardDays),
    })
  }

  const balances = [...(data ?? [])].sort(
    (a, b) => b.year - a.year || a.leaveType.name.localeCompare(b.leaveType.name),
  )

  return (
    <Card>
      <CardHeader
        title="Leave Balances"
        subtitle="Allocated, carried-forward and remaining leave by type and year."
        action={
          canCreate && (
            <button
              type="button"
              onClick={() => setShowForm((prev) => !prev)}
              className="flex items-center gap-1.5 rounded-lg border border-border-base px-3 py-1.5 text-sm font-semibold text-primary hover:bg-primary/5"
            >
              <Plus size={16} /> Allocate Leave
            </button>
          )
        }
      />

      {showForm && (
        <form
          className="mb-5 grid grid-cols-1 gap-3 rounded-lg border border-border-base p-4 sm:grid-cols-2"
          onSubmit={handleSubmit((values) => createMutation.mutate(values))}
        >
          <label className="block sm:col-span-2">
            <span className="mb-1 block text-xs font-semibold text-on-surface-variant">Leave Type</span>
            <select className={inputClass} {...register('leaveTypeId')}>
              <option value="">Select type...</option>
              {leaveTypes?.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-on-surface-variant">Year</span>
            <input type="number" className={inputClass} {...register('year')} />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-on-surface-variant">Allocated Days</span>
            <input type="number" step="0.5" min="0" className={inputClass} {...register('allocatedDays')} />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-on-surface-variant">
              Carried Forward Days (optional)
            </span>
            <input type="number" step="0.5" min="0" className={inputClass} {...register('carriedForwardDays')} />
          </label>
          {(errors.leaveTypeId || errors.year || errors.allocatedDays || errors.carriedForwardDays) && (
            <p className="text-sm text-danger-text sm:col-span-2">
              {errors.leaveTypeId?.message ||
                errors.year?.message ||
                errors.allocatedDays?.message ||
                errors.carriedForwardDays?.message}
            </p>
          )}
          <div className="flex gap-2 sm:col-span-2">
            <button
              type="submit"
              disabled={createMutation.isPending}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary hover:bg-primary-container disabled:opacity-60"
            >
              {createMutation.isPending ? 'Saving...' : 'Save'}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg px-4 py-2 text-sm font-semibold text-on-surface-variant hover:bg-surface-container-low"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {isLoading ? (
        <TableSkeleton columns={5} rows={4} label="Loading leave balances" />
      ) : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load leave balances.')} />
      ) : balances.length === 0 ? (
        <EmptyState message="No leave balances yet." hint="Balances appear here once HR allocates leave for the year." />
      ) : (
        <div className="overflow-x-auto table-scroll">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
                <th className="py-2 pr-3">Leave Type</th>
                <th className="py-2 pr-3">Year</th>
                <th className="py-2 pr-3">Allocated</th>
                <th className="py-2 pr-3">Carried Fwd</th>
                <th className="py-2 pr-3">Used</th>
                <th className="py-2 pr-3">Pending</th>
                <th className="py-2 pr-3">Remaining</th>
                {canUpdate && <th className="py-2 pr-3" />}
              </tr>
            </thead>
            <tbody className="divide-y divide-border-base">
              {balances.map((balance) => (
                <tr key={balance.id}>
                  <td className="py-2 pr-3 font-medium text-on-surface">{balance.leaveType.name}</td>
                  <td className="py-2 pr-3 text-on-surface-variant">{balance.year}</td>
                  {editingId === balance.id ? (
                    <>
                      <td className="py-2 pr-3">
                        <input
                          type="number"
                          step="0.5"
                          min="0"
                          className={`${inputClass} w-20 py-1`}
                          value={editValues.allocatedDays}
                          onChange={(e) => setEditValues((prev) => ({ ...prev, allocatedDays: e.target.value }))}
                        />
                      </td>
                      <td className="py-2 pr-3">
                        <input
                          type="number"
                          step="0.5"
                          min="0"
                          className={`${inputClass} w-20 py-1`}
                          value={editValues.carriedForwardDays}
                          onChange={(e) =>
                            setEditValues((prev) => ({ ...prev, carriedForwardDays: e.target.value }))
                          }
                        />
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="py-2 pr-3 text-on-surface-variant">{balance.allocatedDays}</td>
                      <td className="py-2 pr-3 text-on-surface-variant">{balance.carriedForwardDays}</td>
                    </>
                  )}
                  <td className="py-2 pr-3 text-on-surface-variant">{balance.usedDays}</td>
                  <td className="py-2 pr-3 text-on-surface-variant">{balance.pendingDays}</td>
                  <td className="py-2 pr-3 font-semibold text-on-surface">{balance.remainingDays}</td>
                  {canUpdate && (
                    <td className="py-2 pr-3">
                      {editingId === balance.id ? (
                        <div className="flex gap-2">
                          <button
                            type="button"
                            disabled={updateMutation.isPending}
                            onClick={() =>
                              updateMutation.mutate({
                                balanceId: balance.id,
                                allocatedDays: Number(editValues.allocatedDays),
                                carriedForwardDays: Number(editValues.carriedForwardDays),
                              })
                            }
                            className="rounded px-2 py-1 text-xs font-semibold text-primary hover:bg-primary/5"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="rounded px-2 py-1 text-xs font-semibold text-on-surface-variant hover:bg-surface-container-low"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => startEdit(balance)}
                          className="rounded-lg p-2 text-on-surface-variant hover:bg-primary/10 hover:text-primary"
                          aria-label="Edit leave balance"
                        >
                          <Pencil size={14} />
                        </button>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  )
}

export default LeaveBalancesSection
