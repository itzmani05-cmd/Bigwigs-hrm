-- Database-level guards for the payroll module: non-negative amounts/days
-- and sane date ranges, so a bug in the calculation service can't silently
-- write a negative net salary or an inverted date range.

-- payroll_runs: period end after start, month/year in range
ALTER TABLE "payroll_runs" ADD CONSTRAINT "payroll_runs_period_end_after_start_check"
  CHECK ("period_end" >= "period_start");
ALTER TABLE "payroll_runs" ADD CONSTRAINT "payroll_runs_month_range_check"
  CHECK ("payroll_month" BETWEEN 1 AND 12);

-- salary_structures / employee_salaries: effective_to after effective_from
ALTER TABLE "salary_structures" ADD CONSTRAINT "salary_structures_effective_to_after_from_check"
  CHECK ("effective_to" IS NULL OR "effective_to" >= "effective_from");
ALTER TABLE "employee_salaries" ADD CONSTRAINT "employee_salaries_effective_to_after_from_check"
  CHECK ("effective_to" IS NULL OR "effective_to" >= "effective_from");
ALTER TABLE "professional_tax_rules" ADD CONSTRAINT "professional_tax_rules_effective_to_after_from_check"
  CHECK ("effective_to" IS NULL OR "effective_to" >= "effective_from");
ALTER TABLE "payroll_statutory_rules" ADD CONSTRAINT "payroll_statutory_rules_effective_to_after_from_check"
  CHECK ("effective_to" IS NULL OR "effective_to" >= "effective_from");

-- employee_salaries / salary_structure_components: non-negative amounts
ALTER TABLE "employee_salaries" ADD CONSTRAINT "employee_salaries_monthly_gross_nonnegative_check"
  CHECK ("monthly_gross" IS NULL OR "monthly_gross" >= 0);
ALTER TABLE "employee_salaries" ADD CONSTRAINT "employee_salaries_annual_gross_nonnegative_check"
  CHECK ("annual_gross" IS NULL OR "annual_gross" >= 0);
ALTER TABLE "employee_salaries" ADD CONSTRAINT "employee_salaries_monthly_ctc_nonnegative_check"
  CHECK ("monthly_ctc" IS NULL OR "monthly_ctc" >= 0);
ALTER TABLE "employee_salaries" ADD CONSTRAINT "employee_salaries_annual_ctc_nonnegative_check"
  CHECK ("annual_ctc" IS NULL OR "annual_ctc" >= 0);
ALTER TABLE "salary_structure_components" ADD CONSTRAINT "salary_structure_components_fixed_amount_nonnegative_check"
  CHECK ("fixed_amount" IS NULL OR "fixed_amount" >= 0);
ALTER TABLE "salary_structure_components" ADD CONSTRAINT "salary_structure_components_percentage_range_check"
  CHECK ("percentage" IS NULL OR ("percentage" >= 0 AND "percentage" <= 100));

-- payroll_items: non-negative days/amounts (the exact set called out in review)
ALTER TABLE "payroll_items" ADD CONSTRAINT "payroll_items_working_days_nonnegative_check"
  CHECK ("working_days" >= 0);
ALTER TABLE "payroll_items" ADD CONSTRAINT "payroll_items_paid_days_nonnegative_check"
  CHECK ("paid_days" >= 0);
ALTER TABLE "payroll_items" ADD CONSTRAINT "payroll_items_present_days_nonnegative_check"
  CHECK ("present_days" >= 0);
ALTER TABLE "payroll_items" ADD CONSTRAINT "payroll_items_absent_days_nonnegative_check"
  CHECK ("absent_days" >= 0);
ALTER TABLE "payroll_items" ADD CONSTRAINT "payroll_items_paid_leave_days_nonnegative_check"
  CHECK ("paid_leave_days" >= 0);
ALTER TABLE "payroll_items" ADD CONSTRAINT "payroll_items_unpaid_leave_days_nonnegative_check"
  CHECK ("unpaid_leave_days" >= 0);
ALTER TABLE "payroll_items" ADD CONSTRAINT "payroll_items_half_days_nonnegative_check"
  CHECK ("half_days" >= 0);
ALTER TABLE "payroll_items" ADD CONSTRAINT "payroll_items_lop_days_nonnegative_check"
  CHECK ("lop_days" >= 0);
ALTER TABLE "payroll_items" ADD CONSTRAINT "payroll_items_lop_base_amount_nonnegative_check"
  CHECK ("lop_base_amount" >= 0);
ALTER TABLE "payroll_items" ADD CONSTRAINT "payroll_items_lop_daily_rate_nonnegative_check"
  CHECK ("lop_daily_rate" >= 0);
ALTER TABLE "payroll_items" ADD CONSTRAINT "payroll_items_lop_amount_nonnegative_check"
  CHECK ("lop_amount" >= 0);
