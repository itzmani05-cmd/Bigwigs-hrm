import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { toast } from 'sonner'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import { fetchHandover, handoverExit, type HandoverKind, type HandoverPreview } from '@/features/exit/api/exit'
import type { Employee, PaginatedResult } from '@/shared/types/api'
import { Card, CardHeader } from '@/shared/components/ui/Card'
import { inputClass } from '@/shared/components/ui/formStyles'
import { ErrorState } from '@/shared/components/ui/States'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`

const rows = (p: HandoverPreview): Array<{ kind: HandoverKind; label: string; count: number }> => [
  { kind: 'reports', label: 'Team members who report to them', count: p.reports.length },
  {
    kind: 'teams',
    label: `Teams they lead${p.teams.length ? ` (${p.teams.map((t) => t.name).join(', ')})` : ''}`,
    count: p.teams.length,
  },
  {
    kind: 'projects',
    label: `Projects they own${p.projects.length ? ` (${p.projects.map((x) => x.name).join(', ')})` : ''}`,
    count: p.projects.length,
  },
  { kind: 'tasks', label: 'Open tasks assigned to them', count: p.openTasks },
  { kind: 'approvals', label: 'Leave requests waiting for their approval', count: p.pendingApprovals },
]

/** HR hands a leaver's team, projects, tasks and pending approvals to another manager. */
const HandoverCard = ({ exitId, employeeId }: { exitId: string; employeeId: string }) => {
  const queryClient = useQueryClient()
  const queryKey = ['exit', exitId, 'handover']
  const [newManagerId, setNewManagerId] = useState('')
  const [skipped, setSkipped] = useState<Set<HandoverKind>>(new Set())

  const { data, isLoading, error } = useQuery({ queryKey, queryFn: () => fetchHandover(exitId) })
  const { data: employees = [] } = useQuery({
    queryKey: ['employees', 'active-list'],
    queryFn: async () =>
      (await api.get<PaginatedResult<Employee>>('/employees', { params: { limit: 500, employmentStatus: 'ACTIVE' } }))
        .data.items,
    staleTime: 5 * 60_000,
  })

  const move = useMutation({
    mutationFn: () =>
      handoverExit(exitId, {
        newManagerId,
        include: {
          reports: !skipped.has('reports'),
          teams: !skipped.has('teams'),
          projects: !skipped.has('projects'),
          tasks: !skipped.has('tasks'),
          approvals: !skipped.has('approvals'),
        },
      }),
    onSuccess: (result) => {
      const parts = [
        result.reports && plural(result.reports, 'team member'),
        result.teams && plural(result.teams, 'team'),
        result.projects && plural(result.projects, 'project'),
        result.tasks && plural(result.tasks, 'task'),
        result.approvals && plural(result.approvals, 'approval'),
      ].filter(Boolean)
      toast.success(`Handed over to ${result.newManager}${parts.length ? `: ${parts.join(', ')}` : ''}.`)
      if (result.skippedApprovals > 0) {
        toast.info(
          `${plural(result.skippedApprovals, 'approval')} for the new manager's own leave stayed with the leaver.`,
        )
      }
      void queryClient.invalidateQueries({ queryKey })
      void queryClient.invalidateQueries({ queryKey: ['exit', exitId] })
    },
    onError: (err) => toastApiError(err, 'Could not hand over.'),
  })

  const toggle = (kind: HandoverKind) =>
    setSkipped((current) => {
      const next = new Set(current)
      if (!next.delete(kind)) next.add(kind)
      return next
    })

  const items = data ? rows(data) : []
  const anything = items.some((row) => row.count > 0 && !skipped.has(row.kind))

  return (
    <Card>
      <CardHeader title="Handover" subtitle="Move what they manage to someone who is staying." />
      {isLoading && <TableSkeleton />}
      {error && <ErrorState message={getApiErrorMessage(error, 'Could not load the handover.')} />}
      {data && !items.some((row) => row.count > 0) && (
        <p className="text-sm text-on-surface-variant">They don't manage anyone or anything right now.</p>
      )}
      {data && items.some((row) => row.count > 0) && (
        <div className="space-y-4">
          <ul className="space-y-2">
            {items
              .filter((row) => row.count > 0)
              .map((row) => (
                <li key={row.kind}>
                  <label className="flex items-start gap-2 text-sm text-on-surface">
                    <input
                      type="checkbox"
                      checked={!skipped.has(row.kind)}
                      onChange={() => toggle(row.kind)}
                      className="mt-0.5"
                    />
                    <span>
                      <span className="font-semibold">{row.count}</span> · {row.label}
                    </span>
                  </label>
                </li>
              ))}
          </ul>
          <div>
            <label htmlFor="handover-manager" className="mb-1 block text-sm font-semibold text-on-surface">
              New manager
            </label>
            <select
              id="handover-manager"
              value={newManagerId}
              onChange={(event) => setNewManagerId(event.target.value)}
              className={inputClass}
            >
              <option value="">Choose a person</option>
              {employees
                .filter((employee) => employee.id !== employeeId)
                .map((employee) => (
                  <option key={employee.id} value={employee.id}>
                    {employee.displayName || `${employee.firstName} ${employee.lastName ?? ''}`.trim()}
                  </option>
                ))}
            </select>
          </div>
          <button
            type="button"
            disabled={!newManagerId || !anything || move.isPending}
            onClick={() => move.mutate()}
            className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-60"
          >
            {move.isPending ? 'Handing over…' : 'Hand over'}
          </button>
        </div>
      )}
    </Card>
  )
}

export default HandoverCard
