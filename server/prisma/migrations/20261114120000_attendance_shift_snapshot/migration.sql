-- AlterTable
ALTER TABLE "attendance" ADD COLUMN "shift_id" UUID;

-- Backfill: existing records take the employee's current shift (the best
-- information available for history recorded before this column existed).
UPDATE "attendance" a
SET "shift_id" = e."shift_id"
FROM "employees" e
WHERE a."employee_id" = e."id" AND e."shift_id" IS NOT NULL;

-- CreateIndex
CREATE INDEX "attendance_shift_id_attendance_date_idx" ON "attendance"("shift_id", "attendance_date");

-- AddForeignKey
ALTER TABLE "attendance" ADD CONSTRAINT "attendance_shift_id_fkey" FOREIGN KEY ("shift_id") REFERENCES "shifts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
