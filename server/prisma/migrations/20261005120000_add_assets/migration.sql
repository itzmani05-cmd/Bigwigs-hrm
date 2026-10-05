-- Add-only: the asset register (categories, locations, vendors, assets,
-- assignments, maintenance records, employee requests, documents). These
-- models were in schema.prisma without a migration. Nothing existing is
-- dropped or altered.

-- CreateEnum
CREATE TYPE "AssetStatus" AS ENUM ('IN_STOCK', 'ASSIGNED', 'UNDER_MAINTENANCE', 'RETIRED');

-- CreateEnum
CREATE TYPE "AssetCondition" AS ENUM ('NEW', 'GOOD', 'FAIR', 'POOR', 'DAMAGED');

-- CreateEnum
CREATE TYPE "AssetMaintenanceStatus" AS ENUM ('REPORTED', 'IN_PROGRESS', 'RESOLVED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "AssetRequestType" AS ENUM ('NEW_ASSET', 'REPORT_ISSUE', 'REPLACEMENT', 'RETURN');

-- CreateEnum
CREATE TYPE "AssetRequestStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED', 'CANCELLED');

-- CreateTable
CREATE TABLE "asset_categories" (
    "id" UUID NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "code" VARCHAR(30) NOT NULL,
    "description" TEXT,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "asset_categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "asset_locations" (
    "id" UUID NOT NULL,
    "name" VARCHAR(150) NOT NULL,
    "address" TEXT,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "asset_locations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "asset_vendors" (
    "id" UUID NOT NULL,
    "name" VARCHAR(150) NOT NULL,
    "contact_email" VARCHAR(255),
    "contact_phone" VARCHAR(30),
    "address" TEXT,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "asset_vendors_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "assets" (
    "id" UUID NOT NULL,
    "asset_tag" VARCHAR(50) NOT NULL,
    "name" VARCHAR(200) NOT NULL,
    "category_id" UUID NOT NULL,
    "brand" VARCHAR(100),
    "model" VARCHAR(100),
    "serial_number" VARCHAR(150),
    "specification" TEXT,
    "status" "AssetStatus" NOT NULL DEFAULT 'IN_STOCK',
    "condition" "AssetCondition" NOT NULL DEFAULT 'NEW',
    "purchase_date" DATE,
    "purchase_cost" DECIMAL(14,2),
    "purchase_vendor_id" UUID,
    "warranty_expires_at" DATE,
    "current_location_id" UUID,
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "created_by" UUID,
    "updated_by" UUID,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "assets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "asset_assignments" (
    "id" UUID NOT NULL,
    "asset_id" UUID NOT NULL,
    "employee_id" UUID NOT NULL,
    "location_id" UUID,
    "assigned_date" DATE NOT NULL,
    "returned_date" DATE,
    "assigned_by" UUID,
    "returned_by" UUID,
    "notes" TEXT,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "asset_assignments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "asset_maintenance_records" (
    "id" UUID NOT NULL,
    "asset_id" UUID NOT NULL,
    "origin_request_id" UUID,
    "reported_by_employee_id" UUID,
    "issue_description" TEXT NOT NULL,
    "status" "AssetMaintenanceStatus" NOT NULL DEFAULT 'REPORTED',
    "vendor_id" UUID,
    "service_cost" DECIMAL(14,2),
    "reported_at" TIMESTAMPTZ NOT NULL,
    "resolved_at" TIMESTAMPTZ,
    "resolution_notes" TEXT,
    "logged_by" UUID NOT NULL,
    "resolved_by" UUID,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "asset_maintenance_records_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "asset_requests" (
    "id" UUID NOT NULL,
    "employee_id" UUID NOT NULL,
    "request_type" "AssetRequestType" NOT NULL,
    "asset_id" UUID,
    "category_id" UUID,
    "reason" TEXT NOT NULL,
    "urgency" "Priority" NOT NULL DEFAULT 'MEDIUM',
    "status" "AssetRequestStatus" NOT NULL DEFAULT 'PENDING',
    "requested_at" TIMESTAMPTZ NOT NULL,
    "reviewed_by" UUID,
    "reviewed_at" TIMESTAMPTZ,
    "review_comments" TEXT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "asset_requests_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "asset_documents" (
    "id" UUID NOT NULL,
    "asset_id" UUID NOT NULL,
    "document_type" VARCHAR(100) NOT NULL,
    "document_name" VARCHAR(255) NOT NULL,
    "storage_path" TEXT NOT NULL,
    "file_size" BIGINT,
    "mime_type" VARCHAR(100),
    "uploaded_by" UUID NOT NULL,
    "uploaded_at" TIMESTAMPTZ NOT NULL,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "asset_documents_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "asset_categories_name_key" ON "asset_categories"("name");

-- CreateIndex
CREATE UNIQUE INDEX "asset_categories_code_key" ON "asset_categories"("code");

-- CreateIndex
CREATE INDEX "asset_categories_is_active_idx" ON "asset_categories"("is_active");

-- CreateIndex
CREATE UNIQUE INDEX "asset_locations_name_key" ON "asset_locations"("name");

-- CreateIndex
CREATE INDEX "asset_locations_is_active_idx" ON "asset_locations"("is_active");

-- CreateIndex
CREATE UNIQUE INDEX "asset_vendors_name_key" ON "asset_vendors"("name");

-- CreateIndex
CREATE INDEX "asset_vendors_is_active_idx" ON "asset_vendors"("is_active");

-- CreateIndex
CREATE UNIQUE INDEX "assets_asset_tag_key" ON "assets"("asset_tag");

-- CreateIndex
CREATE UNIQUE INDEX "assets_serial_number_key" ON "assets"("serial_number");

-- CreateIndex
CREATE INDEX "assets_category_id_idx" ON "assets"("category_id");

-- CreateIndex
CREATE INDEX "assets_status_idx" ON "assets"("status");

-- CreateIndex
CREATE INDEX "assets_condition_idx" ON "assets"("condition");

-- CreateIndex
CREATE INDEX "assets_current_location_id_idx" ON "assets"("current_location_id");

-- CreateIndex
CREATE INDEX "assets_purchase_vendor_id_idx" ON "assets"("purchase_vendor_id");

-- CreateIndex
CREATE INDEX "assets_warranty_expires_at_idx" ON "assets"("warranty_expires_at");

-- CreateIndex
CREATE INDEX "asset_assignments_asset_id_is_active_idx" ON "asset_assignments"("asset_id", "is_active");

-- CreateIndex
CREATE INDEX "asset_assignments_employee_id_is_active_idx" ON "asset_assignments"("employee_id", "is_active");

-- CreateIndex
CREATE INDEX "asset_assignments_assigned_date_idx" ON "asset_assignments"("assigned_date");

-- CreateIndex
CREATE UNIQUE INDEX "asset_maintenance_records_origin_request_id_key" ON "asset_maintenance_records"("origin_request_id");

-- CreateIndex
CREATE INDEX "asset_maintenance_records_asset_id_idx" ON "asset_maintenance_records"("asset_id");

-- CreateIndex
CREATE INDEX "asset_maintenance_records_status_idx" ON "asset_maintenance_records"("status");

-- CreateIndex
CREATE INDEX "asset_maintenance_records_reported_by_employee_id_idx" ON "asset_maintenance_records"("reported_by_employee_id");

-- CreateIndex
CREATE INDEX "asset_maintenance_records_vendor_id_idx" ON "asset_maintenance_records"("vendor_id");

-- CreateIndex
CREATE INDEX "asset_maintenance_records_reported_at_idx" ON "asset_maintenance_records"("reported_at");

-- CreateIndex
CREATE INDEX "asset_requests_employee_id_idx" ON "asset_requests"("employee_id");

-- CreateIndex
CREATE INDEX "asset_requests_asset_id_idx" ON "asset_requests"("asset_id");

-- CreateIndex
CREATE INDEX "asset_requests_category_id_idx" ON "asset_requests"("category_id");

-- CreateIndex
CREATE INDEX "asset_requests_request_type_idx" ON "asset_requests"("request_type");

-- CreateIndex
CREATE INDEX "asset_requests_status_idx" ON "asset_requests"("status");

-- CreateIndex
CREATE INDEX "asset_requests_requested_at_idx" ON "asset_requests"("requested_at");

-- CreateIndex
CREATE INDEX "asset_documents_asset_id_idx" ON "asset_documents"("asset_id");

-- CreateIndex
CREATE INDEX "asset_documents_document_type_idx" ON "asset_documents"("document_type");

-- AddForeignKey
ALTER TABLE "assets" ADD CONSTRAINT "assets_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "asset_categories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "assets" ADD CONSTRAINT "assets_purchase_vendor_id_fkey" FOREIGN KEY ("purchase_vendor_id") REFERENCES "asset_vendors"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "assets" ADD CONSTRAINT "assets_current_location_id_fkey" FOREIGN KEY ("current_location_id") REFERENCES "asset_locations"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "assets" ADD CONSTRAINT "assets_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "assets" ADD CONSTRAINT "assets_updated_by_fkey" FOREIGN KEY ("updated_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "asset_assignments" ADD CONSTRAINT "asset_assignments_asset_id_fkey" FOREIGN KEY ("asset_id") REFERENCES "assets"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "asset_assignments" ADD CONSTRAINT "asset_assignments_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "asset_assignments" ADD CONSTRAINT "asset_assignments_location_id_fkey" FOREIGN KEY ("location_id") REFERENCES "asset_locations"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "asset_assignments" ADD CONSTRAINT "asset_assignments_assigned_by_fkey" FOREIGN KEY ("assigned_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "asset_assignments" ADD CONSTRAINT "asset_assignments_returned_by_fkey" FOREIGN KEY ("returned_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "asset_maintenance_records" ADD CONSTRAINT "asset_maintenance_records_asset_id_fkey" FOREIGN KEY ("asset_id") REFERENCES "assets"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "asset_maintenance_records" ADD CONSTRAINT "asset_maintenance_records_origin_request_id_fkey" FOREIGN KEY ("origin_request_id") REFERENCES "asset_requests"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "asset_maintenance_records" ADD CONSTRAINT "asset_maintenance_records_reported_by_employee_id_fkey" FOREIGN KEY ("reported_by_employee_id") REFERENCES "employees"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "asset_maintenance_records" ADD CONSTRAINT "asset_maintenance_records_vendor_id_fkey" FOREIGN KEY ("vendor_id") REFERENCES "asset_vendors"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "asset_maintenance_records" ADD CONSTRAINT "asset_maintenance_records_logged_by_fkey" FOREIGN KEY ("logged_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "asset_maintenance_records" ADD CONSTRAINT "asset_maintenance_records_resolved_by_fkey" FOREIGN KEY ("resolved_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "asset_requests" ADD CONSTRAINT "asset_requests_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "asset_requests" ADD CONSTRAINT "asset_requests_asset_id_fkey" FOREIGN KEY ("asset_id") REFERENCES "assets"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "asset_requests" ADD CONSTRAINT "asset_requests_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "asset_categories"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "asset_requests" ADD CONSTRAINT "asset_requests_reviewed_by_fkey" FOREIGN KEY ("reviewed_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "asset_documents" ADD CONSTRAINT "asset_documents_asset_id_fkey" FOREIGN KEY ("asset_id") REFERENCES "assets"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "asset_documents" ADD CONSTRAINT "asset_documents_uploaded_by_fkey" FOREIGN KEY ("uploaded_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Guards so a service bug can never store impossible values.
ALTER TABLE "assets" ADD CONSTRAINT "assets_purchase_cost_non_negative_check"
    CHECK ("purchase_cost" IS NULL OR "purchase_cost" >= 0);

ALTER TABLE "asset_maintenance_records" ADD CONSTRAINT "asset_maintenance_records_service_cost_non_negative_check"
    CHECK ("service_cost" IS NULL OR "service_cost" >= 0);

ALTER TABLE "asset_assignments" ADD CONSTRAINT "asset_assignments_returned_after_assigned_check"
    CHECK ("returned_date" IS NULL OR "returned_date" >= "assigned_date");

-- An asset can be with at most one employee at a time.
CREATE UNIQUE INDEX "asset_assignments_one_active_per_asset_idx" ON "asset_assignments"("asset_id") WHERE "is_active";
