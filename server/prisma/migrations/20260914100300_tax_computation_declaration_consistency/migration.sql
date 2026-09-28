-- Keeps tax_computations.financial_year/regime consistent with the linked
-- tax_declarations row (when tax_declaration_id is set) — otherwise a
-- computation could silently drift from the declaration it's supposed to
-- be based on.

CREATE OR REPLACE FUNCTION check_tax_computation_declaration_consistency() RETURNS TRIGGER AS $$
DECLARE
  v_decl_year VARCHAR(9);
  v_decl_regime "TaxRegime";
BEGIN
  IF NEW."tax_declaration_id" IS NOT NULL THEN
    SELECT "financial_year", "tax_regime" INTO v_decl_year, v_decl_regime
      FROM "tax_declarations" WHERE "id" = NEW."tax_declaration_id";
    IF v_decl_year <> NEW."financial_year" OR v_decl_regime <> NEW."regime" THEN
      RAISE EXCEPTION 'TaxComputation financial_year/regime (%, %) does not match its tax declaration (%, %)', NEW."financial_year", NEW."regime", v_decl_year, v_decl_regime;
    END IF;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER "tax_computation_declaration_consistency_check"
BEFORE INSERT OR UPDATE OF "tax_declaration_id", "financial_year", "regime" ON "tax_computations"
FOR EACH ROW EXECUTE FUNCTION check_tax_computation_declaration_consistency();
