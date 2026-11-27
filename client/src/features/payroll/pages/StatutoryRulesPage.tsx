import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import RowMenu from '@/shared/components/ui/RowMenu'
import { useState } from 'react'
import { toast } from 'sonner'
import RequirePermission from '@/features/layout/components/RequirePermission'
import PayrollFilterBar, { payrollSelectClass } from '@/features/payroll/components/PayrollFilterBar'
import PayrollPageHeader from '@/features/payroll/components/PayrollPageHeader'
import { Field, inputClass, ModalActions, primaryButtonClass } from '@/features/payroll/components/ui'
import { parseAmount, useDebounced } from '@/features/payroll/utils/payrollHelpers'
import Badge from '@/shared/components/ui/Badge'
import { Card } from '@/shared/components/ui/Card'
import { Modal } from '@/shared/components/ui/Modal'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'
import PageSummary from '@/shared/components/ui/PageSummary'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { useAuth } from '@/shared/context/AuthContext'
import { useConfirm } from '@/shared/context/confirmContext'
import { getApiErrorMessage, toastApiError } from '@/shared/api/client'
import { formatDate } from '@/shared/utils/format'
import {
  createProfessionalTaxRule,
  createStatutoryRule,
  deleteProfessionalTaxRule,
  deleteStatutoryRule,
  fetchStatutoryRules,
  formatInr,
  humanize,
  updateProfessionalTaxRule,
  updateStatutoryRule,
  type StatutoryRuleRow,
  type StatutoryType,
} from '@/features/payroll/api/payroll'

const TYPES: StatutoryType[] = ['PF', 'ESI', 'PROFESSIONAL_TAX', 'TDS', 'OTHER']

const rateText = (rule: StatutoryRuleRow) => {
  if (rule.source === 'PROFESSIONAL_TAX') {
    return `${formatInr(rule.taxAmount ?? 0)} / ${humanize(rule.frequency ?? 'MONTHLY').toLowerCase()}`
  }
  if (rule.type === 'TDS') return 'Income tax slabs'
  const parts = []
  if (rule.employeeRate !== null) parts.push(`${rule.employeeRate}% (Employee)`)
  if (rule.employerRate !== null) parts.push(`${rule.employerRate}% (Employer)`)
  return parts.join(' / ') || '—'
}

const thresholdText = (rule: StatutoryRuleRow) => {
  if (rule.source === 'PROFESSIONAL_TAX') {
    return rule.maximumSalary !== null
      ? `${formatInr(rule.minimumSalary ?? 0)} – ${formatInr(rule.maximumSalary)}`
      : `${formatInr(rule.minimumSalary ?? 0)} and above`
  }
  if (rule.wageCeiling === null) return '—'
  return rule.type === 'ESI'
    ? `Gross up to ${formatInr(rule.wageCeiling)}`
    : `${formatInr(rule.wageCeiling)} wage ceiling`
}

