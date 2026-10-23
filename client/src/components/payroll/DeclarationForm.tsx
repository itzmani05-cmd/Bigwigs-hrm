import { DECLARATION_FIELDS, formatInr } from '../../lib/payrollApi'
import type { DeclarationDraft } from './declarationDraft'
import { Field, inputClass } from './ui'
import { parseAmount } from './payrollHelpers'

const DeclarationForm = ({
  draft,
  onChange,
  disabled,
}: {
  draft: DeclarationDraft
  onChange: (draft: DeclarationDraft) => void
  disabled?: boolean
}) => {
  const total = DECLARATION_FIELDS.reduce((sum, f) => sum + (parseAmount(draft.amounts[f.key]) || 0), 0)
  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 text-xs font-semibold text-on-surface-variant">Tax regime</p>
        <div className="grid grid-cols-2 gap-2">
          {(['NEW', 'OLD'] as const).map((regime) => (
            <button
              key={regime}
              type="button"
              disabled={disabled}
              onClick={() => onChange({ ...draft, regime })}
              className={`rounded-surface border px-3 py-2.5 text-left text-sm transition ${
                draft.regime === regime ? 'border-primary bg-primary/5' : 'border-border-base hover:bg-surface-container-low'
              }`}
            >
              <p className="font-semibold text-on-surface">{regime === 'NEW' ? 'New regime' : 'Old regime'}</p>
              <p className="text-xs text-on-surface-variant">
                {regime === 'NEW' ? 'Lower slabs, ₹75,000 standard deduction, no other deductions' : 'Higher slabs, but HRA, 80C, 80D and home loan count'}
              </p>
            </button>
          ))}
        </div>
      </div>

      {draft.regime === 'OLD' ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {DECLARATION_FIELDS.map((field) => (
            <Field key={field.key} label={field.label} hint={field.hint}>
              <input
                value={draft.amounts[field.key]}
                disabled={disabled}
                onChange={(e) => onChange({ ...draft, amounts: { ...draft.amounts, [field.key]: e.target.value } })}
                className={inputClass}
                inputMode="decimal"
                placeholder="0"
              />
            </Field>
          ))}
          <p className="text-sm font-semibold text-on-surface sm:col-span-2">Total declared: {formatInr(total)}</p>
        </div>
      ) : (
        <p className="rounded-control bg-info/5 px-3 py-2 text-sm text-info-text">
          Under the new regime only the standard deduction applies, so there is nothing else to declare.
        </p>
      )}

      <Field label="Notes (optional)">
        <textarea
          value={draft.notes}
          disabled={disabled}
          onChange={(e) => onChange({ ...draft, notes: e.target.value })}
          rows={2}
          className={inputClass}
        />
      </Field>
    </div>
  )
}

export default DeclarationForm
