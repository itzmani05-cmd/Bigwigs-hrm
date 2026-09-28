-- =============================================================================
-- DRAFT migration — supersedes 20260913090400_task_hierarchy_and_break_integrity_triggers
-- =============================================================================
--
-- STATUS: NOT APPLIED. This is a draft for review, not a migration folder
-- Prisma will pick up automatically. The live database (confirmed via
-- `prisma migrate status`: "Database schema is up to date!") currently still
-- has tasks.project_id/board_id, breaks.employee_id, and the two triggers
-- from that migration.
--
-- Per the "Task/Break normalization" review item, the decision was to fix
-- this via strict removal (3NF) rather than keeping the redundant columns
-- consistency-checked by trigger. That means the trigger migration is now
-- superseded, not just outdated commentary — actually applying this drops
-- real columns (and any data in them) from a live database, so it needs an
-- explicit go-ahead before running, separate from the schema.prisma edit
-- itself.
--
-- Apply with, e.g.:
--   npx prisma migrate dev --create-only --name supersede_task_hierarchy_triggers
--   (then replace the generated empty migration.sql with this file's contents)
--   npx prisma migrate dev

-- 1) Drop the triggers/functions from 20260913090400, which reference
--    columns this migration is about to drop.
DROP TRIGGER IF EXISTS "task_hierarchy_check" ON "tasks";
DROP FUNCTION IF EXISTS check_task_hierarchy();

DROP TRIGGER IF EXISTS "break_consistency_check" ON "breaks";
DROP FUNCTION IF EXISTS check_break_consistency();

-- 2) Drop the now-redundant columns themselves. Postgres automatically
--    drops each column's own FK constraint and any index scoped only to
--    that column when the column is dropped.
ALTER TABLE "tasks" DROP COLUMN "project_id";
ALTER TABLE "tasks" DROP COLUMN "board_id";

ALTER TABLE "breaks" DROP COLUMN "employee_id";
