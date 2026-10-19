import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { CheckCircle2, Layers, MinusCircle, Pencil, Plus, Trash2, UserCog, XCircle } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import RequirePermission from '../../components/layout/RequirePermission'
import PayrollFilterBar, { payrollSelectClass } from '../../components/payroll/PayrollFilterBar'
import PayrollPageHeader from '../../components/payroll/PayrollPageHeader'
import { Field, inputClass, ModalActions, primaryButtonClass } from '../../components/payroll/ui'
import { useDebounced } from '../../components/payroll/payrollHelpers'
import Badge from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import { Modal } from '../../components/ui/Modal'
import { TableSkeleton } from '../../components/ui/Skeleton'
import StatTile from '../../components/ui/StatTile'
import { EmptyState, ErrorState } from '../../components/ui/States'
import { useAuth } from '../../context/AuthContext'
import { useConfirm } from '../../context/confirmContext'
import { getApiErrorMessage, toastApiError } from '../../lib/api'
import {
  COMPONENT_TYPES,
  createComponent,
  deleteComponent,
  fetchComponents,
  humanize,
  updateComponent,
  type ComponentType,
  type SalaryComponent,
  type SalaryComponentInput,
} from '../../lib/payrollApi'

const FLAGS = [
  { key: 'taxable', label: 'Taxable' },
  { key: 'pfApplicable', label: 'PF' },
  { key: 'esiApplicable', label: 'ESI' },
  { key: 'professionalTaxable', label: 'PT' },
  { key: 'tdsApplicable', label: 'TDS' },
  { key: 'lopApplicable', label: 'Reduced by LOP' },
  { key: 'isRecurring', label: 'Recurring' },
] as const

type FlagKey = (typeof FLAGS)[number]['key']

const BoolIcon = ({ value }: { value: boolean }) =>
  value ? <CheckCircle2 size={16} className="text-success-text" /> : <XCircle size={16} className="text-danger-text" />

const ComponentModal = ({ component, onClose }: { component: SalaryComponent | null; onClose: () => void }) => {
  const queryClient = useQueryClient()
  const [code, setCode] = useState(component?.code ?? '')
  const [name, setName] = useState(component?.name ?? '')
  const [type, setType] = useState<ComponentType>(component?.type ?? 'EARNING')
  const [description, setDescription] = useState(component?.description ?? '')
  const [isActive, setIsActive] = useState(component?.isActive ?? true)
  const [flags, setFlags] = useState<Record<FlagKey, boolean>>({
    taxable: component?.taxable ?? true,
    pfApplicable: component?.pfApplicable ?? false,
    esiApplicable: component?.esiApplicable ?? true,
    professionalTaxable: component?.professionalTaxable ?? true,
    tdsApplicable: component?.tdsApplicable ?? true,
    lopApplicable: component?.lopApplicable ?? true,
    isRecurring: component?.isRecurring ?? true,
  })
  const locked = component?.isStatutory ?? false

  const mutation = useMutation({
    mutationFn: () => {
      const input: SalaryComponentInput = { name: name.trim(), description: description.trim() || undefined, isActive, ...flags }
      if (!locked) Object.assign(input, { code: code.trim(), type })
      return component ? updateComponent(component.id, input) : createComponent(input)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payroll', 'components'] })
      toast.success(component ? 'Component updated' : 'Component added')
      onClose()
    },
    onError: (error) => toastApiError(error, 'Could not save the component.'),
  })

  return (
    <Modal title={component ? 'Edit Component' : 'Add Component'} onClose={onClose}>
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Name">
            <input value={name} onChange={(e) => setName(e.target.value)} className={inputClass} placeholder="House Rent Allowance" />
          </Field>
          <Field label="Code" hint={locked ? 'Used by statutory calculations' : undefined}>
            <input
              value={code}
              disabled={locked}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              className={inputClass}
              placeholder="HRA"
            />
          </Field>
        </div>
        <Field label="Type">
          <select value={type} disabled={locked} onChange={(e) => setType(e.target.value as ComponentType)} className={`${payrollSelectClass} w-full`}>
            {COMPONENT_TYPES.map((t) => (
              <option key={t} value={t}>
                {humanize(t)}
              </option>
            ))}
          </select>
        </Field>
        <div>
          <p className="mb-2 text-xs font-semibold text-on-surface-variant">Applies to</p>
          <div className="grid grid-cols-2 gap-2">
            {FLAGS.map((flag) => (
              <label key={flag.key} className="flex items-center gap-2 text-sm text-on-surface">
                <input
                  type="checkbox"
                  checked={flags[flag.key]}
                  onChange={(e) => setFlags((f) => ({ ...f, [flag.key]: e.target.checked }))}
                />
                {flag.label}
              </label>
            ))}
            <label className="flex items-center gap-2 text-sm text-on-surface">
              <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
              Active
            </label>
          </div>
        </div>
        <Field label="Description">
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2} className={inputClass} />
        </Field>
      </div>
      <ModalActions
        onCancel={onClose}
        onSubmit={() => mutation.mutate()}
        submitLabel={component ? 'Save' : 'Add Component'}
        pending={mutation.isPending}
        disabled={name.trim().length < 2 || (!locked && !/^[A-Z0-9_]+$/.test(code.trim()))}
      />
    </Modal>
  )
}

