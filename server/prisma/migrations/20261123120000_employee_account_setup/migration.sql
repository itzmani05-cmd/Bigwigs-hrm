-- AlterTable
ALTER TABLE "employees" ADD COLUMN "setup_completed_at" TIMESTAMPTZ;

-- AlterTable
ALTER TABLE "employee_personal_info" ADD COLUMN "blood_group" VARCHAR(10),
ADD COLUMN "permanent_address" TEXT;

-- Everyone who exists today is already working in the app: only employees created
-- from now on go through the first-login setup.
UPDATE "employees" SET "setup_completed_at" = NOW();
