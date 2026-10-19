import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { CheckCircle2, Clock, Layers, Pencil, Plus, Trash2, Users, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import RequirePermission from '../../components/layout/RequirePermission'
import PayrollFilterBar, { payrollSelectClass } from '../../components/payroll/PayrollFilterBar'
import PayrollPageHeader from '../../components/payroll/PayrollPageHeader'
import { AmountRow, Field, inputClass, ModalActions, primaryButtonClass, secondaryButtonClass } from '../../components/payroll/ui'
import { PAGE_SIZE, pageRange, parseAmount, useDebounced } from '../../components/payroll/payrollHelpers'
import Badge from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import { Modal } from '../../components/ui/Modal'
import { TableSkeleton } from '../../components/ui/Skeleton'
import StatTile from '../../components/ui/StatTile'
import { EmptyState, ErrorState } from '../../components/ui/States'
import TableFooter from '../../components/ui/TableFooter'
import { useAuth } from '../../context/AuthContext'
import { useConfirm } from '../../context/confirmContext'
import { getApiErrorMessage, toastApiError } from '../../lib/api'
import { formatDate } from '../../lib/format'
import {
  CALCULATION_TYPES,
  createStructure,
  deleteStructure,
  fetchComponents,
  fetchStructure,
  fetchStructures,
  formatInr,
  humanize,
  previewStructure,
  updateStructure,
  type CalculationType,
  type StructureDetail,
} from '../../lib/payrollApi'

interface RowDraft {
  componentId: string
  calculation: CalculationType
  baseComponentId: string
  value: string
}

const usesPercentage = (c: CalculationType) => c.startsWith('PERCENTAGE_OF_')
const usesAmount = (c: CalculationType) => c === 'FIXED' || c === 'MANUAL'

const PreviewPanel = ({ structureId }: { structureId: string }) => {
  const [gross, setGross] = useState('50000')
  const debounced = useDebounced(parseAmount(gross))
  const { data, error, isFetching } = useQuery({
    queryKey: ['payroll', 'structure-preview', structureId, debounced],
    queryFn: () => previewStructure(structureId, debounced!),
    enabled: debounced !== undefined && !Number.isNaN(debounced),
    retry: false,
  })
  return (
    <div className="rounded-xl border border-border-base bg-surface-container-lowest p-4">
      <div className="flex items-end justify-between gap-3">
        <Field label="Preview for monthly gross">
          <input value={gross} onChange={(e) => setGross(e.target.value)} className={inputClass} inputMode="decimal" />
        </Field>
        {isFetching && <span className="pb-2 text-xs text-on-surface-variant">Calculating…</span>}
      </div>
      {error ? (
        <p className="mt-3 text-sm text-danger-text">{getApiErrorMessage(error, 'This gross does not fit the structure.')}</p>
      ) : (
        data && (
          <div className="mt-3 space-y-1.5">
            {data.lines.map((line) => (
              <AmountRow key={line.componentId} label={line.name} value={formatInr(line.amount)} />
            ))}
            <div className="border-t border-dashed border-border-base pt-1.5">
              <AmountRow label="Earnings" value={formatInr(data.totals.earnings)} strong />
            </div>
            <p className="text-xs text-on-surface-variant">PF, ESI, PT and TDS are added during payroll from statutory rules.</p>
          </div>
        )
      )}
    </div>
  )
}

const StructureModal = ({ structure, onClose }: { structure: StructureDetail | null; onClose: () => void }) => {
  const queryClient = useQueryClient()
  const [name, setName] = useState(structure?.name ?? '')
  const [code, setCode] = useState(structure?.code ?? '')
  const [description, setDescription] = useState(structure?.description ?? '')
  const [effectiveFrom, setEffectiveFrom] = useState(structure?.effectiveFrom ?? '')
  const [effectiveTo, setEffectiveTo] = useState(structure?.effectiveTo ?? '')
  const [isActive, setIsActive] = useState(structure?.isActive ?? true)
  const [rows, setRows] = useState<RowDraft[]>(
    structure?.components.map((c) => ({
      componentId: c.componentId,
      calculation: c.calculation,
      baseComponentId: c.baseComponentId ?? '',
      value: String(usesPercentage(c.calculation) ? (c.percentage ?? '') : (c.fixedAmount ?? '')),
    })) ?? [],
  )

  const { data: components } = useQuery({
    queryKey: ['payroll', 'components', { active: 'true' }],
    queryFn: () => fetchComponents({ active: 'true' }),
  })
  const available = (components?.items ?? []).filter((c) => !c.isStatutory)
  const nameOf = (id: string) => available.find((c) => c.id === id)?.name ?? 'Component'

  const updateRow = (index: number, patch: Partial<RowDraft>) =>
    setRows((current) => current.map((row, i) => (i === index ? { ...row, ...patch } : row)))

  const rowErrors = rows.map((row) => {
    if (!row.componentId) return 'Pick a component'
    const value = parseAmount(row.value)
    if ((usesPercentage(row.calculation) || row.calculation === 'FIXED') && (value === undefined || Number.isNaN(value)))
      return 'Enter a value'
    if (usesPercentage(row.calculation) && value !== undefined && value > 100) return 'Max 100%'
    if (row.calculation === 'PERCENTAGE_OF_COMPONENT' && !row.baseComponentId) return 'Pick a base'
    return null
  })
  const valid =
    name.trim().length > 1 &&
    /^[A-Za-z0-9_-]+$/.test(code.trim()) &&
    Boolean(effectiveFrom) &&
    rows.length > 0 &&
    rowErrors.every((e) => e === null)

  const mutation = useMutation({
    mutationFn: () => {
      const input = {
        name: name.trim(),
        code: code.trim(),
        description: description.trim() || undefined,
        effectiveFrom,
        effectiveTo: effectiveTo || null,
        isActive,
        components: rows.map((row, index) => {
          const value = parseAmount(row.value)
          return {
            componentId: row.componentId,
            calculation: row.calculation,
            baseComponentId: row.calculation === 'PERCENTAGE_OF_COMPONENT' ? row.baseComponentId : undefined,
            percentage: usesPercentage(row.calculation) ? value : undefined,
            fixedAmount: usesAmount(row.calculation) ? value : undefined,
            displayOrder: index,
          }
        }),
      }
      return structure ? updateStructure(structure.id, input) : createStructure(input)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payroll', 'structures'] })
      queryClient.invalidateQueries({ queryKey: ['payroll', 'structure'] })
      queryClient.invalidateQueries({ queryKey: ['payroll', 'structure-preview'] })
      toast.success(structure ? 'Structure updated' : 'Structure created')
      onClose()
    },
    onError: (error) => toastApiError(error, 'Could not save the structure.'),
  })

  return (
    <Modal
      title={structure ? `Edit ${structure.name}` : 'Create Salary Structure'}
      subtitle="Employees already on this structure keep the components they were assigned with."
      onClose={onClose}
      widthClassName="max-w-3xl"
    >
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Field label="Name">
            <input value={name} onChange={(e) => setName(e.target.value)} className={inputClass} placeholder="Software Engineer" />
          </Field>
          <Field label="Code">
            <input value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} className={inputClass} placeholder="SDE-2026" />
          </Field>
          <Field label="Effective from">
            <input type="date" value={effectiveFrom} onChange={(e) => setEffectiveFrom(e.target.value)} className={inputClass} />
          </Field>
          <Field label="Effective to (optional)">
            <input type="date" value={effectiveTo} onChange={(e) => setEffectiveTo(e.target.value)} className={inputClass} />
          </Field>
        </div>
        <Field label="Description">
          <input value={description} onChange={(e) => setDescription(e.target.value)} className={inputClass} />
        </Field>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-semibold text-on-surface">Components</p>
            <button
              type="button"
              onClick={() => setRows((r) => [...r, { componentId: '', calculation: 'FIXED', baseComponentId: '', value: '' }])}
              className={secondaryButtonClass}
            >
              <Plus size={14} />
              Add row
            </button>
          </div>
          {rows.length === 0 ? (
            <p className="rounded-lg border border-dashed border-border-base px-3 py-4 text-center text-sm text-on-surface-variant">
              Add earnings such as Basic (percentage of gross), HRA (percentage of basic) and a balance component.
            </p>
          ) : (
            <div className="space-y-2">
              {rows.map((row, index) => (
                <div key={index} className="grid grid-cols-12 items-start gap-2">
                  <select
                    value={row.componentId}
                    onChange={(e) => updateRow(index, { componentId: e.target.value })}
                    className={`${payrollSelectClass} col-span-4`}
                  >
                    <option value="">Component…</option>
                    {available.map((c) => (
                      <option key={c.id} value={c.id} disabled={rows.some((r, i) => i !== index && r.componentId === c.id)}>
                        {c.name} ({humanize(c.type)})
                      </option>
                    ))}
                  </select>
                  <select
                    value={row.calculation}
                    onChange={(e) => updateRow(index, { calculation: e.target.value as CalculationType })}
                    className={`${payrollSelectClass} col-span-3`}
                  >
                    {CALCULATION_TYPES.map((c) => (
                      <option key={c} value={c}>
                        {humanize(c)}
                      </option>
                    ))}
                  </select>
                  {row.calculation === 'PERCENTAGE_OF_COMPONENT' ? (
                    <select
                      value={row.baseComponentId}
                      onChange={(e) => updateRow(index, { baseComponentId: e.target.value })}
                      className={`${payrollSelectClass} col-span-2`}
                    >
                      <option value="">Base…</option>
                      {rows
                        .filter((r, i) => i !== index && r.componentId)
                        .map((r) => (
                          <option key={r.componentId} value={r.componentId}>
                            {nameOf(r.componentId)}
                          </option>
                        ))}
                    </select>
                  ) : (
                    <span className="col-span-2" />
                  )}
                  {row.calculation === 'BALANCE' ? (
                    <span className="col-span-2 py-2 text-xs text-on-surface-variant">Rest of gross</span>
                  ) : (
                    <input
                      value={row.value}
                      onChange={(e) => updateRow(index, { value: e.target.value })}
                      placeholder={usesPercentage(row.calculation) ? '%' : row.calculation === 'MANUAL' ? 'Default ₹' : '₹'}
                      className={`${inputClass} col-span-2`}
                      inputMode="decimal"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => setRows((r) => r.filter((_, i) => i !== index))}
                    className="col-span-1 rounded p-2 text-on-surface-variant hover:bg-danger/10 hover:text-danger-text"
                    aria-label="Remove row"
                  >
                    <X size={16} />
                  </button>
                  {rowErrors[index] && <p className="col-span-12 -mt-1 text-xs text-danger-text">{rowErrors[index]}</p>}
                </div>
              ))}
            </div>
          )}
          <p className="mt-2 text-xs text-on-surface-variant">
            PF, ESI, professional tax and TDS are calculated from statutory rules — don&apos;t add them here.
          </p>
        </div>

        <label className="flex items-center gap-2 text-sm text-on-surface">
          <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
          Active (available for new assignments)
        </label>

        {structure && <PreviewPanel structureId={structure.id} />}
      </div>
      <ModalActions
        onCancel={onClose}
        onSubmit={() => mutation.mutate()}
        submitLabel={structure ? 'Save' : 'Create Structure'}
        pending={mutation.isPending}
        disabled={!valid}
      />
    </Modal>
  )
}

const EditStructure = ({ id, onClose }: { id: string; onClose: () => void }) => {
  const { data, error } = useQuery({ queryKey: ['payroll', 'structure', id], queryFn: () => fetchStructure(id) })
  useEffect(() => {
    if (!error) return
    toastApiError(error, 'Could not load the structure.')
    onClose()
  }, [error, onClose])
  return data ? <StructureModal structure={data} onClose={onClose} /> : null
}

const SalaryStructuresPageContent = () => {
  const { hasPermission } = useAuth()
  const canManage = hasPermission('payroll:manage')
  const queryClient = useQueryClient()
  const confirm = useConfirm()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const [editing, setEditing] = useState<string | 'new' | null>(null)
  const debouncedSearch = useDebounced(search)

  const { data, isLoading, error } = useQuery({
    queryKey: ['payroll', 'structures', { search: debouncedSearch, status, page }],
    queryFn: () => fetchStructures({ search: debouncedSearch || undefined, status: status || undefined, page, limit: PAGE_SIZE }),
    placeholderData: keepPreviousData,
  })

  const removeMutation = useMutation({
    mutationFn: (id: string) => deleteStructure(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payroll', 'structures'] })
      toast.success('Structure deleted')
    },
    onError: (err) => toastApiError(err, 'Could not delete the structure.'),
  })

  const items = data?.items ?? []
  const stats = data?.stats
  const total = data?.total ?? 0
  const { rangeStart, rangeEnd, totalPages } = pageRange(page, PAGE_SIZE, total)

  return (
    <div className="space-y-6">
      <PayrollPageHeader
        trail={['Salary Structures']}
        title="Salary Structures"
        subtitle="Create and manage salary structures with components, rules and effective dates."
        actions={
          canManage && (
            <button type="button" onClick={() => setEditing('new')} className={primaryButtonClass}>
              <Plus size={16} />
              Create Salary Structure
            </button>
          )
        }
      />

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile icon={Layers} tone="primary" label="Total Structures" value={`${stats?.total ?? 0}`} sublabel="All salary structures" loading={isLoading} />
        <StatTile icon={CheckCircle2} tone="success" label="Active Structures" value={`${stats?.active ?? 0}`} sublabel="Currently in use" loading={isLoading} />
        <StatTile icon={Clock} tone="warning" label="Inactive Structures" value={`${stats?.inactive ?? 0}`} sublabel="Not in use" loading={isLoading} />
        <StatTile icon={Users} tone="danger" label="Assigned Employees" value={`${stats?.assignedEmployees ?? 0}`} sublabel="Across all structures" loading={isLoading} />
      </div>

      <PayrollFilterBar
        searchValue={search}
        onSearchChange={(v) => {
          setSearch(v)
          setPage(1)
        }}
        searchPlaceholder="Search salary structures..."
        onReset={() => {
          setSearch('')
          setStatus('')
          setPage(1)
        }}
        hasFilters={Boolean(search || status)}
      >
        <select
          value={status}
          onChange={(event) => {
            setStatus(event.target.value)
            setPage(1)
          }}
          className={payrollSelectClass}
        >
          <option value="">All Statuses</option>
          <option value="ACTIVE">Active</option>
          <option value="INACTIVE">Inactive</option>
        </select>
      </PayrollFilterBar>

      {error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load salary structures.')} />
      ) : (
        <Card className="p-0">
          {isLoading ? (
            <TableSkeleton columns={7} />
          ) : items.length === 0 ? (
            <EmptyState message="No salary structures match your search or filters." />
          ) : (
            <div className="overflow-x-auto table-scroll">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
                  <tr>
                    <th className="px-5 py-3">Name</th>
                    <th className="px-5 py-3">Code</th>
                    <th className="px-5 py-3">Departments</th>
                    <th className="px-5 py-3">Components</th>
                    <th className="px-5 py-3">Effective Period</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Employees</th>
                    {canManage && <th className="px-5 py-3" />}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-base">
                  {items.map((structure) => (
                    <tr key={structure.id} className="hover:bg-surface-container-low">
                      <td className="px-5 py-3">
                        <p className="font-semibold text-on-surface">{structure.name}</p>
                        {structure.description && <p className="text-xs text-on-surface-variant">{structure.description}</p>}
                      </td>
                      <td className="px-5 py-3 text-on-surface-variant">{structure.code}</td>
                      <td className="px-5 py-3 text-on-surface-variant">{structure.departments.join(', ') || '—'}</td>
                      <td className="px-5 py-3 text-on-surface-variant">{structure.totalComponents}</td>
                      <td className="px-5 py-3 text-on-surface-variant">
                        {formatDate(structure.effectiveFrom)} – {structure.effectiveTo ? formatDate(structure.effectiveTo) : 'Present'}
                      </td>
                      <td className="px-5 py-3"><Badge status={structure.status} /></td>
                      <td className="px-5 py-3 text-on-surface-variant">{structure.employees}</td>
                      {canManage && (
                        <td className="px-5 py-3">
                          <div className="flex justify-end gap-1">
                            <button
                              type="button"
                              onClick={() => setEditing(structure.id)}
                              className="rounded p-1.5 text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
                              aria-label={`Edit ${structure.name}`}
                            >
                              <Pencil size={15} />
                            </button>
                            <button
                              type="button"
                              onClick={async () => {
                                const ok = await confirm({
                                  title: `Delete ${structure.name}?`,
                                  message: 'A structure that employees have been assigned to cannot be deleted — mark it inactive instead.',
                                  confirmLabel: 'Delete',
                                  tone: 'danger',
                                })
                                if (ok) removeMutation.mutate(structure.id)
                              }}
                              className="rounded p-1.5 text-on-surface-variant hover:bg-danger/10 hover:text-danger-text"
                              aria-label={`Delete ${structure.name}`}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <TableFooter
            total={total}
            rangeStart={rangeStart}
            rangeEnd={rangeEnd}
            noun="salary structures"
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </Card>
      )}

      {editing === 'new' && <StructureModal structure={null} onClose={() => setEditing(null)} />}
      {editing && editing !== 'new' && <EditStructure id={editing} onClose={() => setEditing(null)} />}
    </div>
  )
}

const SalaryStructuresPage = () => (
  <RequirePermission permission="payroll:read">
    <SalaryStructuresPageContent />
  </RequirePermission>
)

export default SalaryStructuresPage
