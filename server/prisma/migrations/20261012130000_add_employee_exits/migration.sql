-- CreateEnum
CREATE TYPE "ExitType" AS ENUM ('RESIGNATION', 'TERMINATION', 'RETIREMENT', 'END_OF_CONTRACT');

-- CreateEnum
CREATE TYPE "ExitStatus" AS ENUM ('SUBMITTED', 'MANAGER_APPROVED', 'REJECTED', 'WITHDRAWN', 'NOTICE_PERIOD', 'CLEARED', 'CLOSED');

-- CreateTable
CREATE TABLE "employee_exits" (
    "id" UUID NOT NULL,
    "employee_id" UUID NOT NULL,
    "type" "ExitType" NOT NULL DEFAULT 'RESIGNATION',
    "status" "ExitStatus" NOT NULL DEFAULT 'SUBMITTED',
    "reason" TEXT NOT NULL,
    "submitted_by" UUID NOT NULL,
    "submitted_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "notice_days" INTEGER NOT NULL,
    "requested_last_day" DATE NOT NULL,
    "approved_last_day" DATE,
    "manager_approved_by" UUID,
    "manager_approved_at" TIMESTAMPTZ,
    "approved_by" UUID,
    "approved_at" TIMESTAMPTZ,
    "rejected_by" UUID,
    "rejected_at" TIMESTAMPTZ,
    "decision_note" TEXT,
    "withdrawn_at" TIMESTAMPTZ,
    "access_revoked_by" UUID,
    "access_revoked_at" TIMESTAMPTZ,
    "closed_by" UUID,
    "closed_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "employee_exits_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "employee_exits_employee_id_status_idx" ON "employee_exits"("employee_id", "status");

-- CreateIndex
CREATE INDEX "employee_exits_status_idx" ON "employee_exits"("status");

-- AddForeignKey
ALTER TABLE "employee_exits" ADD CONSTRAINT "employee_exits_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

