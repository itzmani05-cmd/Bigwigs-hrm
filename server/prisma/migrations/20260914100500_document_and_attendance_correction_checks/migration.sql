-- employee_documents: verified_by/verified_at must be both null or both
-- set, and both must be set once is_verified is true.
ALTER TABLE "employee_documents" ADD CONSTRAINT "employee_documents_verified_fields_consistency_check"
  CHECK (
    ("verified_by" IS NULL) = ("verified_at" IS NULL)
    AND (NOT "is_verified" OR ("verified_by" IS NOT NULL AND "verified_at" IS NOT NULL))
  );

-- attendance: corrected_by/corrected_at must be both null or both set, and
-- correction_reason can't be set without someone recorded as having made
-- the correction.
ALTER TABLE "attendance" ADD CONSTRAINT "attendance_correction_fields_consistency_check"
  CHECK (
    ("corrected_by" IS NULL) = ("corrected_at" IS NULL)
    AND ("correction_reason" IS NULL OR "corrected_by" IS NOT NULL)
  );
