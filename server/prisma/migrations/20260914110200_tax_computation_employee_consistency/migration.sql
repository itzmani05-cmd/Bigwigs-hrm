-- Extends the existing tax_computation_declaration_consistency trigger
-- (from 20260914100300) to also require employee_id to match the linked
-- tax_declaration's employee_id, now that tax_computations carries its own
-- employee_id (added in 20260914110000) instead of reaching the employee
-- only via a now-removed payroll_item link.

CREATE OR REPLACE FUNCTION check_tax_computation_declaration_consistency() RETURNS TRIGGER AS $$
DECLARE
  v_decl_employee_id UUID;
  v_decl_year VARCHAR(9);
  v_decl_regime "TaxRegime";
BEGIN
  IF NEW."tax_declaration_id" IS NOT NULL THEN
    SELECT "employee_id", "financial_year", "tax_regime" INTO v_decl_employee_id, v_decl_year, v_decl_regime
      FROM "tax_declarations" WHERE "id" = NEW."tax_declaration_id";
    IF v_decl_employee_id <> NEW."employee_id" OR v_decl_year <> NEW."financial_year" OR v_decl_regime <> NEW."regime" THEN
      RAISE EXCEPTION 'TaxComputation (employee %, %, %) does not match its tax declaration (employee %, %, %)',
        NEW."employee_id", NEW."financial_year", NEW."regime", v_decl_employee_id, v_decl_year, v_decl_regime;
    END IF;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER "tax_computation_declaration_consistency_check" ON "tax_computations";
CREATE TRIGGER "tax_computation_declaration_consistency_check"
BEFORE INSERT OR UPDATE OF "tax_declaration_id", "employee_id", "financial_year", "regime" ON "tax_computations"
FOR EACH ROW EXECUTE FUNCTION check_tax_computation_declaration_consistency();
