-- Enforces two structural invariants that Prisma's relational model alone
-- can't express, using BEFORE INSERT/UPDATE triggers so they hold for every
-- write path (application code, raw SQL, bulk scripts) rather than only
-- code paths that remember to check.

-- 1) tasks.board_id must belong to tasks.project_id, and tasks.group_id must
--    belong to tasks.board_id — otherwise a task could reference a board
--    from a different project or a group from a different board.
CREATE OR REPLACE FUNCTION check_task_hierarchy() RETURNS TRIGGER AS $$
DECLARE
  v_board_project_id UUID;
  v_group_board_id UUID;
BEGIN
  SELECT "project_id" INTO v_board_project_id
    FROM "boards" WHERE "id" = NEW."board_id";
  IF v_board_project_id IS NULL OR v_board_project_id <> NEW."project_id" THEN
    RAISE EXCEPTION 'Task board % does not belong to project %', NEW."board_id", NEW."project_id";
  END IF;

  SELECT "board_id" INTO v_group_board_id
    FROM "board_groups" WHERE "id" = NEW."group_id";
  IF v_group_board_id IS NULL OR v_group_board_id <> NEW."board_id" THEN
    RAISE EXCEPTION 'Task group % does not belong to board %', NEW."group_id", NEW."board_id";
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER "task_hierarchy_check"
BEFORE INSERT OR UPDATE OF "project_id", "board_id", "group_id" ON "tasks"
FOR EACH ROW EXECUTE FUNCTION check_task_hierarchy();

-- 2) breaks.employee_id must match the employee_id on breaks.attendance_id,
--    and if breaks.work_session_id is set, that session must belong to the
--    same employee and attendance record.
CREATE OR REPLACE FUNCTION check_break_consistency() RETURNS TRIGGER AS $$
DECLARE
  v_attendance_employee_id UUID;
  v_session_employee_id UUID;
  v_session_attendance_id UUID;
BEGIN
  SELECT "employee_id" INTO v_attendance_employee_id
    FROM "attendance" WHERE "id" = NEW."attendance_id";
  IF v_attendance_employee_id IS NULL OR v_attendance_employee_id <> NEW."employee_id" THEN
    RAISE EXCEPTION 'Break employee % does not match attendance % employee', NEW."employee_id", NEW."attendance_id";
  END IF;

  IF NEW."work_session_id" IS NOT NULL THEN
    SELECT "employee_id", "attendance_id" INTO v_session_employee_id, v_session_attendance_id
      FROM "work_sessions" WHERE "id" = NEW."work_session_id";
    IF v_session_employee_id IS NULL
       OR v_session_employee_id <> NEW."employee_id"
       OR v_session_attendance_id <> NEW."attendance_id" THEN
      RAISE EXCEPTION 'Break work session % does not match its employee/attendance', NEW."work_session_id";
    END IF;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER "break_consistency_check"
BEFORE INSERT OR UPDATE OF "employee_id", "attendance_id", "work_session_id" ON "breaks"
FOR EACH ROW EXECUTE FUNCTION check_break_consistency();
