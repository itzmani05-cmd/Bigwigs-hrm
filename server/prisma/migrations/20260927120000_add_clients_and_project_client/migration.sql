-- Add-only: clients (+ industries) and projects.client_id, which were added to
-- schema.prisma without a migration. Nothing is dropped or altered.

CREATE TYPE "ClientStatus" AS ENUM ('ACTIVE', 'INACTIVE');

ALTER TABLE "projects" ADD COLUMN     "client_id" UUID;

CREATE TABLE "client_industries" (
    "id" UUID NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "label" VARCHAR(150) NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "client_industries_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "clients" (
    "id" UUID NOT NULL,
    "name" VARCHAR(200) NOT NULL,
    "contact_person" VARCHAR(150),
    "contact_role" VARCHAR(100),
    "email" VARCHAR(255),
    "phone" VARCHAR(30),
    "website" VARCHAR(255),
    "gstin" VARCHAR(15),
    "industry_id" UUID,
    "status" "ClientStatus" NOT NULL DEFAULT 'ACTIVE',
    "billing_address_line1" TEXT,
    "billing_address_line2" TEXT,
    "billing_city" VARCHAR(100),
    "billing_state" VARCHAR(100),
    "billing_country" VARCHAR(100),
    "billing_postal_code" VARCHAR(20),
    "notes" TEXT,
    "created_by" UUID,
    "updated_by" UUID,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "clients_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "client_industries_name_key" ON "client_industries"("name");

CREATE INDEX "client_industries_is_active_idx" ON "client_industries"("is_active");

CREATE UNIQUE INDEX "clients_gstin_key" ON "clients"("gstin");

CREATE INDEX "clients_industry_id_idx" ON "clients"("industry_id");

CREATE INDEX "clients_status_idx" ON "clients"("status");

CREATE INDEX "clients_name_idx" ON "clients"("name");

CREATE INDEX "projects_client_id_idx" ON "projects"("client_id");

ALTER TABLE "projects" ADD CONSTRAINT "projects_client_id_fkey" FOREIGN KEY ("client_id") REFERENCES "clients"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "clients" ADD CONSTRAINT "clients_industry_id_fkey" FOREIGN KEY ("industry_id") REFERENCES "client_industries"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "clients" ADD CONSTRAINT "clients_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "clients" ADD CONSTRAINT "clients_updated_by_fkey" FOREIGN KEY ("updated_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
