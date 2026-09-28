-- Re-establishes, on their new home, the two CHECK constraints that used to
-- live on salary_components.calculation/base_component_id (dropped along
-- with those columns in 20260914110000_payroll_final_architecture):
-- base_component_id must be set if and only if calculation =
-- PERCENTAGE_OF_COMPONENT, and can't reference itself. Applied to both
-- salary_structure_components and the new employee_salary_components.

ALTER TABLE "salary_structure_components" ADD CONSTRAINT "salary_structure_components_base_component_matches_calc_check"
  CHECK (
    ("calculation" = 'PERCENTAGE_OF_COMPONENT' AND "base_component_id" IS NOT NULL)
    OR ("calculation" != 'PERCENTAGE_OF_COMPONENT' AND "base_component_id" IS NULL)
  );
ALTER TABLE "salary_structure_components" ADD CONSTRAINT "salary_structure_components_base_component_not_self_check"
  CHECK ("base_component_id" IS NULL OR "base_component_id" != "id");

ALTER TABLE "employee_salary_components" ADD CONSTRAINT "employee_salary_components_base_component_matches_calc_check"
  CHECK (
    ("calculation" = 'PERCENTAGE_OF_COMPONENT' AND "base_component_id" IS NOT NULL)
    OR ("calculation" != 'PERCENTAGE_OF_COMPONENT' AND "base_component_id" IS NULL)
  );
ALTER TABLE "employee_salary_components" ADD CONSTRAINT "employee_salary_components_base_component_not_self_check"
  CHECK ("base_component_id" IS NULL OR "base_component_id" != "id");
