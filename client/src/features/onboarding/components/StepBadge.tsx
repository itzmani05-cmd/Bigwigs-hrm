/** A red star marks a required step; the other states are spelled out. */
export const StepBadge = ({ kind }: { kind: 'required' | 'optional' | 'locked' }) =>
  kind === 'required' ? (
    <span title="Required" className="text-base font-bold leading-none text-danger-text">
      <span aria-hidden="true">*</span>
      <span className="sr-only">(required)</span>
    </span>
  ) : (
    <span className="rounded bg-on-surface-variant/10 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-on-surface-variant">
      {kind}
    </span>
  )
