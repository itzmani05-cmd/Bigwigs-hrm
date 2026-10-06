/** Codes are stored trimmed and upper-cased so lookups are case-insensitive. */
export const upperCode = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim().toUpperCase() : value;
