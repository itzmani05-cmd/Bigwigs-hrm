-- Requires payroll_lop.date to fall within its payroll_item's payroll run
-- period — otherwise an LOP entry could be dated in a completely different
-- month than the run it's attached to.

CREATE OR REPLACE FUNCTION check_payroll_lop_date_within_period() RETURNS TRIGGER AS $$
DECLARE
  v_period_start DATE;
  v_period_end DATE;
BEGIN
  SELECT pr."period_start", pr."period_end" INTO v_period_start, v_period_end
    FROM "payroll_items" pi
    JOIN "payroll_runs" pr ON pr."id" = pi."payroll_run_id"
    WHERE pi."id" = NEW."payroll_item_id";
  IF v_period_start IS NULL OR NEW."date" < v_period_start OR NEW."date" > v_period_end THEN
    RAISE EXCEPTION 'PayrollLOP date % is outside its payroll run period [%, %]', NEW."date", v_period_start, v_period_end;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER "payroll_lop_date_within_period_check"
BEFORE INSERT OR UPDATE OF "date", "payroll_item_id" ON "payroll_lop"
FOR EACH ROW EXECUTE FUNCTION check_payroll_lop_date_within_period();
