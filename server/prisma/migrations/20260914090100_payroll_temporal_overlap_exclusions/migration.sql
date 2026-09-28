-- Blocks overlapping effective date ranges for the same key, so "which
-- salary/rule applied on this date" never has more than one answer among
-- active rows. A plain unique index can't express "no overlapping range for
-- this key", so these use Postgres EXCLUDE constraints instead. Each is
-- scoped to is_active = true: a superseded/deactivated row is allowed to
-- keep whatever historical range it had.

CREATE EXTENSION IF NOT EXISTS btree_gist;

-- employee_salaries: at most one active salary period per employee at a time.
ALTER TABLE "employee_salaries" ADD CONSTRAINT "employee_salaries_no_overlapping_active_periods"
  EXCLUDE USING gist (
    "employee_id" WITH =,
    daterange("effective_from", COALESCE("effective_to", 'infinity'::date), '[]') WITH &&
  )
  WHERE ("is_active");

-- professional_tax_rules: at most one active PT slab per state at a time.
ALTER TABLE "professional_tax_rules" ADD CONSTRAINT "professional_tax_rules_no_overlapping_active_periods"
  EXCLUDE USING gist (
    "state_code" WITH =,
    daterange("effective_from", COALESCE("effective_to", 'infinity'::date), '[]') WITH &&
  )
  WHERE ("is_active");

-- payroll_statutory_rules: at most one active rule version per statutory type at a time.
ALTER TABLE "payroll_statutory_rules" ADD CONSTRAINT "payroll_statutory_rules_no_overlapping_active_periods"
  EXCLUDE USING gist (
    "type" WITH =,
    daterange("effective_from", COALESCE("effective_to", 'infinity'::date), '[]') WITH &&
  )
  WHERE ("is_active");
