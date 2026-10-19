import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { CheckCircle2, Clock, Download, FileText, Plus, XCircle } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import RequirePermission from '../../components/layout/RequirePermission'
import DeclarationForm from '../../components/payroll/DeclarationForm'
import { draftFrom, draftToInput } from '../../components/payroll/declarationDraft'
import PayrollFilterBar, { payrollSelectClass } from '../../components/payroll/PayrollFilterBar'
import PayrollPageHeader from '../../components/payroll/PayrollPageHeader'
import { AmountRow, dangerButtonClass, EmployeeCell, Field, inputClass, ModalActions, primaryButtonClass, secondaryButtonClass } from '../../components/payroll/ui'
import { PAGE_SIZE, pageRange, useDebounced } from '../../components/payroll/payrollHelpers'
import Badge from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import Drawer from '../../components/ui/Drawer'
import { Modal } from '../../components/ui/Modal'
import { TableSkeleton } from '../../components/ui/Skeleton'
import StatTile from '../../components/ui/StatTile'
import { EmptyState, ErrorState } from '../../components/ui/States'
import TableFooter from '../../components/ui/TableFooter'
import { useAuth } from '../../context/AuthContext'
import { getApiErrorMessage, toastApiError } from '../../lib/api'
import { formatDate, formatDateTime } from '../../lib/format'
import {
  DECLARATION_FIELDS,
  downloadCsv,
  fetchPayrollEmployees,
  fetchTaxDeclarations,
  financialYearOf,
  formatInr,
  fyLabel,
  humanize,
  recentFinancialYears,
  fetchDeclaration,
  rejectDeclaration,
  saveDeclarationForEmployee,
  verifyDeclaration,
  type EmployeeBrief,
  type TaxDeclaration,
} from '../../lib/payrollApi'

const STATUSES = ['NOT_SUBMITTED', 'DRAFT', 'SUBMITTED', 'VERIFIED', 'REJECTED']

const FileDeclarationModal = ({
  financialYear,
  employee,
  declaration,
  onClose,
}: {
  financialYear: string
  employee: EmployeeBrief | null
  declaration: TaxDeclaration | null
  onClose: () => void
}) => {
  const queryClient = useQueryClient()
  const [employeeId, setEmployeeId] = useState(employee?.id ?? '')
  const [draft, setDraft] = useState(() => draftFrom(declaration))
  const { data: employees } = useQuery({
    queryKey: ['payroll', 'employees', 'all-for-declarations'],
    queryFn: () => fetchPayrollEmployees({ status: 'ACTIVE', limit: 100 }),
    enabled: !employee,
  })
  const input = draftToInput(draft, financialYear)

  const mutation = useMutation({
    mutationFn: () => saveDeclarationForEmployee(employeeId, input!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payroll', 'tax-declarations'] })
      toast.success('Declaration saved — ready to verify')
      onClose()
    },
    onError: (error) => toastApiError(error, 'Could not save the declaration.'),
  })

  return (
    <Modal
      title={employee ? `Declaration — ${employee.name}` : 'Add Declaration'}
      subtitle={`${fyLabel(financialYear)} · Filed by HR on the employee's behalf`}
      onClose={onClose}
      widthClassName="max-w-2xl"
    >
      <div className="space-y-4">
        {!employee && (
          <Field label="Employee">
            <select value={employeeId} onChange={(e) => setEmployeeId(e.target.value)} className={`${payrollSelectClass} w-full`}>
              <option value="">Select an employee…</option>
              {(employees?.items ?? []).map((e) => (
                <option key={e.id} value={e.id}>
                  {e.name} ({e.employeeCode})
                </option>
              ))}
            </select>
          </Field>
        )}
        <DeclarationForm draft={draft} onChange={setDraft} />
      </div>
      <ModalActions
        onCancel={onClose}
        onSubmit={() => mutation.mutate()}
        submitLabel="Save Declaration"
        pending={mutation.isPending}
        disabled={!employeeId || !input}
      />
    </Modal>
  )
}

