/**
 * Ceilings for money amounts accepted by the payroll API. The database columns
 * are NUMERIC(14,2), so anything near ₹1 trillion overflows and used to
 * surface as a 500; these keep amounts well inside it and sensible.
 */

/** A monthly pay figure: gross, CTC, a fixed component, a wage ceiling, a tax slab (₹1 crore). */
export const MAX_MONTHLY_AMOUNT = 10_000_000;

/** A one-off adjustment: bonus, arrear, recovery, advance (₹10 crore). */
export const MAX_ADJUSTMENT_AMOUNT = 100_000_000;

/** A yearly figure on a tax declaration: rent, investments, loan interest (₹100 crore). */
export const MAX_ANNUAL_AMOUNT = 1_000_000_000;
