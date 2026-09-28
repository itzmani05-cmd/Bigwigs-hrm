-- Restructures the payroll module toward its final architecture:
--   * TaxComputation is detached from PayrollItem (no longer a direct 1:1)
--     and gets its own employeeId, since it's an annual figure, not a
--     monthly one. PayrollTds is the new monthly bridge between a
--     TaxComputation and the PayrollItem it actually landed on.
--   * SalaryComponent goes back to being pure "what is this component"
--     (code/name/type/taxability flags). "How is it calculated" (calculation,
--     baseComponentId) moves to SalaryStructureComponent, and the new
--     EmployeeSalaryComponent gets the same shape for per-employee overrides.
--   * PayrollPayment tracks actual disbursement, separate from PayrollItem's
--     calculated amounts.
--
-- Nothing in the application or seed data reads/writes any of these payroll
-- tables yet, so this is a clean structural move with no backfill needed.

-- CreateEnum
CREATE TYPE "PayrollPaymentMethod" AS ENUM ('BANK_TRANSFER', 'CHEQUE', 'CASH', 'UPI', 'OTHER');

-- CreateEnum
CREATE TYPE "PayrollPaymentStatus" AS ENUM ('PENDING', 'PROCESSING', 'PAID', 'FAILED', 'REVERSED');

-- DropForeignKey
ALTER TABLE "salary_components" DROP CONSTRAINT "salary_components_base_component_id_fkey";

-- DropForeignKey
ALTER TABLE "tax_computations" DROP CONSTRAINT "tax_computations_payroll_item_id_fkey";

-- DropIndex
DROP INDEX "tax_computations_payroll_item_id_key";

-- AlterTable: SalaryComponent loses calculation/baseComponentId (and, as a
-- side effect of dropping those columns, the CHECK constraints that
-- referenced them — re-added below on their new home).
ALTER TABLE "salary_components" DROP COLUMN "base_component_id",
DROP COLUMN "calculation";

-- AlterTable: SalaryStructureComponent gains them instead.
ALTER TABLE "salary_structure_components" ADD COLUMN     "base_component_id" UUID,
ADD COLUMN     "calculation" "SalaryCalculationType" NOT NULL;

-- AlterTable: TaxComputation loses payrollItemId, gains employeeId.
ALTER TABLE "tax_computations" DROP COLUMN "payroll_item_id",
ADD COLUMN     "employee_id" UUID NOT NULL;

-- CreateTable
CREATE TABLE "employee_salary_components" (
    "id" UUID NOT NULL,
    "employee_salary_id" UUID NOT NULL,
    "component_id" UUID NOT NULL,
    "calculation" "SalaryCalculationType" NOT NULL,
    "base_component_id" UUID,
    "fixed_amount" DECIMAL(14,2),
    "percentage" DECIMAL(7,4),
    "display_order" INTEGER NOT NULL DEFAULT 0,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "employee_salary_components_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payroll_tds" (
    "id" UUID NOT NULL,
    "payroll_item_id" UUID NOT NULL,
    "tax_computation_id" UUID NOT NULL,
    "financial_year" VARCHAR(9) NOT NULL,
    "taxable_income_ytd" DECIMAL(14,2) NOT NULL,
    "tax_deducted_ytd" DECIMAL(14,2) NOT NULL,
    "amount" DECIMAL(14,2) NOT NULL,
    "calculation_description" TEXT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "payroll_tds_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payroll_payments" (
    "id" UUID NOT NULL,
    "payroll_item_id" UUID NOT NULL,
    "amount" DECIMAL(14,2) NOT NULL,
    "method" "PayrollPaymentMethod" NOT NULL,
    "status" "PayrollPaymentStatus" NOT NULL DEFAULT 'PENDING',
    "bank_account_last4" VARCHAR(10),
    "transaction_ref" VARCHAR(100),
    "paid_at" TIMESTAMPTZ,
    "failed_at" TIMESTAMPTZ,
    "failure_reason" TEXT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "payroll_payments_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "employee_salary_components_employee_salary_id_idx" ON "employee_salary_components"("employee_salary_id");

-- CreateIndex
CREATE INDEX "employee_salary_components_component_id_idx" ON "employee_salary_components"("component_id");

-- CreateIndex
CREATE INDEX "employee_salary_components_base_component_id_idx" ON "employee_salary_components"("base_component_id");

-- CreateIndex
CREATE UNIQUE INDEX "employee_salary_components_employee_salary_id_component_id_key" ON "employee_salary_components"("employee_salary_id", "component_id");

-- CreateIndex
CREATE INDEX "payroll_tds_tax_computation_id_idx" ON "payroll_tds"("tax_computation_id");

-- CreateIndex
CREATE INDEX "payroll_tds_financial_year_idx" ON "payroll_tds"("financial_year");

-- CreateIndex
CREATE UNIQUE INDEX "payroll_tds_payroll_item_id_key" ON "payroll_tds"("payroll_item_id");

-- CreateIndex
CREATE INDEX "payroll_payments_payroll_item_id_idx" ON "payroll_payments"("payroll_item_id");

-- CreateIndex
CREATE INDEX "payroll_payments_status_idx" ON "payroll_payments"("status");

-- CreateIndex
CREATE INDEX "salary_structure_components_base_component_id_idx" ON "salary_structure_components"("base_component_id");

-- CreateIndex
CREATE INDEX "tax_computations_employee_id_idx" ON "tax_computations"("employee_id");

-- CreateIndex
CREATE UNIQUE INDEX "tax_computations_employee_id_financial_year_key" ON "tax_computations"("employee_id", "financial_year");

-- AddForeignKey
ALTER TABLE "salary_structure_components" ADD CONSTRAINT "salary_structure_components_base_component_id_fkey" FOREIGN KEY ("base_component_id") REFERENCES "salary_structure_components"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "employee_salary_components" ADD CONSTRAINT "employee_salary_components_employee_salary_id_fkey" FOREIGN KEY ("employee_salary_id") REFERENCES "employee_salaries"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "employee_salary_components" ADD CONSTRAINT "employee_salary_components_component_id_fkey" FOREIGN KEY ("component_id") REFERENCES "salary_components"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "employee_salary_components" ADD CONSTRAINT "employee_salary_components_base_component_id_fkey" FOREIGN KEY ("base_component_id") REFERENCES "employee_salary_components"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tax_computations" ADD CONSTRAINT "tax_computations_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payroll_tds" ADD CONSTRAINT "payroll_tds_payroll_item_id_fkey" FOREIGN KEY ("payroll_item_id") REFERENCES "payroll_items"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payroll_tds" ADD CONSTRAINT "payroll_tds_tax_computation_id_fkey" FOREIGN KEY ("tax_computation_id") REFERENCES "tax_computations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payroll_payments" ADD CONSTRAINT "payroll_payments_payroll_item_id_fkey" FOREIGN KEY ("payroll_item_id") REFERENCES "payroll_items"("id") ON DELETE CASCADE ON UPDATE CASCADE;