const RuleModal = ({ rule, onClose }: { rule: StatutoryRuleRow | null; onClose: () => void }) => {
  const queryClient = useQueryClient()
  const [type, setType] = useState<StatutoryType>(rule?.type ?? 'PF')
  const isPt = type === 'PROFESSIONAL_TAX'
  const [name, setName] = useState(rule?.source === 'STATUTORY' ? rule.name : '')
  const [ruleVersion, setRuleVersion] = useState(rule?.ruleVersion ?? '')
  const [employeeRate, setEmployeeRate] = useState(rule?.employeeRate?.toString() ?? '')
  const [employerRate, setEmployerRate] = useState(rule?.employerRate?.toString() ?? '')
  const [wageCeiling, setWageCeiling] = useState(rule?.wageCeiling?.toString() ?? '')
  const [stateCode, setStateCode] = useState(rule?.stateCode ?? '')
  const [authorityName, setAuthorityName] = useState(
    rule?.source === 'PROFESSIONAL_TAX' ? rule.name.replace('Professional Tax - ', '') : '',
  )
  const [minimumSalary, setMinimumSalary] = useState(rule?.minimumSalary?.toString() ?? '')
  const [maximumSalary, setMaximumSalary] = useState(rule?.maximumSalary?.toString() ?? '')
  const [taxAmount, setTaxAmount] = useState(rule?.taxAmount?.toString() ?? '')
  const [frequency, setFrequency] = useState<'MONTHLY' | 'HALF_YEARLY' | 'YEARLY'>(
    (rule?.frequency as 'MONTHLY') ?? 'MONTHLY',
  )
  const [effectiveFrom, setEffectiveFrom] = useState(rule?.effectiveFrom ?? '')
  const [effectiveTo, setEffectiveTo] = useState(rule?.effectiveTo ?? '')
  const [isActive, setIsActive] = useState(rule?.isActive ?? true)
  const [notes, setNotes] = useState(rule?.notes ?? '')

  const numbers = [employeeRate, employerRate, wageCeiling, minimumSalary, maximumSalary, taxAmount].map(parseAmount)
  const invalidNumber = numbers.some((n) => Number.isNaN(n))
  const valid =
    Boolean(effectiveFrom) &&
    !invalidNumber &&
    (isPt
      ? stateCode.trim().length > 0 && numbers[3] !== undefined && numbers[5] !== undefined
      : name.trim().length > 1 && ruleVersion.trim().length > 0)

  const mutation = useMutation({
    mutationFn: async () => {
      const [er, err, ceiling, min, max, tax] = numbers
      if (isPt) {
        const input = {
          stateCode: stateCode.trim(),
          authorityName: authorityName.trim() || undefined,
          minimumSalary: min!,
          maximumSalary: max ?? null,
          taxAmount: tax!,
          frequency,
          effectiveFrom,
          effectiveTo: effectiveTo || null,
          isActive,
        }
        return rule ? updateProfessionalTaxRule(rule.id, input) : createProfessionalTaxRule(input)
      }
      const input = {
        type: type as Exclude<StatutoryType, 'PROFESSIONAL_TAX'>,
        name: name.trim(),
        ruleVersion: ruleVersion.trim(),
        employeeRate: er ?? null,
        employerRate: err ?? null,
        wageCeiling: ceiling ?? null,
        effectiveFrom,
        effectiveTo: effectiveTo || null,
        isActive,
        notes: notes.trim() || undefined,
      }
      return rule ? updateStatutoryRule(rule.id, input) : createStatutoryRule(input)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payroll', 'statutory-rules'] })
      toast.success(rule ? 'Rule updated' : 'Rule added')
      onClose()
    },
    onError: (error) => toastApiError(error, 'Could not save the rule.'),
  })

  return (
    <Modal title={rule ? 'Edit Statutory Rule' : 'Add Statutory Rule'} onClose={onClose}>
      <div className="space-y-3">
        <Field label="Type">
          <select
            value={type}
            disabled={Boolean(rule)}
            onChange={(e) => setType(e.target.value as StatutoryType)}
            className={`${payrollSelectClass} w-full`}
          >
            {TYPES.map((t) => (
              <option key={t} value={t}>
                {humanize(t)}
              </option>
            ))}
          </select>
        </Field>

        {isPt ? (
          <>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Field label="State code" hint="Matched against the employee's state">
                <input
                  value={stateCode}
                  onChange={(e) => setStateCode(e.target.value.toUpperCase())}
                  className={inputClass}
                  placeholder="TN"
                />
              </Field>
              <Field label="State name">
                <input
                  value={authorityName}
                  onChange={(e) => setAuthorityName(e.target.value)}
                  className={inputClass}
                  placeholder="Tamil Nadu"
                />
              </Field>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <Field label="Min. monthly gross">
                <input
                  value={minimumSalary}
                  onChange={(e) => setMinimumSalary(e.target.value)}
                  className={inputClass}
                  inputMode="decimal"
                />
              </Field>
              <Field label="Max. (optional)">
                <input
                  value={maximumSalary}
                  onChange={(e) => setMaximumSalary(e.target.value)}
                  className={inputClass}
                  inputMode="decimal"
                />
              </Field>
              <Field label="Tax amount">
                <input
                  value={taxAmount}
                  onChange={(e) => setTaxAmount(e.target.value)}
                  className={inputClass}
                  inputMode="decimal"
                />
              </Field>
            </div>
            <Field label="Collected" hint="Half-yearly is deducted in September and March; yearly in March.">
              <select
                value={frequency}
                onChange={(e) => setFrequency(e.target.value as 'MONTHLY')}
                className={`${payrollSelectClass} w-full`}
              >
                <option value="MONTHLY">Monthly</option>
                <option value="HALF_YEARLY">Half-yearly</option>
                <option value="YEARLY">Yearly</option>
              </select>
            </Field>
          </>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Field label="Name">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                  placeholder="Employees' Provident Fund"
                />
              </Field>
              <Field label="Rule version">
                <input
                  value={ruleVersion}
                  onChange={(e) => setRuleVersion(e.target.value)}
                  className={inputClass}
                  placeholder="EPF-2025"
                />
              </Field>
            </div>
            {type !== 'TDS' && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <Field label="Employee rate %">
                  <input
                    value={employeeRate}
                    onChange={(e) => setEmployeeRate(e.target.value)}
                    className={inputClass}
                    inputMode="decimal"
                  />
                </Field>
                <Field label="Employer rate %">
                  <input
                    value={employerRate}
                    onChange={(e) => setEmployerRate(e.target.value)}
                    className={inputClass}
                    inputMode="decimal"
                  />
                </Field>
                <Field label={type === 'ESI' ? 'Gross ceiling' : 'Wage ceiling'}>
                  <input
                    value={wageCeiling}
                    onChange={(e) => setWageCeiling(e.target.value)}
                    className={inputClass}
                    inputMode="decimal"
                  />
                </Field>
              </div>
            )}
            {type === 'TDS' && (
              <p className="rounded-control bg-info/5 px-3 py-2 text-xs text-info-text">
                TDS uses the income-tax slabs built into payroll. While this rule is active, TDS is deducted every
                month.
              </p>
            )}
          </>
        )}

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Field label="Effective from">
            <input
              type="date"
              value={effectiveFrom}
              onChange={(e) => setEffectiveFrom(e.target.value)}
              className={inputClass}
            />
          </Field>
          <Field label="Effective to (optional)">
            <input
              type="date"
              value={effectiveTo}
              onChange={(e) => setEffectiveTo(e.target.value)}
              className={inputClass}
            />
          </Field>
        </div>
        {!isPt && (
          <Field label="Notes">
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} className={inputClass} />
          </Field>
        )}
        <label className="flex items-center gap-2 text-sm text-on-surface">
          <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
          Active
        </label>
      </div>
      <ModalActions
        onCancel={onClose}
        onSubmit={() => mutation.mutate()}
        submitLabel={rule ? 'Save' : 'Add Rule'}
        pending={mutation.isPending}
        disabled={!valid}
      />
    </Modal>
  )
}

