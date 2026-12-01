/** The one text-field look. Use `inputClass` for full-width form fields and `inputInlineClass` for filter bars. */
const fieldBase =
  'ui-field rounded-control border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface shadow-sm transition duration-150 placeholder:text-outline hover:border-outline-variant focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:bg-surface-container-low disabled:opacity-70 disabled:shadow-none'

export const inputClass = `w-full ${fieldBase}`
export const inputInlineClass = fieldBase
