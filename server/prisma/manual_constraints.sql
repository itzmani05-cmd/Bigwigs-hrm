-- =============================================================================
-- Manual constraints companion to schema.prisma — Asset Management only
-- =============================================================================
--
-- STATUS: NOT APPLIED. Not wired into any migration, not run against any
-- database.
--
-- Everything else this file originally drafted (Employee manager CHECK,
-- team/project member partial-unique indexes, EmployeeDocument/Attendance
-- correction CHECKs, Event date CHECK, salary component CHECKs, the
-- EmployeeSalary/ProfessionalTaxRule/PayrollStatutoryRule EXCLUDE
-- constraints, PayrollRun/PayrollLOP/StatutoryContribution/TaxComputation/
-- PayrollOvertime constraints and triggers, and the finalized-run
-- immutability triggers) turned out to already exist as real, applied
-- migrations in prisma/migrations/ (confirmed via `prisma migrate status`
-- against the live database — "Database schema is up to date!"). That
-- duplicate content has been removed from this file; only the genuinely new
-- Asset Management constraints remain below.

-- -----------------------------------------------------------------------------
-- AssetAssignment — "Asset assignment integrity"
-- -----------------------------------------------------------------------------
-- Exactly one active assignment per asset at a time, using the same
-- rejoin-friendly pattern already applied to team_members/project_members
-- (see 20260913090300_membership_partial_unique_indexes): an employee can
-- return an asset and a different (or the same) employee can be assigned it
-- again later without the old inactive row blocking it.
CREATE UNIQUE INDEX asset_assignments_one_active_per_asset
  ON asset_assignments (asset_id)
  WHERE is_active;

-- -----------------------------------------------------------------------------
-- AssetRequest
-- -----------------------------------------------------------------------------
-- asset_id is required for every request type except NEW_ASSET (no asset
-- exists yet); category_id is only meaningful for NEW_ASSET.
ALTER TABLE asset_requests
  ADD CONSTRAINT asset_requests_asset_or_category_by_type
  CHECK (
    (request_type = 'NEW_ASSET' AND asset_id IS NULL)
    OR (request_type <> 'NEW_ASSET' AND asset_id IS NOT NULL AND category_id IS NULL)
  );
