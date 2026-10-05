-- CreateEnum
CREATE TYPE "AuditFlagType" AS ENUM ('MISSING_CHECK_OUT', 'DUPLICATE_CHECK_IN', 'SHORT_WORK_SESSION', 'OVERLAPPING_SESSIONS', 'SESSION_WITHOUT_ATTENDANCE', 'ATTENDANCE_WITHOUT_SESSION', 'ATTENDANCE_CORRECTION', 'MANUAL_ATTENDANCE_CHANGE', 'INVALID_SESSION_DURATION', 'ACTIVITY_INCONSISTENCY');

-- CreateEnum
CREATE TYPE "AuditFlagPriority" AS ENUM ('HIGH', 'MEDIUM', 'LOW');

-- CreateEnum
CREATE TYPE "AuditFlagStatus" AS ENUM ('OPEN', 'UNDER_REVIEW', 'RESOLVED', 'DISMISSED');

-- CreateTable
CREATE TABLE "audit_flags" (
    "id" UUID NOT NULL,
    "reference" SERIAL NOT NULL,
    "type" "AuditFlagType" NOT NULL,
    "priority" "AuditFlagPriority" NOT NULL,
    "status" "AuditFlagStatus" NOT NULL DEFAULT 'OPEN',
    "fingerprint" VARCHAR(200) NOT NULL,
    "employee_id" UUID NOT NULL,
    "attendance_id" UUID,
    "attendance_date" DATE NOT NULL,
    "reason" TEXT NOT NULL,
    "details" JSONB,
    "assigned_to" UUID,
    "detected_at" TIMESTAMPTZ NOT NULL,
    "resolution_type" VARCHAR(100),
    "resolution_note" TEXT,
    "resolved_by" UUID,
    "resolved_at" TIMESTAMPTZ,
    "dismissal_reason" VARCHAR(100),
    "dismissal_note" TEXT,
    "dismissed_by" UUID,
    "dismissed_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "audit_flags_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "audit_flag_events" (
    "id" UUID NOT NULL,
    "flag_id" UUID NOT NULL,
    "actor_id" UUID,
    "action" VARCHAR(50) NOT NULL,
    "label" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "audit_flag_events_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "audit_flags_reference_key" ON "audit_flags"("reference");

-- CreateIndex
CREATE INDEX "audit_flags_status_idx" ON "audit_flags"("status");

-- CreateIndex
CREATE INDEX "audit_flags_priority_idx" ON "audit_flags"("priority");

-- CreateIndex
CREATE INDEX "audit_flags_employee_id_idx" ON "audit_flags"("employee_id");

-- CreateIndex
CREATE INDEX "audit_flags_attendance_date_idx" ON "audit_flags"("attendance_date");

-- CreateIndex
CREATE INDEX "audit_flags_detected_at_idx" ON "audit_flags"("detected_at");

-- CreateIndex
CREATE INDEX "audit_flags_assigned_to_idx" ON "audit_flags"("assigned_to");

-- CreateIndex
CREATE UNIQUE INDEX "audit_flags_type_fingerprint_key" ON "audit_flags"("type", "fingerprint");

-- CreateIndex
CREATE INDEX "audit_flag_events_flag_id_created_at_idx" ON "audit_flag_events"("flag_id", "created_at");

-- AddForeignKey
ALTER TABLE "audit_flags" ADD CONSTRAINT "audit_flags_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "audit_flags" ADD CONSTRAINT "audit_flags_attendance_id_fkey" FOREIGN KEY ("attendance_id") REFERENCES "attendance"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "audit_flags" ADD CONSTRAINT "audit_flags_assigned_to_fkey" FOREIGN KEY ("assigned_to") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "audit_flags" ADD CONSTRAINT "audit_flags_resolved_by_fkey" FOREIGN KEY ("resolved_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "audit_flags" ADD CONSTRAINT "audit_flags_dismissed_by_fkey" FOREIGN KEY ("dismissed_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "audit_flag_events" ADD CONSTRAINT "audit_flag_events_flag_id_fkey" FOREIGN KEY ("flag_id") REFERENCES "audit_flags"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "audit_flag_events" ADD CONSTRAINT "audit_flag_events_actor_id_fkey" FOREIGN KEY ("actor_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;


ALTER TABLE "audit_flags" ADD CONSTRAINT "audit_flags_resolution_check"
    CHECK ("status" <> 'RESOLVED' OR ("resolved_at" IS NOT NULL AND "resolution_type" IS NOT NULL));

ALTER TABLE "audit_flags" ADD CONSTRAINT "audit_flags_dismissal_check"
    CHECK ("status" <> 'DISMISSED' OR ("dismissed_at" IS NOT NULL AND "dismissal_reason" IS NOT NULL));