const ComponentsPageContent = () => {
  const { hasPermission } = useAuth()
  const canManage = hasPermission('payroll:manage')
  const queryClient = useQueryClient()
  const confirm = useConfirm()
  const [search, setSearch] = useState('')
  const [type, setType] = useState('')
  const [editing, setEditing] = useState<SalaryComponent | null | 'new'>(null)
  const debouncedSearch = useDebounced(search)

  const { data, isLoading, error } = useQuery({
    queryKey: ['payroll', 'components', { search: debouncedSearch, type }],
    queryFn: () => fetchComponents({ search: debouncedSearch || undefined, type: type || undefined }),
    placeholderData: keepPreviousData,
  })

  const removeMutation = useMutation({
    mutationFn: (id: string) => deleteComponent(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payroll', 'components'] })
      toast.success('Component deleted')
    },
    onError: (err) => toastApiError(err, 'Could not delete the component.'),
  })

  const remove = async (component: SalaryComponent) => {
    const ok = await confirm({
      title: `Delete ${component.name}?`,
      message: 'Components used by a structure or past payroll cannot be deleted — deactivate them instead.',
      confirmLabel: 'Delete',
      tone: 'danger',
    })
    if (ok) removeMutation.mutate(component.id)
  }

  const items = data?.items ?? []
  const stats = data?.stats

  return (
    <div className="space-y-6">
      <PayrollPageHeader
        trail={['Components']}
        title="Salary Components"
        subtitle="Manage salary components used in salary structures. Define tax and statutory applicability."
        actions={
          canManage && (
            <button type="button" onClick={() => setEditing('new')} className={primaryButtonClass}>
              <Plus size={16} />
              Add Component
            </button>
          )
        }
      />

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile icon={Layers} tone="primary" label="Total Components" value={`${stats?.total ?? 0}`} sublabel="All components" loading={isLoading} />
        <StatTile icon={CheckCircle2} tone="success" label="Earning Components" value={`${stats?.earning ?? 0}`} sublabel="Salary credits" loading={isLoading} />
        <StatTile icon={MinusCircle} tone="danger" label="Deduction Components" value={`${stats?.deduction ?? 0}`} sublabel="Employee deductions" loading={isLoading} />
        <StatTile icon={UserCog} tone="secondary" label="Employer Contributions" value={`${stats?.employerContribution ?? 0}`} sublabel="Employer side contributions" loading={isLoading} />
      </div>

      <PayrollFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search components..."
        onReset={() => {
          setSearch('')
          setType('')
        }}
        hasFilters={Boolean(search || type)}
      >
        <select value={type} onChange={(event) => setType(event.target.value)} className={payrollSelectClass}>
          <option value="">All Types</option>
          {COMPONENT_TYPES.map((option) => (
            <option key={option} value={option}>
              {humanize(option)}
            </option>
          ))}
        </select>
      </PayrollFilterBar>

      {error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load components.')} />
      ) : (
        <Card className="p-0">
          {isLoading ? (
            <TableSkeleton columns={8} />
          ) : items.length === 0 ? (
            <EmptyState message="No components match your search or filters." />
          ) : (
            <div className="overflow-x-auto table-scroll">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
                  <tr>
                    <th className="px-5 py-3">Name</th>
                    <th className="px-5 py-3">Code</th>
                    <th className="px-5 py-3">Type</th>
                    <th className="px-5 py-3">Calculation</th>
                    <th className="px-5 py-3 text-center">Taxable</th>
                    <th className="px-5 py-3 text-center">PF</th>
                    <th className="px-5 py-3 text-center">ESI</th>
                    <th className="px-5 py-3 text-center">PT</th>
                    <th className="px-5 py-3 text-center">TDS</th>
                    <th className="px-5 py-3">Active</th>
                    {canManage && <th className="px-5 py-3" />}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-base">
                  {items.map((component) => (
                    <tr key={component.id} className="hover:bg-surface-container-low">
                      <td className="px-5 py-3 font-semibold text-on-surface">{component.name}</td>
                      <td className="px-5 py-3 text-on-surface-variant">{component.code}</td>
                      <td className="px-5 py-3">
                        <Badge status={component.type} />
                      </td>
                      <td className="px-5 py-3 text-on-surface-variant">
                        {component.isStatutory
                          ? 'Statutory rule'
                          : component.calculations.length
                            ? component.calculations.map(humanize).join(', ')
                            : 'Not in a structure'}
                      </td>
                      <td className="px-5 py-3 text-center"><BoolIcon value={component.taxable} /></td>
                      <td className="px-5 py-3 text-center"><BoolIcon value={component.pfApplicable} /></td>
                      <td className="px-5 py-3 text-center"><BoolIcon value={component.esiApplicable} /></td>
                      <td className="px-5 py-3 text-center"><BoolIcon value={component.professionalTaxable} /></td>
                      <td className="px-5 py-3 text-center"><BoolIcon value={component.tdsApplicable} /></td>
                      <td className="px-5 py-3">
                        <Badge status={component.isActive ? 'YES' : 'NO'} label={component.isActive ? 'Yes' : 'No'} />
                      </td>
                      {canManage && (
                        <td className="px-5 py-3">
                          <div className="flex justify-end gap-1">
                            <button
                              type="button"
                              onClick={() => setEditing(component)}
                              className="rounded p-1.5 text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
                              aria-label={`Edit ${component.name}`}
                            >
                              <Pencil size={15} />
                            </button>
                            {!component.isStatutory && (
                              <button
                                type="button"
                                onClick={() => remove(component)}
                                className="rounded p-1.5 text-on-surface-variant hover:bg-danger/10 hover:text-danger-text"
                                aria-label={`Delete ${component.name}`}
                              >
                                <Trash2 size={15} />
                              </button>
                            )}
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {items.length > 0 && (
            <div className="border-t border-border-base px-5 py-3 text-caption text-on-surface-variant">
              Showing {items.length} of {data?.total ?? 0} components
            </div>
          )}
        </Card>
      )}

      {editing && <ComponentModal component={editing === 'new' ? null : editing} onClose={() => setEditing(null)} />}
    </div>
  )
}

const ComponentsPage = () => (
  <RequirePermission permission="payroll:read">
    <ComponentsPageContent />
  </RequirePermission>
)

export default ComponentsPage
