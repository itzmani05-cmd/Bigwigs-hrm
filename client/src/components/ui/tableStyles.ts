/**
 * Shared class names for dense data tables (the Employees look). Plain strings, so a page keeps its own
 * columns, cells and row behavior and only borrows the styling. Same idea as formStyles.ts.
 */
/** Rounded outer frame that holds the table and its footer. */
export const tableFrameClass = 'overflow-hidden rounded-surface border border-border-base bg-surface-container-lowest'
export const tableClass = 'w-full text-left text-sm'
export const theadClass = 'border-b border-border-base bg-surface-container-low text-label-caps uppercase text-on-surface-variant'
export const thClass = 'px-4 py-2.5'
export const tbodyClass = 'divide-y divide-border-base'
export const trClass = 'transition-colors hover:bg-surface-container-low'
export const tdClass = 'px-4 py-2.5'
/** Dims rows while the next page loads (pair with React Query's keepPreviousData). */
export const tableBusyClass = 'opacity-60'