const DeclarationDrawer = ({
  employee,
  declaration: listedDeclaration,
  financialYear,
  onClose,
  onEdit,
}: {
  employee: EmployeeBrief
  declaration: TaxDeclaration
  financialYear: string
  onClose: () => void
  onEdit: () => void
}) => {
  const { hasPermission } = useAuth()
  const canVerify = hasPermission('tax-declarations:verify')
  const queryClient = useQueryClient()
  const [rejecting, setRejecting] = useState(false)
  const [reason, setReason] = useState('')

  // Show the list row straight away, then the full record (latest status and review).
  const { data: fresh } = useQuery({
    queryKey: ['payroll', 'tax-declarations', 'detail', listedDeclaration.id],
    queryFn: () => fetchDeclaration(listedDeclaration.id),
  })
  const declaration: TaxDeclaration = fresh ?? listedDeclaration

  const done = (message: string) => {
    queryClient.invalidateQueries({ queryKey: ['payroll', 'tax-declarations'] })
    toast.success(message)
    onClose()
  }
  const verifyMutation = useMutation({
    mutationFn: () => verifyDeclaration(declaration.id),
    onSuccess: () => done('Declaration verified'),
    onError: (err) => toastApiError(err, 'Could not verify the declaration.'),
  })
  const rejectMutation = useMutation({
    mutationFn: () => rejectDeclaration(declaration.id, reason.trim()),
    onSuccess: () => done('Declaration rejected'),
    onError: (err) => toastApiError(err, 'Could not reject the declaration.'),
  })

  return (
    <Drawer
      title={employee.name}
      subtitle={`${employee.employeeCode} · ${fyLabel(financialYear)}`}
      headerActions={<Badge status={declaration.status} />}
      onClose={onClose}
      footer={
        canVerify && (
          <div className="space-y-2">
            {rejecting && (
              <div className="flex gap-2">
                <input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Reason for rejection" className={inputClass} />
                <button
                  type="button"
                  disabled={!reason.trim() || rejectMutation.isPending}
                  onClick={() => rejectMutation.mutate()}
                  className={dangerButtonClass}
                >
                  Reject
                </button>
              </div>
            )}
            <div className="flex flex-wrap justify-end gap-2">
              <button type="button" onClick={onEdit} className={secondaryButtonClass}>
                Edit
              </button>
              {(declaration.status === 'SUBMITTED' || declaration.status === 'VERIFIED') && !rejecting && (
                <button type="button" onClick={() => setRejecting(true)} className={dangerButtonClass}>
                  Reject
                </button>
              )}
              {declaration.status === 'SUBMITTED' && (
                <button type="button" disabled={verifyMutation.isPending} onClick={() => verifyMutation.mutate()} className={primaryButtonClass}>
                  Verify
                </button>
              )}
            </div>
          </div>
        )
      }
    >
      <div className="space-y-4">
        <div className="space-y-1.5 rounded-xl border border-border-base bg-surface-container-lowest p-4">
          <AmountRow label="Tax regime" value={humanize(declaration.taxRegime)} />
          <AmountRow label="Submitted" value={formatDate(declaration.submittedAt)} />
          {declaration.review && (
            <AmountRow
              label={declaration.review.action === 'VERIFIED' ? 'Verified by' : 'Rejected by'}
              value={`${declaration.review.by ?? '—'} · ${formatDateTime(declaration.review.at)}`}
            />
          )}
          {declaration.review?.reason && <p className="text-xs text-danger-text">Reason: {declaration.review.reason}</p>}
        </div>
        {declaration.taxRegime === 'OLD' ? (
          <div className="space-y-1.5 rounded-xl border border-border-base bg-surface-container-lowest p-4">
            {DECLARATION_FIELDS.map((field) => (
              <AmountRow key={field.key} label={field.label} value={formatInr(declaration[field.key])} />
            ))}
            <div className="border-t border-dashed border-border-base pt-1.5">
              <AmountRow label="Total declared" value={formatInr(declaration.totalDeclared)} strong />
            </div>
          </div>
        ) : (
          <p className="text-sm text-on-surface-variant">New regime — no investment declarations apply.</p>
        )}
        {declaration.notes && <p className="text-sm text-on-surface-variant">Notes: {declaration.notes}</p>}
      </div>
    </Drawer>
  )
}

