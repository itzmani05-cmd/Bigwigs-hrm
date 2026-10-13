-- CreateEnum
CREATE TYPE "SettlementStatus" AS ENUM ('DRAFT', 'APPROVED', 'PAID');

-- CreateEnum
CREATE TYPE "SettlementLineType" AS ENUM ('EARNING', 'DEDUCTION');

-- CreateTable
CREATE TABLE "final_settlements" (
    "id" UUID NOT NULL,
    "exit_id" UUID NOT NULL,
    "status" "SettlementStatus" NOT NULL DEFAULT 'DRAFT',
    "net_amount" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "notes" TEXT,
    "prepared_by" UUID,
    "approved_by" UUID,
    "approved_at" TIMESTAMPTZ,
    "paid_by" UUID,
    "paid_at" TIMESTAMPTZ,
    "payment_reference" VARCHAR(120),
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "final_settlements_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "final_settlement_lines" (
    "id" UUID NOT NULL,
    "settlement_id" UUID NOT NULL,
    "type" "SettlementLineType" NOT NULL,
    "code" VARCHAR(40) NOT NULL,
    "label" VARCHAR(200) NOT NULL,
    "amount" DECIMAL(14,2) NOT NULL,
    "note" TEXT,
    "is_auto" BOOLEAN NOT NULL DEFAULT false,
    "sort_order" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "final_settlement_lines_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "final_settlements_exit_id_key" ON "final_settlements"("exit_id");

-- CreateIndex
CREATE INDEX "final_settlement_lines_settlement_id_sort_order_idx" ON "final_settlement_lines"("settlement_id", "sort_order");

-- AddForeignKey
ALTER TABLE "final_settlements" ADD CONSTRAINT "final_settlements_exit_id_fkey" FOREIGN KEY ("exit_id") REFERENCES "employee_exits"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "final_settlement_lines" ADD CONSTRAINT "final_settlement_lines_settlement_id_fkey" FOREIGN KEY ("settlement_id") REFERENCES "final_settlements"("id") ON DELETE CASCADE ON UPDATE CASCADE;

