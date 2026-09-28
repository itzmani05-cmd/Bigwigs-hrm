-- 1) Stop the same statutory contribution being recorded twice for one
--    payslip. sub_type is nullable (Postgres treats NULL <> NULL, so a plain
--    unique index on (payroll_item_id, type, side, sub_type) would still let
--    two NULL-sub_type rows through) — COALESCE to '' closes that gap.
CREATE UNIQUE INDEX "statutory_contributions_item_type_side_subtype_key"
  ON "statutory_contributions" ("payroll_item_id", "type", "side", (COALESCE("sub_type", '')));

-- 2) salary_components.base_component_id must be set if and only if
--    calculation = PERCENTAGE_OF_COMPONENT, and can't reference itself.
ALTER TABLE "salary_components" ADD CONSTRAINT "salary_components_base_component_matches_calculation_check"
  CHECK (
    ("calculation" = 'PERCENTAGE_OF_COMPONENT' AND "base_component_id" IS NOT NULL)
    OR ("calculation" != 'PERCENTAGE_OF_COMPONENT' AND "base_component_id" IS NULL)
  );
ALTER TABLE "salary_components" ADD CONSTRAINT "salary_components_base_component_not_self_check"
  CHECK ("base_component_id" IS NULL OR "base_component_id" != "id");

-- 3) payroll_runs.period_start must actually fall within (payroll_month,
--    payroll_year) — the two ways of expressing "which month" can't drift apart.
ALTER TABLE "payroll_runs" ADD CONSTRAINT "payroll_runs_period_matches_month_year_check"
  CHECK (
    EXTRACT(YEAR FROM "period_start") = "payroll_year"
    AND EXTRACT(MONTH FROM "period_start") = "payroll_month"
  );
