export interface CsvColumn<T> {
  header: string;
  value: (row: T) => string | number | boolean | null | undefined;
}

/**
 * Minimal RFC-4180 CSV serializer. No external dependency is introduced for
 * this — the project has no existing CSV/Excel generation utility to reuse,
 * and CSV's quoting rules are simple enough to implement correctly in a few
 * lines (see toCsvField below) without pulling in a library.
 */
function toCsvField(
  value: string | number | boolean | null | undefined,
): string {
  if (value === null || value === undefined) {
    return '';
  }
  const text = String(value);
  if (/[",\n\r]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

export function toCsv<T>(rows: T[], columns: CsvColumn<T>[]): string {
  const header = columns.map((column) => toCsvField(column.header)).join(',');
  const lines = rows.map((row) =>
    columns.map((column) => toCsvField(column.value(row))).join(','),
  );
  return [header, ...lines].join('\r\n');
}
