-- payroll_overtime.employee_id is stored independently of payroll_item_id,
-- so nothing previously stopped overtime recorded for one employee being
-- linked to another employee's payroll item — the same class of bug already
-- fixed for breaks vs attendance/work_sessions. This also requires
-- overtime_date to fall within the linked item's payroll run period, once
-- linked (mirrors the payroll_lop date-within-period trigger).

CREATE OR REPLACE FUNCTION check_payroll_overtime_employee_consistency() RETURNS TRIGGER AS $$
DECLARE
  v_item_employee_id UUID;
BEGIN
  IF NEW."payroll_item_id" IS NOT NULL THEN
    SELECT "employee_id" INTO v_item_employee_id
      FROM "payroll_items" WHERE "id" = NEW."payroll_item_id";
    IF v_item_employee_id IS NULL OR v_item_employee_id <> NEW."employee_id" THEN
      RAISE EXCEPTION 'PayrollOvertime employee % does not match payroll item % employee', NEW."employee_id", NEW."payroll_item_id";
    END IF;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER "payroll_overtime_employee_consistency_check"
BEFORE INSERT OR UPDATE OF "employee_id", "payroll_item_id" ON "payroll_overtime"
FOR EACH ROW EXECUTE FUNCTION check_payroll_overtime_employee_consistency();

CREATE OR REPLACE FUNCTION check_payroll_overtime_date_within_period() RETURNS TRIGGER AS $$
DECLARE
  v_period_start DATE;
  v_period_end DATE;
BEGIN
  IF NEW."payroll_item_id" IS NOT NULL THEN
    SELECT pr."period_start", pr."period_end" INTO v_period_start, v_period_end
      FROM "payroll_items" pi
      JOIN "payroll_runs" pr ON pr."id" = pi."payroll_run_id"
      WHERE pi."id" = NEW."payroll_item_id";
    IF v_period_start IS NULL OR NEW."overtime_date" < v_period_start OR NEW."overtime_date" > v_period_end THEN
      RAISE EXCEPTION 'PayrollOvertime date % is outside its payroll run period [%, %]', NEW."overtime_date", v_period_start, v_period_end;
    END IF;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER "payroll_overtime_date_within_period_check"
BEFORE INSERT OR UPDATE OF "overtime_date", "payroll_item_id" ON "payroll_overtime"
FOR EACH ROW EXECUTE FUNCTION check_payroll_overtime_date_within_period();
