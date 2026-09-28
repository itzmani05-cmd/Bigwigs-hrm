-- CreateEnum
CREATE TYPE "PayrollRunStatus" AS ENUM ('DRAFT', 'CALCULATED', 'APPROVED', 'FINALIZED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "PayrollItemStatus" AS ENUM ('DRAFT', 'CALCULATED', 'HOLD', 'PAID', 'CANCELLED');

-- CreateEnum
CREATE TYPE "SalaryComponentType" AS ENUM ('EARNING', 'DEDUCTION', 'EMPLOYER_CONTRIBUTION', 'REIMBURSEMENT');

-- CreateEnum
CREATE TYPE "SalaryCalculationType" AS ENUM ('FIXED', 'PERCENTAGE_OF_BASIC', 'PERCENTAGE_OF_GROSS', 'PERCENTAGE_OF_COMPONENT', 'BALANCE', 'MANUAL');

-- CreateEnum
CREATE TYPE "PayrollLineType" AS ENUM ('EARNING', 'DEDUCTION', 'EMPLOYER_CONTRIBUTION', 'REIMBURSEMENT', 'STATUTORY', 'ADJUSTMENT');

-- CreateEnum
CREATE TYPE "LOPCalculationMethod" AS ENUM ('CALENDAR_DAYS', 'WORKING_DAYS', 'FIXED_30_DAYS');

-- CreateEnum
CREATE TYPE "LOPSource" AS ENUM ('ABSENCE', 'UNPAID_LEAVE', 'HALF_DAY', 'ATTENDANCE', 'MANUAL');

-- CreateEnum
CREATE TYPE "StatutoryType" AS ENUM ('PF', 'ESI', 'PROFESSIONAL_TAX', 'TDS', 'OTHER');

-- CreateEnum
CREATE TYPE "ContributionSide" AS ENUM ('EMPLOYEE', 'EMPLOYER');

-- CreateEnum
CREATE TYPE "TaxRegime" AS ENUM ('OLD', 'NEW');

-- CreateEnum
CREATE TYPE "TaxDeclarationStatus" AS ENUM ('DRAFT', 'SUBMITTED', 'VERIFIED', 'REJECTED');

-- CreateEnum
CREATE TYPE "TaxComputationStatus" AS ENUM ('DRAFT', 'CALCULATED', 'FINALIZED');

-- CreateEnum
CREATE TYPE "PayrollAdjustmentType" AS ENUM ('ARREAR', 'RECOVERY', 'BONUS', 'INCENTIVE', 'OVERTIME', 'REIMBURSEMENT', 'ADVANCE', 'LOAN', 'OTHER');

-- CreateEnum
CREATE TYPE "PayrollAdjustmentStatus" AS ENUM ('DRAFT', 'APPROVED', 'APPLIED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "PayslipStatus" AS ENUM ('GENERATED', 'PUBLISHED', 'REGENERATED', 'CANCELLED');

-- CreateTable
CREATE TABLE "salary_components" (
    "id" UUID NOT NULL,
    "code" VARCHAR(50) NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "type" "SalaryComponentType" NOT NULL,
    "calculation" "SalaryCalculationType" NOT NULL,
    "base_component_id" UUID,
    "taxable" BOOLEAN NOT NULL DEFAULT false,
    "pf_applicable" BOOLEAN NOT NULL DEFAULT false,
    "esi_applicable" BOOLEAN NOT NULL DEFAULT false,
    "professional_taxable" BOOLEAN NOT NULL DEFAULT false,
    "tds_applicable" BOOLEAN NOT NULL DEFAULT false,
    "lop_applicable" BOOLEAN NOT NULL DEFAULT true,
    "is_recurring" BOOLEAN NOT NULL DEFAULT true,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "description" TEXT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "salary_components_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "salary_structures" (
    "id" UUID NOT NULL,
    "name" VARCHAR(150) NOT NULL,
    "code" VARCHAR(50) NOT NULL,
    "description" TEXT,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "effective_from" DATE NOT NULL,
    "effective_to" DATE,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "salary_structures_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "salary_structure_components" (
    "id" UUID NOT NULL,
    "salary_structure_id" UUID NOT NULL,
    "component_id" UUID NOT NULL,
    "fixed_amount" DECIMAL(14,2),
    "percentage" DECIMAL(7,4),
    "display_order" INTEGER NOT NULL DEFAULT 0,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "salary_structure_components_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "employee_salaries" (
    "id" UUID NOT NULL,
    "employee_id" UUID NOT NULL,
    "salary_structure_id" UUID NOT NULL,
    "monthly_gross" DECIMAL(14,2),
    "annual_gross" DECIMAL(14,2),
    "monthly_ctc" DECIMAL(14,2),
    "annual_ctc" DECIMAL(14,2),
    "effective_from" DATE NOT NULL,
    "effective_to" DATE,
    "reason" TEXT,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "employee_salaries_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payroll_runs" (
    "id" UUID NOT NULL,
    "payroll_month" INTEGER NOT NULL,
    "payroll_year" INTEGER NOT NULL,
    "period_start" DATE NOT NULL,
    "period_end" DATE NOT NULL,
    "pay_date" DATE,
    "status" "PayrollRunStatus" NOT NULL DEFAULT 'DRAFT',
    "lop_calculation_method" "LOPCalculationMethod" NOT NULL,
    "statutory_rule_version" VARCHAR(50),
    "calculated_at" TIMESTAMPTZ,
    "approved_at" TIMESTAMPTZ,
    "finalized_at" TIMESTAMPTZ,
    "notes" TEXT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "payroll_runs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payroll_items" (
    "id" UUID NOT NULL,
    "payroll_run_id" UUID NOT NULL,
    "employee_id" UUID NOT NULL,
    "status" "PayrollItemStatus" NOT NULL DEFAULT 'DRAFT',
    "monthly_gross" DECIMAL(14,2) NOT NULL,
    "monthly_ctc" DECIMAL(14,2),
    "calendar_days" INTEGER NOT NULL,
    "working_days" DECIMAL(6,2) NOT NULL,
    "paid_days" DECIMAL(6,2) NOT NULL,
    "present_days" DECIMAL(6,2) NOT NULL DEFAULT 0,
    "absent_days" DECIMAL(6,2) NOT NULL DEFAULT 0,
    "paid_leave_days" DECIMAL(6,2) NOT NULL DEFAULT 0,
    "unpaid_leave_days" DECIMAL(6,2) NOT NULL DEFAULT 0,
    "half_days" DECIMAL(6,2) NOT NULL DEFAULT 0,
    "lop_days" DECIMAL(6,2) NOT NULL DEFAULT 0,
    "lop_base_amount" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "lop_daily_rate" DECIMAL(14,4) NOT NULL DEFAULT 0,
    "lop_amount" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "gross_earnings" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "total_earnings" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "total_deductions" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "total_employer_contributions" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "net_salary" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "employer_cost" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "pf_wage" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "esi_wage" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "taxable_income" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "payroll_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payroll_lines" (
    "id" UUID NOT NULL,
    "payroll_item_id" UUID NOT NULL,
    "component_id" UUID NOT NULL,
    "type" "PayrollLineType" NOT NULL,
    "quantity" DECIMAL(10,4),
    "rate" DECIMAL(10,4),
    "base_amount" DECIMAL(14,2),
    "amount" DECIMAL(14,2) NOT NULL,
    "calculation_description" TEXT,
    "display_order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "payroll_lines_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payroll_lop" (
    "id" UUID NOT NULL,
    "payroll_item_id" UUID NOT NULL,
    "date" DATE NOT NULL,
    "days" DECIMAL(5,2) NOT NULL,
    "source" "LOPSource" NOT NULL,
    "attendance_id" UUID,
    "leave_request_id" UUID,
    "reason" TEXT,
    "base_amount" DECIMAL(14,2) NOT NULL,
    "daily_rate" DECIMAL(14,4) NOT NULL,
    "amount" DECIMAL(14,2) NOT NULL,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "payroll_lop_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payroll_adjustments" (
    "id" UUID NOT NULL,
    "payroll_item_id" UUID NOT NULL,
    "type" "PayrollAdjustmentType" NOT NULL,
    "name" VARCHAR(150) NOT NULL,
    "amount" DECIMAL(14,2) NOT NULL,
    "is_earning" BOOLEAN NOT NULL,
    "taxable" BOOLEAN NOT NULL DEFAULT false,
    "status" "PayrollAdjustmentStatus" NOT NULL DEFAULT 'DRAFT',
    "reason" TEXT,
    "approved_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "payroll_adjustments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "statutory_contributions" (
    "id" UUID NOT NULL,
    "payroll_item_id" UUID NOT NULL,
    "type" "StatutoryType" NOT NULL,
    "side" "ContributionSide" NOT NULL,
    "wage_base" DECIMAL(14,2) NOT NULL,
    "rate" DECIMAL(8,4) NOT NULL,
    "amount" DECIMAL(14,2) NOT NULL,
    "sub_type" VARCHAR(50),
    "rule_version" VARCHAR(50),
    "calculation_description" TEXT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "statutory_contributions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tax_declarations" (
    "id" UUID NOT NULL,
    "employee_id" UUID NOT NULL,
    "financial_year" VARCHAR(9) NOT NULL,
    "tax_regime" "TaxRegime" NOT NULL,
    "status" "TaxDeclarationStatus" NOT NULL DEFAULT 'DRAFT',
    "rent_paid" DECIMAL(14,2),
    "home_loan_interest" DECIMAL(14,2),
    "investments" DECIMAL(14,2),
    "insurance_premium" DECIMAL(14,2),
    "medical_insurance" DECIMAL(14,2),
    "other_deductions" DECIMAL(14,2),
    "other_exemptions" DECIMAL(14,2),
    "notes" TEXT,
    "submitted_at" TIMESTAMPTZ,
    "verified_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "tax_declarations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tax_computations" (
    "id" UUID NOT NULL,
    "payroll_item_id" UUID NOT NULL,
    "tax_declaration_id" UUID,
    "financial_year" VARCHAR(9) NOT NULL,
    "regime" "TaxRegime" NOT NULL,
    "annual_gross" DECIMAL(14,2) NOT NULL,
    "exemptions" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "deductions" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "taxable_income" DECIMAL(14,2) NOT NULL,
    "tax_before_rebate" DECIMAL(14,2) NOT NULL,
    "rebate" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "surcharge" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "cess" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "total_tax" DECIMAL(14,2) NOT NULL,
    "tax_already_deducted" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "remaining_tax" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "monthly_tds" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "status" "TaxComputationStatus" NOT NULL DEFAULT 'DRAFT',
    "rule_version" VARCHAR(50),
    "calculated_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "tax_computations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "professional_tax_rules" (
    "id" UUID NOT NULL,
    "state_code" VARCHAR(10) NOT NULL,
    "authority_name" VARCHAR(200),
    "effective_from" DATE NOT NULL,
    "effective_to" DATE,
    "minimum_salary" DECIMAL(14,2) NOT NULL,
    "maximum_salary" DECIMAL(14,2),
    "tax_amount" DECIMAL(14,2) NOT NULL,
    "frequency" VARCHAR(30) NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "professional_tax_rules_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payroll_statutory_rules" (
    "id" UUID NOT NULL,
    "type" "StatutoryType" NOT NULL,
    "name" VARCHAR(150) NOT NULL,
    "rule_version" VARCHAR(50) NOT NULL,
    "effective_from" DATE NOT NULL,
    "effective_to" DATE,
    "employee_rate" DECIMAL(8,4),
    "employer_rate" DECIMAL(8,4),
    "wage_ceiling" DECIMAL(14,2),
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "notes" TEXT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "payroll_statutory_rules_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payslips" (
    "id" UUID NOT NULL,
    "payroll_item_id" UUID NOT NULL,
    "payslip_number" VARCHAR(100) NOT NULL,
    "status" "PayslipStatus" NOT NULL DEFAULT 'GENERATED',
    "generated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "published_at" TIMESTAMPTZ,
    "file_path" TEXT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "payslips_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payroll_overtime" (
    "id" UUID NOT NULL,
    "employee_id" UUID NOT NULL,
    "payroll_item_id" UUID,
    "overtime_date" DATE NOT NULL,
    "hours" DECIMAL(8,2) NOT NULL,
    "rate_per_hour" DECIMAL(14,2) NOT NULL,
    "amount" DECIMAL(14,2) NOT NULL,
    "is_approved" BOOLEAN NOT NULL DEFAULT false,
    "reason" TEXT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "payroll_overtime_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "salary_components_code_key" ON "salary_components"("code");

-- CreateIndex
CREATE INDEX "salary_components_type_idx" ON "salary_components"("type");

-- CreateIndex
CREATE INDEX "salary_components_is_active_idx" ON "salary_components"("is_active");

-- CreateIndex
CREATE UNIQUE INDEX "salary_structures_code_key" ON "salary_structures"("code");

-- CreateIndex
CREATE INDEX "salary_structures_effective_from_idx" ON "salary_structures"("effective_from");

-- CreateIndex
CREATE INDEX "salary_structures_effective_to_idx" ON "salary_structures"("effective_to");

-- CreateIndex
CREATE INDEX "salary_structures_is_active_idx" ON "salary_structures"("is_active");

-- CreateIndex
CREATE INDEX "salary_structure_components_salary_structure_id_idx" ON "salary_structure_components"("salary_structure_id");

-- CreateIndex
CREATE INDEX "salary_structure_components_component_id_idx" ON "salary_structure_components"("component_id");

-- CreateIndex
CREATE UNIQUE INDEX "salary_structure_components_salary_structure_id_component_i_key" ON "salary_structure_components"("salary_structure_id", "component_id");

-- CreateIndex
CREATE INDEX "employee_salaries_employee_id_idx" ON "employee_salaries"("employee_id");

-- CreateIndex
CREATE INDEX "employee_salaries_salary_structure_id_idx" ON "employee_salaries"("salary_structure_id");

-- CreateIndex
CREATE INDEX "employee_salaries_effective_from_idx" ON "employee_salaries"("effective_from");

-- CreateIndex
CREATE INDEX "employee_salaries_effective_to_idx" ON "employee_salaries"("effective_to");

-- CreateIndex
CREATE INDEX "payroll_runs_status_idx" ON "payroll_runs"("status");

-- CreateIndex
CREATE INDEX "payroll_runs_period_start_period_end_idx" ON "payroll_runs"("period_start", "period_end");

-- CreateIndex
CREATE UNIQUE INDEX "payroll_runs_payroll_month_payroll_year_key" ON "payroll_runs"("payroll_month", "payroll_year");

-- CreateIndex
CREATE INDEX "payroll_items_employee_id_idx" ON "payroll_items"("employee_id");

-- CreateIndex
CREATE INDEX "payroll_items_payroll_run_id_idx" ON "payroll_items"("payroll_run_id");

-- CreateIndex
CREATE INDEX "payroll_items_status_idx" ON "payroll_items"("status");

-- CreateIndex
CREATE UNIQUE INDEX "payroll_items_payroll_run_id_employee_id_key" ON "payroll_items"("payroll_run_id", "employee_id");

-- CreateIndex
CREATE INDEX "payroll_lines_payroll_item_id_idx" ON "payroll_lines"("payroll_item_id");

-- CreateIndex
CREATE INDEX "payroll_lines_component_id_idx" ON "payroll_lines"("component_id");

-- CreateIndex
CREATE INDEX "payroll_lines_type_idx" ON "payroll_lines"("type");

-- CreateIndex
CREATE INDEX "payroll_lop_payroll_item_id_idx" ON "payroll_lop"("payroll_item_id");

-- CreateIndex
CREATE INDEX "payroll_lop_date_idx" ON "payroll_lop"("date");

-- CreateIndex
CREATE INDEX "payroll_lop_attendance_id_idx" ON "payroll_lop"("attendance_id");

-- CreateIndex
CREATE INDEX "payroll_lop_leave_request_id_idx" ON "payroll_lop"("leave_request_id");

-- CreateIndex
CREATE INDEX "payroll_adjustments_payroll_item_id_idx" ON "payroll_adjustments"("payroll_item_id");

-- CreateIndex
CREATE INDEX "payroll_adjustments_type_idx" ON "payroll_adjustments"("type");

-- CreateIndex
CREATE INDEX "payroll_adjustments_status_idx" ON "payroll_adjustments"("status");

-- CreateIndex
CREATE INDEX "statutory_contributions_payroll_item_id_idx" ON "statutory_contributions"("payroll_item_id");

-- CreateIndex
CREATE INDEX "statutory_contributions_type_idx" ON "statutory_contributions"("type");

-- CreateIndex
CREATE INDEX "statutory_contributions_side_idx" ON "statutory_contributions"("side");

-- CreateIndex
CREATE INDEX "tax_declarations_employee_id_idx" ON "tax_declarations"("employee_id");

-- CreateIndex
CREATE INDEX "tax_declarations_financial_year_idx" ON "tax_declarations"("financial_year");

-- CreateIndex
CREATE UNIQUE INDEX "tax_declarations_employee_id_financial_year_key" ON "tax_declarations"("employee_id", "financial_year");

-- CreateIndex
CREATE UNIQUE INDEX "tax_computations_payroll_item_id_key" ON "tax_computations"("payroll_item_id");

-- CreateIndex
CREATE UNIQUE INDEX "tax_computations_tax_declaration_id_key" ON "tax_computations"("tax_declaration_id");

-- CreateIndex
CREATE INDEX "tax_computations_financial_year_idx" ON "tax_computations"("financial_year");

-- CreateIndex
CREATE INDEX "tax_computations_regime_idx" ON "tax_computations"("regime");

-- CreateIndex
CREATE INDEX "professional_tax_rules_state_code_idx" ON "professional_tax_rules"("state_code");

-- CreateIndex
CREATE INDEX "professional_tax_rules_effective_from_idx" ON "professional_tax_rules"("effective_from");

-- CreateIndex
CREATE INDEX "payroll_statutory_rules_type_idx" ON "payroll_statutory_rules"("type");

-- CreateIndex
CREATE INDEX "payroll_statutory_rules_effective_from_idx" ON "payroll_statutory_rules"("effective_from");

-- CreateIndex
CREATE UNIQUE INDEX "payslips_payroll_item_id_key" ON "payslips"("payroll_item_id");

-- CreateIndex
CREATE UNIQUE INDEX "payslips_payslip_number_key" ON "payslips"("payslip_number");

-- CreateIndex
CREATE INDEX "payslips_status_idx" ON "payslips"("status");

-- CreateIndex
CREATE INDEX "payroll_overtime_employee_id_idx" ON "payroll_overtime"("employee_id");

-- CreateIndex
CREATE INDEX "payroll_overtime_payroll_item_id_idx" ON "payroll_overtime"("payroll_item_id");

-- CreateIndex
CREATE INDEX "payroll_overtime_overtime_date_idx" ON "payroll_overtime"("overtime_date");

-- AddForeignKey
ALTER TABLE "salary_components" ADD CONSTRAINT "salary_components_base_component_id_fkey" FOREIGN KEY ("base_component_id") REFERENCES "salary_components"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "salary_structure_components" ADD CONSTRAINT "salary_structure_components_salary_structure_id_fkey" FOREIGN KEY ("salary_structure_id") REFERENCES "salary_structures"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "salary_structure_components" ADD CONSTRAINT "salary_structure_components_component_id_fkey" FOREIGN KEY ("component_id") REFERENCES "salary_components"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "employee_salaries" ADD CONSTRAINT "employee_salaries_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "employee_salaries" ADD CONSTRAINT "employee_salaries_salary_structure_id_fkey" FOREIGN KEY ("salary_structure_id") REFERENCES "salary_structures"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payroll_items" ADD CONSTRAINT "payroll_items_payroll_run_id_fkey" FOREIGN KEY ("payroll_run_id") REFERENCES "payroll_runs"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payroll_items" ADD CONSTRAINT "payroll_items_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payroll_lines" ADD CONSTRAINT "payroll_lines_payroll_item_id_fkey" FOREIGN KEY ("payroll_item_id") REFERENCES "payroll_items"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payroll_lines" ADD CONSTRAINT "payroll_lines_component_id_fkey" FOREIGN KEY ("component_id") REFERENCES "salary_components"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payroll_lop" ADD CONSTRAINT "payroll_lop_payroll_item_id_fkey" FOREIGN KEY ("payroll_item_id") REFERENCES "payroll_items"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payroll_adjustments" ADD CONSTRAINT "payroll_adjustments_payroll_item_id_fkey" FOREIGN KEY ("payroll_item_id") REFERENCES "payroll_items"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "statutory_contributions" ADD CONSTRAINT "statutory_contributions_payroll_item_id_fkey" FOREIGN KEY ("payroll_item_id") REFERENCES "payroll_items"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tax_declarations" ADD CONSTRAINT "tax_declarations_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tax_computations" ADD CONSTRAINT "tax_computations_payroll_item_id_fkey" FOREIGN KEY ("payroll_item_id") REFERENCES "payroll_items"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tax_computations" ADD CONSTRAINT "tax_computations_tax_declaration_id_fkey" FOREIGN KEY ("tax_declaration_id") REFERENCES "tax_declarations"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payslips" ADD CONSTRAINT "payslips_payroll_item_id_fkey" FOREIGN KEY ("payroll_item_id") REFERENCES "payroll_items"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payroll_overtime" ADD CONSTRAINT "payroll_overtime_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payroll_overtime" ADD CONSTRAINT "payroll_overtime_payroll_item_id_fkey" FOREIGN KEY ("payroll_item_id") REFERENCES "payroll_items"("id") ON DELETE SET NULL ON UPDATE CASCADE;

