-- Extends the finalized-run immutability rule (see
-- 20260913120200_payroll_finalized_immutability) to payroll_overtime: once
-- an overtime entry is linked to a payroll_item whose run is FINALIZED, its
-- hours/rate/amount can no longer be edited — it was previously exempt,
-- leaving a hole in the audit trail since its amount feeds into payroll
-- math. Reuses check_payroll_item_child_immutable(), which already treats a
-- NULL payroll_item_id (not yet linked to any run) as unrestricted.
CREATE TRIGGER "payroll_overtime_immutable_check"
BEFORE INSERT OR UPDATE OR DELETE ON "payroll_overtime"
FOR EACH ROW EXECUTE FUNCTION check_payroll_item_child_immutable();
