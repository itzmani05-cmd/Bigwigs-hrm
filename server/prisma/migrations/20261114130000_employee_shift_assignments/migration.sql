-- CreateTable
CREATE TABLE "employee_shift_assignments" (
    "id" UUID NOT NULL,
    "employee_id" UUID NOT NULL,
    "shift_id" UUID NOT NULL,
    "effective_from" DATE NOT NULL,
    "effective_to" DATE,
    "reason" TEXT,
    "created_by" UUID,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "employee_shift_assignments_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "employee_shift_assignments_range_check" CHECK ("effective_to" IS NULL OR "effective_to" >= "effective_from")
);

-- CreateIndex
CREATE INDEX "employee_shift_assignments_employee_id_effective_from_idx" ON "employee_shift_assignments"("employee_id", "effective_from");

-- CreateIndex
CREATE INDEX "employee_shift_assignments_shift_id_idx" ON "employee_shift_assignments"("shift_id");

-- AddForeignKey
ALTER TABLE "employee_shift_assignments" ADD CONSTRAINT "employee_shift_assignments_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "employee_shift_assignments" ADD CONSTRAINT "employee_shift_assignments_shift_id_fkey" FOREIGN KEY ("shift_id") REFERENCES "shifts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Backfill: everyone with a shift today starts with one open-ended assignment
-- from their joining date, so the history begins from what the system already
-- believed. Earlier temporary swaps were never recorded and can't be recovered.
INSERT INTO "employee_shift_assignments" ("id", "employee_id", "shift_id", "effective_from", "reason")
SELECT gen_random_uuid(), e."id", e."shift_id", e."joining_date", 'Initial assignment (migrated)'
FROM "employees" e
WHERE e."shift_id" IS NOT NULL;
