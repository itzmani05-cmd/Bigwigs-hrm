-- CreateEnum
CREATE TYPE "ShiftChangeType" AS ENUM ('CHANGE', 'SWAP');

-- CreateEnum
CREATE TYPE "ShiftChangeStatus" AS ENUM ('PENDING_PARTNER', 'PENDING_APPROVAL', 'APPROVED', 'REJECTED', 'CANCELLED');

-- AlterTable
ALTER TABLE "employee_shift_assignments" ADD COLUMN "reminder_sent_at" TIMESTAMPTZ;

-- Everything already scheduled before reminders existed counts as reminded.
UPDATE "employee_shift_assignments" SET "reminder_sent_at" = CURRENT_TIMESTAMP;

-- CreateTable
CREATE TABLE "shift_rotations" (
    "id" UUID NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "description" TEXT,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_by" UUID,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "shift_rotations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "shift_rotation_weeks" (
    "id" UUID NOT NULL,
    "rotation_id" UUID NOT NULL,
    "week_index" INTEGER NOT NULL,
    "shift_id" UUID NOT NULL,

    CONSTRAINT "shift_rotation_weeks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "shift_change_requests" (
    "id" UUID NOT NULL,
    "type" "ShiftChangeType" NOT NULL,
    "status" "ShiftChangeStatus" NOT NULL,
    "requester_id" UUID NOT NULL,
    "partner_id" UUID,
    "shift_id" UUID,
    "effective_from" DATE NOT NULL,
    "effective_to" DATE,
    "reason" TEXT,
    "partner_responded_at" TIMESTAMPTZ,
    "decided_by" UUID,
    "decided_at" TIMESTAMPTZ,
    "decision_note" TEXT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "shift_change_requests_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "shift_rotations_name_key" ON "shift_rotations"("name");

-- CreateIndex
CREATE UNIQUE INDEX "shift_rotation_weeks_rotation_id_week_index_key" ON "shift_rotation_weeks"("rotation_id", "week_index");

-- CreateIndex
CREATE INDEX "shift_rotation_weeks_shift_id_idx" ON "shift_rotation_weeks"("shift_id");

-- CreateIndex
CREATE INDEX "shift_change_requests_requester_id_status_idx" ON "shift_change_requests"("requester_id", "status");

-- CreateIndex
CREATE INDEX "shift_change_requests_partner_id_status_idx" ON "shift_change_requests"("partner_id", "status");

-- CreateIndex
CREATE INDEX "shift_change_requests_status_created_at_idx" ON "shift_change_requests"("status", "created_at");

-- AddForeignKey
ALTER TABLE "shift_rotation_weeks" ADD CONSTRAINT "shift_rotation_weeks_rotation_id_fkey" FOREIGN KEY ("rotation_id") REFERENCES "shift_rotations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "shift_rotation_weeks" ADD CONSTRAINT "shift_rotation_weeks_shift_id_fkey" FOREIGN KEY ("shift_id") REFERENCES "shifts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "shift_change_requests" ADD CONSTRAINT "shift_change_requests_requester_id_fkey" FOREIGN KEY ("requester_id") REFERENCES "employees"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "shift_change_requests" ADD CONSTRAINT "shift_change_requests_partner_id_fkey" FOREIGN KEY ("partner_id") REFERENCES "employees"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "shift_change_requests" ADD CONSTRAINT "shift_change_requests_shift_id_fkey" FOREIGN KEY ("shift_id") REFERENCES "shifts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
