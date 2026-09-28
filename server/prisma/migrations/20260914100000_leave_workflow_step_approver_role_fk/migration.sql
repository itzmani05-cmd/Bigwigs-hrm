-- approver_role was a free-text VARCHAR that could reference a role name
-- that doesn't exist in the roles table, silently breaking approval
-- routing. Replaced with a real FK to roles.id. Nothing currently writes to
-- leave_workflow_steps (no service code, no seed data), so this drops the
-- old column and adds the new one as NOT NULL directly — if this table ever
-- holds real rows before running this migration, back-fill approver_role_id
-- first or this ADD COLUMN will fail.

-- AlterTable
ALTER TABLE "leave_workflow_steps" DROP COLUMN "approver_role",
ADD COLUMN     "approver_role_id" UUID NOT NULL;

-- CreateIndex
CREATE INDEX "leave_workflow_steps_approver_role_id_idx" ON "leave_workflow_steps"("approver_role_id");

-- AddForeignKey
ALTER TABLE "leave_workflow_steps" ADD CONSTRAINT "leave_workflow_steps_approver_role_id_fkey" FOREIGN KEY ("approver_role_id") REFERENCES "roles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
