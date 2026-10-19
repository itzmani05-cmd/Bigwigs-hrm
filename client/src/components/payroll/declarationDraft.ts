import {
  DECLARATION_FIELDS,
  type DeclarationAmountKey,
  type TaxDeclaration,
  type TaxDeclarationInput,
} from '../../lib/payrollApi'
import { parseAmount } from './payrollHelpers'

/** Regime choice plus the old-regime amounts, as typed (the new regime allows none of them). */
export interface DeclarationDraft {
  regime: 'OLD' | 'NEW'
  amounts: Record<DeclarationAmountKey, string>
  notes: string
}

export const draftFrom = (declaration: TaxDeclaration | null): DeclarationDraft => ({
  regime: declaration?.taxRegime ?? 'NEW',
  amounts: Object.fromEntries(
    DECLARATION_FIELDS.map((f) => [f.key, declaration?.[f.key] ? String(declaration[f.key]) : '']),
  ) as Record<DeclarationAmountKey, string>,
  notes: declaration?.notes ?? '',
})

export const draftToInput = (draft: DeclarationDraft, financialYear: string): TaxDeclarationInput | null => {
  const input: TaxDeclarationInput = { financialYear, taxRegime: draft.regime, notes: draft.notes.trim() || undefined }
  for (const field of DECLARATION_FIELDS) {
    const value = parseAmount(draft.amounts[field.key])
    if (Number.isNaN(value)) return null
    input[field.key] = value
  }
  return input
}
