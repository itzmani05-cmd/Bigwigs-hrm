-- Add-only: invoices, invoice line items, payments, payment allocations and
-- the per-year document number counters. These models were in schema.prisma
-- (alongside clients) without a migration. Nothing is dropped or altered.

CREATE TYPE "InvoiceStatus" AS ENUM ('DRAFT', 'SENT', 'PARTIALLY_PAID', 'PAID', 'OVERDUE', 'CANCELLED');

CREATE TYPE "InvoicePaymentMethod" AS ENUM ('BANK_TRANSFER', 'UPI', 'CHEQUE', 'CASH', 'OTHER');

CREATE TYPE "InvoicePaymentStatus" AS ENUM ('PENDING', 'COMPLETED', 'FAILED', 'REVERSED');

CREATE TABLE "invoices" (
    "id" UUID NOT NULL,
    "invoice_no" VARCHAR(50) NOT NULL,
    "client_id" UUID NOT NULL,
    "status" "InvoiceStatus" NOT NULL DEFAULT 'DRAFT',
    "invoice_date" DATE NOT NULL,
    "due_date" DATE NOT NULL,
    "subtotal" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "discount_total" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "tax_total" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "grand_total" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "amount_paid" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "notes" TEXT,
    "terms" TEXT,
    "sent_at" TIMESTAMPTZ,
    "paid_at" TIMESTAMPTZ,
    "cancelled_at" TIMESTAMPTZ,
    "cancellation_reason" TEXT,
    "created_by" UUID,
    "updated_by" UUID,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "invoices_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "invoice_items" (
    "id" UUID NOT NULL,
    "invoice_id" UUID NOT NULL,
    "project_id" UUID,
    "description" TEXT NOT NULL,
    "quantity" DECIMAL(10,2) NOT NULL DEFAULT 1,
    "unit_rate" DECIMAL(14,2) NOT NULL,
    "discount" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "tax_rate" DECIMAL(5,2) NOT NULL DEFAULT 0,
    "line_subtotal" DECIMAL(14,2) NOT NULL,
    "line_tax" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "line_total" DECIMAL(14,2) NOT NULL,
    "display_order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "invoice_items_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "payments" (
    "id" UUID NOT NULL,
    "payment_no" VARCHAR(50) NOT NULL,
    "client_id" UUID NOT NULL,
    "payment_date" DATE NOT NULL,
    "amount" DECIMAL(14,2) NOT NULL,
    "method" "InvoicePaymentMethod" NOT NULL,
    "status" "InvoicePaymentStatus" NOT NULL DEFAULT 'COMPLETED',
    "reference_no" VARCHAR(150),
    "notes" TEXT,
    "received_by" UUID,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "payments_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "payment_allocations" (
    "id" UUID NOT NULL,
    "payment_id" UUID NOT NULL,
    "invoice_id" UUID NOT NULL,
    "amount_applied" DECIMAL(14,2) NOT NULL,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "payment_allocations_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "billing_sequences" (
    "key" VARCHAR(30) NOT NULL,
    "last_value" INTEGER NOT NULL DEFAULT 0,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "billing_sequences_pkey" PRIMARY KEY ("key")
);

CREATE UNIQUE INDEX "invoices_invoice_no_key" ON "invoices"("invoice_no");

CREATE INDEX "invoices_client_id_idx" ON "invoices"("client_id");

CREATE INDEX "invoices_status_idx" ON "invoices"("status");

CREATE INDEX "invoices_invoice_date_idx" ON "invoices"("invoice_date");

CREATE INDEX "invoices_due_date_idx" ON "invoices"("due_date");

CREATE INDEX "invoice_items_invoice_id_idx" ON "invoice_items"("invoice_id");

CREATE INDEX "invoice_items_project_id_idx" ON "invoice_items"("project_id");

CREATE UNIQUE INDEX "payments_payment_no_key" ON "payments"("payment_no");

CREATE INDEX "payments_client_id_idx" ON "payments"("client_id");

CREATE INDEX "payments_payment_date_idx" ON "payments"("payment_date");

CREATE INDEX "payments_status_idx" ON "payments"("status");

CREATE INDEX "payments_method_idx" ON "payments"("method");

CREATE INDEX "payment_allocations_invoice_id_idx" ON "payment_allocations"("invoice_id");

CREATE UNIQUE INDEX "payment_allocations_payment_id_invoice_id_key" ON "payment_allocations"("payment_id", "invoice_id");

ALTER TABLE "invoices" ADD CONSTRAINT "invoices_client_id_fkey" FOREIGN KEY ("client_id") REFERENCES "clients"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "invoices" ADD CONSTRAINT "invoices_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "invoices" ADD CONSTRAINT "invoices_updated_by_fkey" FOREIGN KEY ("updated_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "invoice_items" ADD CONSTRAINT "invoice_items_invoice_id_fkey" FOREIGN KEY ("invoice_id") REFERENCES "invoices"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "invoice_items" ADD CONSTRAINT "invoice_items_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "payments" ADD CONSTRAINT "payments_client_id_fkey" FOREIGN KEY ("client_id") REFERENCES "clients"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "payments" ADD CONSTRAINT "payments_received_by_fkey" FOREIGN KEY ("received_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "payment_allocations" ADD CONSTRAINT "payment_allocations_payment_id_fkey" FOREIGN KEY ("payment_id") REFERENCES "payments"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "payment_allocations" ADD CONSTRAINT "payment_allocations_invoice_id_fkey" FOREIGN KEY ("invoice_id") REFERENCES "invoices"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Money guards, so a bug in the services can never store a negative total or
-- over-apply payments to an invoice.
ALTER TABLE "invoices" ADD CONSTRAINT "invoices_amounts_non_negative_check"
    CHECK ("subtotal" >= 0 AND "discount_total" >= 0 AND "tax_total" >= 0 AND "grand_total" >= 0 AND "amount_paid" >= 0);

ALTER TABLE "invoices" ADD CONSTRAINT "invoices_amount_paid_within_total_check"
    CHECK ("amount_paid" <= "grand_total");

ALTER TABLE "invoices" ADD CONSTRAINT "invoices_due_after_invoice_date_check"
    CHECK ("due_date" >= "invoice_date");

ALTER TABLE "invoice_items" ADD CONSTRAINT "invoice_items_amounts_check"
    CHECK ("quantity" > 0 AND "unit_rate" >= 0 AND "discount" >= 0 AND "tax_rate" >= 0 AND "tax_rate" <= 100 AND "line_subtotal" >= 0);

ALTER TABLE "payments" ADD CONSTRAINT "payments_amount_positive_check"
    CHECK ("amount" > 0);

ALTER TABLE "payment_allocations" ADD CONSTRAINT "payment_allocations_amount_positive_check"
    CHECK ("amount_applied" > 0);
