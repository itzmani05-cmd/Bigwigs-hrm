-- CreateEnum
CREATE TYPE "BankAccountType" AS ENUM ('SAVINGS', 'CURRENT');

-- CreateEnum
CREATE TYPE "BankChangeStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED', 'CANCELLED');

-- CreateTable
CREATE TABLE "employee_bank_details" (
    "id" UUID NOT NULL,
    "employee_id" UUID NOT NULL,
    "account_holder_name" VARCHAR(150) NOT NULL,
    "bank_name" VARCHAR(150) NOT NULL,
    "branch_name" VARCHAR(150),
    "account_number_enc" TEXT NOT NULL,
    "account_last4" VARCHAR(4) NOT NULL,
    "ifsc" VARCHAR(11) NOT NULL,
    "account_type" "BankAccountType" NOT NULL DEFAULT 'SAVINGS',
    "approved_by" UUID,
    "approved_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "employee_bank_details_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "bank_detail_change_requests" (
    "id" UUID NOT NULL,
    "employee_id" UUID NOT NULL,
    "account_holder_name" VARCHAR(150) NOT NULL,
    "bank_name" VARCHAR(150) NOT NULL,
    "branch_name" VARCHAR(150),
    "account_number_enc" TEXT NOT NULL,
    "account_last4" VARCHAR(4) NOT NULL,
    "ifsc" VARCHAR(11) NOT NULL,
    "account_type" "BankAccountType" NOT NULL DEFAULT 'SAVINGS',
    "status" "BankChangeStatus" NOT NULL DEFAULT 'PENDING',
    "requested_by" UUID NOT NULL,
    "requested_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "decided_by" UUID,
    "decided_at" TIMESTAMPTZ,
    "decision_note" TEXT,

    CONSTRAINT "bank_detail_change_requests_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "employee_bank_details_employee_id_key" ON "employee_bank_details"("employee_id");

-- CreateIndex
CREATE INDEX "bank_detail_change_requests_employee_id_status_idx" ON "bank_detail_change_requests"("employee_id", "status");

-- CreateIndex
CREATE INDEX "bank_detail_change_requests_status_requested_at_idx" ON "bank_detail_change_requests"("status", "requested_at");

-- AddForeignKey
ALTER TABLE "employee_bank_details" ADD CONSTRAINT "employee_bank_details_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "employee_bank_details" ADD CONSTRAINT "employee_bank_details_approved_by_fkey" FOREIGN KEY ("approved_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bank_detail_change_requests" ADD CONSTRAINT "bank_detail_change_requests_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bank_detail_change_requests" ADD CONSTRAINT "bank_detail_change_requests_requested_by_fkey" FOREIGN KEY ("requested_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bank_detail_change_requests" ADD CONSTRAINT "bank_detail_change_requests_decided_by_fkey" FOREIGN KEY ("decided_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- Permissions for the new feature, granted to the built-in roles. Employees can
-- see their own details and ask for a change; HR and Admin can also approve.
-- Super Admin gets everything from the seed. Safe to run repeatedly.
INSERT INTO "permissions" ("id", "name", "module", "action", "description", "updated_at")
VALUES
  (gen_random_uuid(), 'employee-bank-details:read', 'employee-bank-details', 'read', 'View employee bank details (account number masked)', CURRENT_TIMESTAMP),
  (gen_random_uuid(), 'employee-bank-details:update', 'employee-bank-details', 'update', 'Request a change to bank details', CURRENT_TIMESTAMP),
  (gen_random_uuid(), 'employee-bank-details:approve', 'employee-bank-details', 'approve', 'Approve or reject bank detail changes', CURRENT_TIMESTAMP)
ON CONFLICT ("name") DO NOTHING;

INSERT INTO "role_permissions" ("id", "role_id", "permission_id")
SELECT gen_random_uuid(), r."id", p."id"
FROM "roles" r
JOIN "permissions" p ON p."name" IN (
  SELECT unnest(CASE r."name"
    WHEN 'Employee' THEN ARRAY['employee-bank-details:read', 'employee-bank-details:update']
    WHEN 'HR' THEN ARRAY['employee-bank-details:read', 'employee-bank-details:update', 'employee-bank-details:approve']
    WHEN 'Admin' THEN ARRAY['employee-bank-details:read', 'employee-bank-details:update', 'employee-bank-details:approve']
    WHEN 'Super Admin' THEN ARRAY['employee-bank-details:read', 'employee-bank-details:update', 'employee-bank-details:approve']
    ELSE ARRAY[]::text[]
  END)
)
ON CONFLICT ("role_id", "permission_id") DO NOTHING;
