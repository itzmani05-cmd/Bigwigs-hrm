-- employees: an employee can't be their own reporting manager. (A full
-- manager-cycle guard — A manages B manages A — would need a recursive
-- trigger; not added here.)
ALTER TABLE "employees" ADD CONSTRAINT "employees_reporting_manager_not_self_check"
  CHECK ("reporting_manager_id" IS NULL OR "reporting_manager_id" != "id");

-- events: end_at must be after start_at when set (the same date-ordering
-- check already applied to leave_requests/projects/tasks/etc. was missed
-- for events in the original pass).
ALTER TABLE "events" ADD CONSTRAINT "events_end_after_start_check"
  CHECK ("end_at" IS NULL OR "end_at" >= "start_at");
