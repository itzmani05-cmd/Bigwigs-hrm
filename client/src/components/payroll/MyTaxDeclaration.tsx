import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { toast } from 'sonner'
import { getApiErrorMessage, toastApiError } from '../../lib/api'
import { formatDate, formatDateTime } from '../../lib/format'
import {
  fetchMyDeclaration,
  financialYearOf,
  fyLabel,
  saveMyDeclaration,
  submitMyDeclaration,
  type MyTaxDeclaration as MyDeclaration,
} from '../../lib/payrollApi'
import Badge from '../ui/Badge'
import { Card } from '../ui/Card'
import { DetailRowsSkeleton } from '../ui/Skeleton'
import { ErrorState } from '../ui/States'
import DeclarationForm from './DeclarationForm'
import { draftFrom, draftToInput, type DeclarationDraft } from './declarationDraft'
import { payrollSelectClass } from './PayrollFilterBar'
import { primaryButtonClass, secondaryButtonClass } from './ui'

const nextFinancialYear = (fy: string) => {
  const start = Number(fy.slice(0, 4)) + 1
  return `${start}-${start + 1}`
}

const MyTaxDeclaration = () => {
  const queryClient = useQueryClient()
  const current = financialYearOf()
  const [financialYear, setFinancialYear] = useState(current)
  const [draft, setDraft] = useState<DeclarationDraft | null>(null)

  const { data, isLoading, error } = useQuery({
    queryKey: ['my-tax-declaration', financialYear],
    queryFn: () => fetchMyDeclaration(financialYear),
  })
  // Reset the form whenever a different year (or fresh server data) loads.
  const [draftSource, setDraftSource] = useState<typeof data>()
  if (data && data !== draftSource) {
    setDraftSource(data)
    setDraft(draftFrom(data.declaration))
  }

  const onSaved = (result: MyDeclaration, message: string) => {
    queryClient.setQueryData(['my-tax-declaration', financialYear], result)
    toast.success(message)
  }
  const saveMutation = useMutation({
    mutationFn: () => saveMyDeclaration(draftToInput(draft!, financialYear)!),
    onSuccess: (result) => onSaved(result, 'Draft saved'),
    onError: (err) => toastApiError(err, 'Could not save your declaration.'),
  })
  const submitMutation = useMutation({
    mutationFn: async () => {
      await saveMyDeclaration(draftToInput(draft!, financialYear)!)
      return submitMyDeclaration(financialYear)
    },
    onSuccess: (result) => onSaved(result, 'Declaration submitted to HR'),
    onError: (err) => toastApiError(err, 'Could not submit your declaration.'),
  })

  const declaration = data?.declaration
  const editable = data?.editable ?? false
  const valid = draft ? draftToInput(draft, financialYear) !== null : false
  const busy = saveMutation.isPending || submitMutation.isPending

  return (
    <Card>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-section-heading text-on-surface">Tax Declaration</h2>
          <p className="mt-1 text-sm text-on-surface-variant">
            Your choice of regime and investments decides the income tax (TDS) deducted from your salary.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {declaration && <Badge status={declaration.status} />}
          <select value={financialYear} onChange={(e) => setFinancialYear(e.target.value)} className={payrollSelectClass}>
            {[current, nextFinancialYear(current)].map((fy) => (
              <option key={fy} value={fy}>
                {fyLabel(fy)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        {isLoading || !draft ? (
          error ? (
            <ErrorState message={getApiErrorMessage(error, 'Could not load your declaration.')} />
          ) : (
            <DetailRowsSkeleton rows={4} />
          )
        ) : (
          <>
            {declaration?.status === 'REJECTED' && declaration.review?.reason && (
              <p className="mb-3 rounded-control bg-danger/5 px-3 py-2 text-sm text-danger-text">
                HR returned this declaration: {declaration.review.reason}. Update it and submit again.
              </p>
            )}
            {declaration?.status === 'VERIFIED' && (
              <p className="mb-3 rounded-control bg-success/5 px-3 py-2 text-sm text-success-text">
                Verified{declaration.review?.by ? ` by ${declaration.review.by}` : ''}
                {declaration.review ? ` on ${formatDateTime(declaration.review.at)}` : ''}. Contact HR to change it.
              </p>
            )}
            {declaration?.status === 'SUBMITTED' && (
              <p className="mb-3 rounded-control bg-info/5 px-3 py-2 text-sm text-info-text">
                Submitted {formatDate(declaration.submittedAt)} and waiting for HR. Editing it moves it back to draft.
              </p>
            )}
            <DeclarationForm draft={draft} onChange={setDraft} disabled={!editable || busy} />
            {editable && (
              <div className="mt-4 flex justify-end gap-2">
                <button type="button" disabled={!valid || busy} onClick={() => saveMutation.mutate()} className={secondaryButtonClass}>
                  Save draft
                </button>
                <button type="button" disabled={!valid || busy} onClick={() => submitMutation.mutate()} className={primaryButtonClass}>
                  {submitMutation.isPending ? 'Submitting…' : 'Submit to HR'}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </Card>
  )
}

export default MyTaxDeclaration
