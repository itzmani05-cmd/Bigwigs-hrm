/** File naming for payroll report exports. */

export function reportFileName(
  reportId: string,
  format: 'csv' | 'json',
): string {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  return `${reportId}-${timestamp}.${format}`;
}