const TaxDeclarationsPageContent = () => {
  const { hasPermission } = useAuth()
  const canVerify = hasPermission('tax-declarations:verify')
  const fyOptions = recentFinancialYears()
  const [financialYear, setFinancialYear] = useState(financialYearOf())
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [regime, setRegime] = useState('')
  const [page, setPage] = useState(1)
  const [viewing, setViewing] = useState<{ employee: EmployeeBrief; declaration: TaxDeclaration } | null>(null)
  const [filing, setFiling] = useState<{ employee: EmployeeBrief | null; declaration: TaxDeclaration | null } | null>(null)
  const debouncedSearch = useDebounced(search)

  const { data, isLoading, error } = useQuery({
    queryKey: ['payroll', 'tax-declarations', { financialYear, search: debouncedSearch, status, regime, page }],
    queryFn: () =>
      fetchTaxDeclarations({
        financialYear,
        search: debouncedSearch || undefined,
        status: status || undefined,
        regime: regime || undefined,
        page,
        limit: PAGE_SIZE,
      }),
    placeholderData: keepPreviousData,
  })

  const items = data?.items ?? []
  const stats = data?.stats
  const total = data?.total ?? 0
  const { rangeStart, rangeEnd, totalPages } = pageRange(page, PAGE_SIZE, total)
  const pct = (n: number) => (stats?.totalEmployees ? `${((n / stats.totalEmployees) * 100).toFixed(1)}%` : '0%')
  const withPageReset = (setter: (v: string) => void) => (v: string) => {
    setter(v)
    setPage(1)
  }

  return (
    <div className="space-y-6">
      <PayrollPageHeader
        trail={['Tax Declarations']}
        title="Tax Declarations"
        subtitle="Review employee tax regimes, investments and exemptions used for TDS."
        actions={
          <>
            <select value={financialYear} onChange={(e) => withPageReset(setFinancialYear)(e.target.value)} className={payrollSelectClass}>
              {fyOptions.map((fy) => (
                <option key={fy} value={fy}>
                  {fyLabel(fy)}
                </option>
              ))}
            </select>
            <button
              type="button"
              disabled={items.length === 0}
              onClick={() =>
                downloadCsv(
                  `tax-declarations-${financialYear}.csv`,
                  ['Employee Code', 'Name', 'Department', 'Status', 'Regime', 'Total Declared', 'Submitted On', 'Reviewed By'],
                  items.map((row) => [
                    row.employee.employeeCode,
                    row.employee.name,
                    row.employee.department?.name ?? '',
                    row.status,
                    row.declaration?.taxRegime ?? '',
                    row.declaration?.totalDeclared ?? '',
                    row.declaration?.submittedAt ? formatDate(row.declaration.submittedAt) : '',
                    row.declaration?.review?.by ?? '',
                  ]),
                )
              }
              className={secondaryButtonClass}
            >
              <Download size={16} />
              Export
            </button>
            {canVerify && (
              <button type="button" onClick={() => setFiling({ employee: null, declaration: null })} className={primaryButtonClass}>
                <Plus size={16} />
                Add Declaration
              </button>
            )}
          </>
        }
      />

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile icon={FileText} tone="primary" label="Employees" value={`${stats?.totalEmployees ?? 0}`} sublabel={fyLabel(financialYear)} loading={isLoading} />
        <StatTile
          icon={CheckCircle2}
          tone="success"
          label="Verified"
          value={`${stats?.verified ?? 0}`}
          sublabel={`${stats?.submitted ?? 0} awaiting review`}
          loading={isLoading}
        />
        <StatTile
          icon={Clock}
          tone="warning"
          label="Not Submitted"
          value={`${(stats?.notSubmitted ?? 0) + (stats?.draft ?? 0)}`}
          sublabel={pct((stats?.notSubmitted ?? 0) + (stats?.draft ?? 0))}
          loading={isLoading}
        />
        <StatTile icon={XCircle} tone="danger" label="Rejected" value={`${stats?.rejected ?? 0}`} sublabel={pct(stats?.rejected ?? 0)} loading={isLoading} />
      </div>

      <PayrollFilterBar
        searchValue={search}
        onSearchChange={withPageReset(setSearch)}
        searchPlaceholder="Search by employee name, ID or email..."
        onReset={() => {
          setSearch('')
          setStatus('')
          setRegime('')
          setPage(1)
        }}
        hasFilters={Boolean(search || status || regime)}
      >
        <select value={status} onChange={(e) => withPageReset(setStatus)(e.target.value)} className={payrollSelectClass}>
          <option value="">All Statuses</option>
          {STATUSES.map((option) => (
            <option key={option} value={option}>
              {humanize(option)}
            </option>
          ))}
        </select>
        <select value={regime} onChange={(e) => withPageReset(setRegime)(e.target.value)} className={payrollSelectClass}>
          <option value="">All Regimes</option>
          <option value="OLD">Old</option>
          <option value="NEW">New</option>
        </select>
      </PayrollFilterBar>

      {error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load tax declarations.')} />
      ) : (
        <Card className="p-0">
          {isLoading ? (
            <TableSkeleton columns={7} />
          ) : items.length === 0 ? (
            <EmptyState message="No employees match your search or filters." />
          ) : (
            <div className="overflow-x-auto table-scroll">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
                  <tr>
                    <th className="px-5 py-3">Employee</th>
                    <th className="px-5 py-3">Employee ID</th>
                    <th className="px-5 py-3">Department</th>
                    <th className="px-5 py-3">Tax Regime</th>
                    <th className="px-5 py-3">Declared</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Submitted On</th>
                    <th className="px-5 py-3">Reviewed By</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-base">
                  {items.map((row, index) => (
                    <tr
                      key={row.employee.id}
                      onClick={() => {
                        if (row.declaration) setViewing({ employee: row.employee, declaration: row.declaration })
                        else if (canVerify) setFiling({ employee: row.employee, declaration: null })
                      }}
                      className={`hover:bg-surface-container-low ${row.declaration || canVerify ? 'cursor-pointer' : ''}`}
                    >
                      <td className="px-5 py-3">
                        <EmployeeCell name={row.employee.name} sub={row.employee.email} index={index} />
                      </td>
                      <td className="px-5 py-3 text-on-surface-variant">{row.employee.employeeCode}</td>
                      <td className="px-5 py-3 text-on-surface-variant">{row.employee.department?.name ?? '—'}</td>
                      <td className="px-5 py-3">
                        {row.declaration ? <Badge status={row.declaration.taxRegime} label={row.declaration.taxRegime} /> : '—'}
                      </td>
                      <td className="px-5 py-3 text-on-surface-variant">{row.declaration ? formatInr(row.declaration.totalDeclared) : '—'}</td>
                      <td className="px-5 py-3"><Badge status={row.status} /></td>
                      <td className="px-5 py-3 text-on-surface-variant">{formatDate(row.declaration?.submittedAt)}</td>
                      <td className="px-5 py-3 text-on-surface-variant">{row.declaration?.review?.by ?? '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <TableFooter total={total} rangeStart={rangeStart} rangeEnd={rangeEnd} noun="employees" page={page} totalPages={totalPages} onPageChange={setPage} />
        </Card>
      )}

      {viewing && (
        <DeclarationDrawer
          employee={viewing.employee}
          declaration={viewing.declaration}
          financialYear={financialYear}
          onClose={() => setViewing(null)}
          onEdit={() => {
            setFiling({ employee: viewing.employee, declaration: viewing.declaration })
            setViewing(null)
          }}
        />
      )}
      {filing && (
        <FileDeclarationModal
          financialYear={financialYear}
          employee={filing.employee}
          declaration={filing.declaration}
          onClose={() => setFiling(null)}
        />
      )}
    </div>
  )
}

const TaxDeclarationsPage = () => (
  <RequirePermission permission="payroll:read">
    <TaxDeclarationsPageContent />
  </RequirePermission>
)

export default TaxDeclarationsPage
