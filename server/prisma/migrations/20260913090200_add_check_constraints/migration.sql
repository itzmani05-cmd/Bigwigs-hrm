-- Database-level guards against data that the app layer currently doesn't
-- (and can't fully) prevent: reversed date ranges and negative durations/
-- amounts. Existing rows that already violate one of these must be fixed
-- before this migration will apply.

-- employees: can't exit before joining
ALTER TABLE "employees" ADD CONSTRAINT "employees_exit_after_joining_check"
  CHECK ("exit_date" IS NULL OR "exit_date" >= "joining_date");

-- team_members / project_members: can't leave before joining
ALTER TABLE "team_members" ADD CONSTRAINT "team_members_left_after_joined_check"
  CHECK ("left_at" IS NULL OR "left_at" >= "joined_at");
ALTER TABLE "project_members" ADD CONSTRAINT "project_members_left_after_joined_check"
  CHECK ("left_at" IS NULL OR "left_at" >= "joined_at");

-- attendance: non-negative minute totals
ALTER TABLE "attendance" ADD CONSTRAINT "attendance_late_minutes_nonnegative_check"
  CHECK ("late_minutes" >= 0);
ALTER TABLE "attendance" ADD CONSTRAINT "attendance_total_work_minutes_nonnegative_check"
  CHECK ("total_work_minutes" >= 0);
ALTER TABLE "attendance" ADD CONSTRAINT "attendance_total_break_minutes_nonnegative_check"
  CHECK ("total_break_minutes" >= 0);

-- work_sessions: end after start, non-negative duration
ALTER TABLE "work_sessions" ADD CONSTRAINT "work_sessions_ended_after_started_check"
  CHECK ("ended_at" IS NULL OR "ended_at" >= "started_at");
ALTER TABLE "work_sessions" ADD CONSTRAINT "work_sessions_duration_nonnegative_check"
  CHECK ("duration_minutes" IS NULL OR "duration_minutes" >= 0);

-- breaks: end after start, non-negative duration
ALTER TABLE "breaks" ADD CONSTRAINT "breaks_ended_after_started_check"
  CHECK ("ended_at" IS NULL OR "ended_at" >= "started_at");
ALTER TABLE "breaks" ADD CONSTRAINT "breaks_duration_nonnegative_check"
  CHECK ("duration_minutes" IS NULL OR "duration_minutes" >= 0);

-- shifts: non-negative break/grace minutes
ALTER TABLE "shifts" ADD CONSTRAINT "shifts_break_duration_nonnegative_check"
  CHECK ("break_duration_minutes" >= 0);
ALTER TABLE "shifts" ADD CONSTRAINT "shifts_late_grace_nonnegative_check"
  CHECK ("late_grace_minutes" >= 0);

-- leave_types: non-negative default allocation
ALTER TABLE "leave_types" ADD CONSTRAINT "leave_types_default_days_nonnegative_check"
  CHECK ("default_days_per_year" >= 0);

-- leave_balances: no negative day counts
ALTER TABLE "leave_balances" ADD CONSTRAINT "leave_balances_allocated_days_nonnegative_check"
  CHECK ("allocated_days" >= 0);
ALTER TABLE "leave_balances" ADD CONSTRAINT "leave_balances_carried_forward_days_nonnegative_check"
  CHECK ("carried_forward_days" >= 0);
ALTER TABLE "leave_balances" ADD CONSTRAINT "leave_balances_used_days_nonnegative_check"
  CHECK ("used_days" >= 0);
ALTER TABLE "leave_balances" ADD CONSTRAINT "leave_balances_pending_days_nonnegative_check"
  CHECK ("pending_days" >= 0);
ALTER TABLE "leave_balances" ADD CONSTRAINT "leave_balances_remaining_days_nonnegative_check"
  CHECK ("remaining_days" >= 0);

-- leave_requests: end after start, positive duration
ALTER TABLE "leave_requests" ADD CONSTRAINT "leave_requests_end_after_start_check"
  CHECK ("end_date" >= "start_date");
ALTER TABLE "leave_requests" ADD CONSTRAINT "leave_requests_duration_positive_check"
  CHECK ("duration_days" > 0);

-- projects: end after start
ALTER TABLE "projects" ADD CONSTRAINT "projects_end_after_start_check"
  CHECK ("start_date" IS NULL OR "end_date" IS NULL OR "end_date" >= "start_date");

-- project_targets: non-negative target/current values
ALTER TABLE "project_targets" ADD CONSTRAINT "project_targets_target_value_nonnegative_check"
  CHECK ("target_value" >= 0);
ALTER TABLE "project_targets" ADD CONSTRAINT "project_targets_current_value_nonnegative_check"
  CHECK ("current_value" >= 0);
ALTER TABLE "project_targets" ADD CONSTRAINT "project_targets_due_after_start_check"
  CHECK ("start_date" IS NULL OR "due_date" IS NULL OR "due_date" >= "start_date");

-- tasks: due after start
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_due_after_start_check"
  CHECK ("start_date" IS NULL OR "due_date" IS NULL OR "due_date" >= "start_date");