ALTER TABLE "payroll_items" ADD CONSTRAINT "payroll_items_gross_earnings_nonnegative_check"
  CHECK ("gross_earnings" >= 0);
ALTER TABLE "payroll_items" ADD CONSTRAINT "payroll_items_total_earnings_nonnegative_check"
  CHECK ("total_earnings" >= 0);
ALTER TABLE "payroll_items" ADD CONSTRAINT "payroll_items_total_deductions_nonnegative_check"
  CHECK ("total_deductions" >= 0);
ALTER TABLE "payroll_items" ADD CONSTRAINT "payroll_items_total_employer_contributions_nonnegative_check"
  CHECK ("total_employer_contributions" >= 0);
ALTER TABLE "payroll_items" ADD CONSTRAINT "payroll_items_net_salary_nonnegative_check"
  CHECK ("net_salary" >= 0);
ALTER TABLE "payroll_items" ADD CONSTRAINT "payroll_items_employer_cost_nonnegative_check"
  CHECK ("employer_cost" >= 0);
ALTER TABLE "payroll_items" ADD CONSTRAINT "payroll_items_pf_wage_nonnegative_check"
  CHECK ("pf_wage" >= 0);
ALTER TABLE "payroll_items" ADD CONSTRAINT "payroll_items_esi_wage_nonnegative_check"
  CHECK ("esi_wage" >= 0);
ALTER TABLE "payroll_items" ADD CONSTRAINT "payroll_items_taxable_income_nonnegative_check"
  CHECK ("taxable_income" >= 0);

-- payroll_lop: non-negative days/amounts
ALTER TABLE "payroll_lop" ADD CONSTRAINT "payroll_lop_days_nonnegative_check"
  CHECK ("days" >= 0);
ALTER TABLE "payroll_lop" ADD CONSTRAINT "payroll_lop_base_amount_nonnegative_check"
  CHECK ("base_amount" >= 0);
ALTER TABLE "payroll_lop" ADD CONSTRAINT "payroll_lop_daily_rate_nonnegative_check"
  CHECK ("daily_rate" >= 0);
ALTER TABLE "payroll_lop" ADD CONSTRAINT "payroll_lop_amount_nonnegative_check"
  CHECK ("amount" >= 0);

-- statutory_contributions: non-negative wage base/amount
ALTER TABLE "statutory_contributions" ADD CONSTRAINT "statutory_contributions_wage_base_nonnegative_check"
  CHECK ("wage_base" >= 0);
ALTER TABLE "statutory_contributions" ADD CONSTRAINT "statutory_contributions_amount_nonnegative_check"
  CHECK ("amount" >= 0);

-- tax_computations: non-negative amounts
ALTER TABLE "tax_computations" ADD CONSTRAINT "tax_computations_annual_gross_nonnegative_check"
  CHECK ("annual_gross" >= 0);
ALTER TABLE "tax_computations" ADD CONSTRAINT "tax_computations_exemptions_nonnegative_check"
  CHECK ("exemptions" >= 0);
ALTER TABLE "tax_computations" ADD CONSTRAINT "tax_computations_deductions_nonnegative_check"
  CHECK ("deductions" >= 0);
ALTER TABLE "tax_computations" ADD CONSTRAINT "tax_computations_taxable_income_nonnegative_check"
  CHECK ("taxable_income" >= 0);
ALTER TABLE "tax_computations" ADD CONSTRAINT "tax_computations_total_tax_nonnegative_check"
  CHECK ("total_tax" >= 0);

-- professional_tax_rules / payroll_statutory_rules: sane slab/rate ranges
ALTER TABLE "professional_tax_rules" ADD CONSTRAINT "professional_tax_rules_salary_range_check"
  CHECK ("maximum_salary" IS NULL OR "maximum_salary" >= "minimum_salary");
ALTER TABLE "payroll_statutory_rules" ADD CONSTRAINT "payroll_statutory_rules_employee_rate_range_check"
  CHECK ("employee_rate" IS NULL OR ("employee_rate" >= 0 AND "employee_rate" <= 100));
ALTER TABLE "payroll_statutory_rules" ADD CONSTRAINT "payroll_statutory_rules_employer_rate_range_check"
  CHECK ("employer_rate" IS NULL OR ("employer_rate" >= 0 AND "employer_rate" <= 100));

-- payroll_overtime: non-negative hours/rate/amount
ALTER TABLE "payroll_overtime" ADD CONSTRAINT "payroll_overtime_hours_nonnegative_check"
  CHECK ("hours" >= 0);
ALTER TABLE "payroll_overtime" ADD CONSTRAINT "payroll_overtime_rate_nonnegative_check"
  CHECK ("rate_per_hour" >= 0);
ALTER TABLE "payroll_overtime" ADD CONSTRAINT "payroll_overtime_amount_nonnegative_check"
  CHECK ("amount" >= 0);