const StatutoryRulesPageContent = () => {
  const { hasPermission } = useAuth()
  const canManage = hasPermission('payroll:manage')
  const queryClient = useQueryClient()
  const confirm = useConfirm()
  const [search, setSearch] = useState('')
  const [type, setType] = useState('')
  const [editing, setEditing] = useState<StatutoryRuleRow | null | 'new'>(null)
  const debouncedSearch = useDebounced(search)

  const { data, isLoading, error } = useQuery({
    queryKey: ['payroll', 'statutory-rules', { search: debouncedSearch, type }],
    queryFn: () => fetchStatutoryRules({ search: debouncedSearch || undefined, type: type || undefined }),
  })

  const removeMutation = useMutation({
    mutationFn: (rule: StatutoryRuleRow) =>
      rule.source === 'PROFESSIONAL_TAX' ? deleteProfessionalTaxRule(rule.id) : deleteStatutoryRule(rule.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payroll', 'statutory-rules'] })
      toast.success('Rule deleted')
    },
    onError: (err) => toastApiError(err, 'Could not delete the rule.'),
  })

  const remove = async (rule: StatutoryRuleRow) => {
    const ok = await confirm({
      title: `Delete ${rule.name}?`,
      message: 'Payroll already calculated keeps its own copy of the rates. Future runs will stop applying this rule.',
      confirmLabel: 'Delete',
      tone: 'danger',
    })
    if (ok) removeMutation.mutate(rule)
  }

  const items = data?.items ?? []
  const stats = data?.stats

  return (
    <div className="space-y-6">
      <PayrollPageHeader
        trail={['Statutory Rules']}
        title="Statutory Rules"
        subtitle="Configure PF, ESI, Professional Tax and TDS rules used in payroll calculations."
        actions={
          canManage && (
            <button type="button" onClick={() => setEditing('new')} className={primaryButtonClass}>
              <Plus size={16} />
              Add Statutory Rule
            </button>
          )
        }
      />

      <PageSummary
        className="-mt-3"
        items={[{ label: 'expiring within 30 days', value: stats?.expiringSoon ?? 0, alert: true }]}
      />

      <PayrollFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search statutory rules..."
        onReset={() => {
          setSearch('')
          setType('')
        }}
        hasFilters={Boolean(search || type)}
      >
        <select value={type} onChange={(event) => setType(event.target.value)} className={payrollSelectClass}>
          <option value="">All Types</option>
          {TYPES.map((option) => (
            <option key={option} value={option}>
              {humanize(option)}
            </option>
          ))}
        </select>
      </PayrollFilterBar>

      {error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load statutory rules.')} />
      ) : (
        <Card className="p-0">
          {isLoading ? (
            <TableSkeleton columns={7} />
          ) : items.length === 0 ? (
            <EmptyState message="No statutory rules match." hint="Try a different search, or clear the filters." />
          ) : (
            <div className="overflow-x-auto table-scroll">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border-base bg-surface-container-low text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                  <tr>
                    <th className="px-5 py-3">Name</th>
                    <th className="px-5 py-3">Type</th>
                    <th className="px-5 py-3">Threshold / Range</th>
                    <th className="px-5 py-3">Rate / Amount</th>
                    <th className="px-5 py-3">Effective From</th>
                    <th className="px-5 py-3">Effective To</th>
                    <th className="px-5 py-3">Status</th>
                    {canManage && <th className="px-5 py-3 text-right">Actions</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-base">
                  {items.map((rule) => (
                    <tr key={rule.id} className="hover:bg-primary/5">
                      <td className="px-5 py-3">
                        <p className="font-semibold text-on-surface">{rule.name}</p>
                        {rule.ruleVersion && <p className="text-xs text-on-surface-variant">{rule.ruleVersion}</p>}
                      </td>
                      <td className="px-5 py-3">
                        <Badge status={rule.type} />
                      </td>
                      <td className="px-5 py-3 text-on-surface-variant">{thresholdText(rule)}</td>
                      <td className="px-5 py-3 text-on-surface-variant">{rateText(rule)}</td>
                      <td className="px-5 py-3 text-on-surface-variant">{formatDate(rule.effectiveFrom)}</td>
                      <td className="px-5 py-3 text-on-surface-variant">{formatDate(rule.effectiveTo)}</td>
                      <td className="px-5 py-3">
                        <Badge status={rule.status} />
                      </td>
                      {canManage && (
                        <td className="px-5 py-3">
                          <div className="flex justify-end">
                            <RowMenu
                              label={`Actions for ${rule.name}`}
                              items={[
                                {
                                  label: 'Edit',
                                  icon: Pencil,
                                  onSelect: () => setEditing(rule),
                                  ariaLabel: `Edit ${rule.name}`,
                                },
                                {
                                  label: 'Delete',
                                  icon: Trash2,
                                  danger: true,
                                  onSelect: () => remove(rule),
                                  ariaLabel: `Delete ${rule.name}`,
                                },
                              ]}
                            />
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      )}

      {editing && <RuleModal rule={editing === 'new' ? null : editing} onClose={() => setEditing(null)} />}
    </div>
  )
}

const StatutoryRulesPage = () => (
  <RequirePermission permission="payroll:read">
    <StatutoryRulesPageContent />
  </RequirePermission>
)

export default StatutoryRulesPage
