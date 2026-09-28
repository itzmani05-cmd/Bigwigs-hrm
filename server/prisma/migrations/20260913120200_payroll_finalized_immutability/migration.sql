-- Once a PayrollRun is FINALIZED, its own row and every payroll_item under
-- it (plus each item's lines/LOP entries/statutory contributions/tax
-- computation) become immutable. A correction to a finalized payroll is
-- made by inserting a new payroll_adjustments row against the item, not by
-- editing the original calculation — payroll_adjustments and payslips are
-- deliberately NOT covered by this trigger, since they're the sanctioned
-- post-finalization write paths (a correction, or a (re)generated payslip).

-- 1) payroll_runs itself: no update or delete once FINALIZED.
CREATE OR REPLACE FUNCTION check_payroll_run_immutable() RETURNS TRIGGER AS $$
BEGIN
  IF OLD."status" = 'FINALIZED' THEN
    RAISE EXCEPTION 'Payroll run % is finalized and cannot be modified or deleted', OLD."id";
  END IF;
  IF TG_OP = 'DELETE' THEN
    RETURN OLD;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER "payroll_run_immutable_check"
BEFORE UPDATE OR DELETE ON "payroll_runs"
FOR EACH ROW EXECUTE FUNCTION check_payroll_run_immutable();

-- 2) payroll_items: no insert/update/delete once the parent run is FINALIZED.
CREATE OR REPLACE FUNCTION check_payroll_item_immutable() RETURNS TRIGGER AS $$
DECLARE
  v_run_status "PayrollRunStatus";
  v_run_id UUID;
BEGIN
  v_run_id := COALESCE(NEW."payroll_run_id", OLD."payroll_run_id");
  SELECT "status" INTO v_run_status FROM "payroll_runs" WHERE "id" = v_run_id;
  IF v_run_status = 'FINALIZED' THEN
    RAISE EXCEPTION 'Payroll run % is finalized; payroll items cannot be added, changed, or removed', v_run_id;
  END IF;
  IF TG_OP = 'DELETE' THEN
    RETURN OLD;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER "payroll_item_immutable_check"
BEFORE INSERT OR UPDATE OR DELETE ON "payroll_items"
FOR EACH ROW EXECUTE FUNCTION check_payroll_item_immutable();

-- 3) payroll_item children that make up the finalized calculation snapshot:
--    payroll_lines, payroll_lop, statutory_contributions, tax_computations.
CREATE OR REPLACE FUNCTION check_payroll_item_child_immutable() RETURNS TRIGGER AS $$
DECLARE
  v_run_status "PayrollRunStatus";
  v_item_id UUID;
BEGIN
  v_item_id := COALESCE(NEW."payroll_item_id", OLD."payroll_item_id");
  SELECT pr."status" INTO v_run_status
    FROM "payroll_items" pi
    JOIN "payroll_runs" pr ON pr."id" = pi."payroll_run_id"
    WHERE pi."id" = v_item_id;
  IF v_run_status = 'FINALIZED' THEN
    RAISE EXCEPTION 'Payroll item % belongs to a finalized run and its calculation cannot be changed; use a payroll_adjustments entry instead', v_item_id;
  END IF;
  IF TG_OP = 'DELETE' THEN
    RETURN OLD;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER "payroll_line_immutable_check"
BEFORE INSERT OR UPDATE OR DELETE ON "payroll_lines"
FOR EACH ROW EXECUTE FUNCTION check_payroll_item_child_immutable();

CREATE TRIGGER "payroll_lop_immutable_check"
BEFORE INSERT OR UPDATE OR DELETE ON "payroll_lop"
FOR EACH ROW EXECUTE FUNCTION check_payroll_item_child_immutable();

CREATE TRIGGER "statutory_contribution_immutable_check"
BEFORE INSERT OR UPDATE OR DELETE ON "statutory_contributions"
FOR EACH ROW EXECUTE FUNCTION check_payroll_item_child_immutable();

CREATE TRIGGER "tax_computation_immutable_check"
BEFORE INSERT OR UPDATE OR DELETE ON "tax_computations"
FOR EACH ROW EXECUTE FUNCTION check_payroll_item_child_immutable();
