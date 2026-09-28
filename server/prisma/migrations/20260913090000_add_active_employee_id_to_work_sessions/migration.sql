-- AlterTable
ALTER TABLE "work_sessions" ADD COLUMN "active_employee_id" UUID;

-- Backfill: mirror employee_id onto any currently-open session (ended_at
-- IS NULL) so the unique constraint below doesn't silently orphan an
-- in-flight session that started before this migration.
UPDATE "work_sessions" SET "active_employee_id" = "employee_id" WHERE "ended_at" IS NULL;

-- CreateIndex
-- Postgres treats each NULL as distinct, so ended sessions (active_employee_id
-- = NULL) never collide; this only blocks a second concurrent open session
-- for the same employee.
CREATE UNIQUE INDEX "work_sessions_active_employee_id_key" ON "work_sessions"("active_employee_id");
