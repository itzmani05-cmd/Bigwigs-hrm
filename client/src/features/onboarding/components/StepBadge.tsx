export const StepBadge = ({ kind }: { kind: 'required' | 'optional' | 'locked' }) => (
  <span
    className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
      kind === 'required' ? 'bg-danger/10 text-danger-text' : 'bg-on-surface-variant/10 text-on-surface-variant'
    }`}
  >
    {kind}
  </span>
)
