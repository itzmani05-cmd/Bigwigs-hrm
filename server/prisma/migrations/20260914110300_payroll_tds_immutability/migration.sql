-- tax_computations used to be a direct child of payroll_items and was
-- covered by the finalized-run immutability trigger
-- (tax_computation_immutable_check, from 20260913120200). Now that
-- tax_computations no longer has a payroll_item_id column (it's annual, not
-- monthly), that trigger references a column that no longer exists on this
-- table and breaks every write to it — drop it. payroll_tds is the actual
-- payroll_item child now, so it gets the immutability trigger instead,
-- reusing the same check_payroll_item_child_immutable() function already
-- used for payroll_lines/payroll_lop/statutory_contributions.

DROP TRIGGER "tax_computation_immutable_check" ON "tax_computations";

CREATE TRIGGER "payroll_tds_immutable_check"
BEFORE INSERT OR UPDATE OR DELETE ON "payroll_tds"
FOR EACH ROW EXECUTE FUNCTION check_payroll_item_child_immutable();
