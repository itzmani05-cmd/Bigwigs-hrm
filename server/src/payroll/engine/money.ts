/**
 * Payroll math runs on plain numbers and rounds at every step that produces a
 * stored amount, so a value is never persisted with more precision than its
 * Decimal(14, 2) column holds.
 */
export const round2 = (value: number) =>
  Math.round((value + Number.EPSILON) * 100) / 100;

/** PF, PT and TDS are deducted in whole rupees, rounded to nearest. */
export const roundRupee = (value: number) => Math.round(value);

/** ESI contributions are rounded up to the next rupee. */
export const ceilRupee = (value: number) => Math.ceil(round2(value));

export const sum = (values: number[]) =>
  round2(values.reduce((total, value) => total + value, 0));
