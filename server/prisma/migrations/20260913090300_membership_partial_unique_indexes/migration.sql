-- Replaces the plain (team_id, employee_id) / (project_id, employee_id)
-- unique constraints with partial unique indexes scoped to is_active = true.
-- This lets an employee leave and later rejoin a team/project as a brand
-- new history row, while still guaranteeing at most one *active*
-- membership row per (team, employee) or (project, employee) pair.
--
-- Prisma's schema.prisma can't express a partial unique index natively, so
-- these are created here directly; schema.prisma only keeps a plain
-- (non-unique) @@index on the same columns for query performance.

-- DropIndex
DROP INDEX "team_members_team_id_employee_id_key";
DROP INDEX "project_members_project_id_employee_id_key";

-- CreateIndex
CREATE UNIQUE INDEX "team_members_team_id_employee_id_active_key"
  ON "team_members"("team_id", "employee_id")
  WHERE "is_active" = true;

CREATE UNIQUE INDEX "project_members_project_id_employee_id_active_key"
  ON "project_members"("project_id", "employee_id")
  WHERE "is_active" = true;

-- Plain (non-partial) index for lookups that don't filter on is_active,
-- matching schema.prisma's @@index([teamId, employeeId]) / @@index([projectId, employeeId]).
CREATE INDEX "team_members_team_id_employee_id_idx" ON "team_members"("team_id", "employee_id");
CREATE INDEX "project_members_project_id_employee_id_idx" ON "project_members"("project_id", "employee_id");
