-- CreateEnum
CREATE TYPE "ChecklistType" AS ENUM ('ONBOARDING', 'OFFBOARDING');

-- CreateEnum
CREATE TYPE "ChecklistStatus" AS ENUM ('IN_PROGRESS', 'COMPLETED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "ChecklistItemStatus" AS ENUM ('PENDING', 'DONE', 'SKIPPED', 'BLOCKED');

-- CreateEnum
CREATE TYPE "ChecklistItemKind" AS ENUM ('MANUAL', 'AUTO');

-- CreateTable
CREATE TABLE "checklist_templates" (
    "id" UUID NOT NULL,
    "type" "ChecklistType" NOT NULL,
    "name" VARCHAR(150) NOT NULL,
    "is_default" BOOLEAN NOT NULL DEFAULT false,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "checklist_templates_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "checklist_template_items" (
    "id" UUID NOT NULL,
    "template_id" UUID NOT NULL,
    "title" VARCHAR(200) NOT NULL,
    "description" TEXT,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "kind" "ChecklistItemKind" NOT NULL DEFAULT 'MANUAL',
    "auto_check_key" VARCHAR(60),
    "assignee_role" VARCHAR(30),
    "due_offset_days" INTEGER,
    "is_required" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "checklist_template_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "employee_checklists" (
    "id" UUID NOT NULL,
    "employee_id" UUID NOT NULL,
    "template_id" UUID,
    "type" "ChecklistType" NOT NULL,
    "status" "ChecklistStatus" NOT NULL DEFAULT 'IN_PROGRESS',
    "started_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completed_at" TIMESTAMPTZ,
    "completed_by" UUID,

    CONSTRAINT "employee_checklists_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "employee_checklist_items" (
    "id" UUID NOT NULL,
    "checklist_id" UUID NOT NULL,
    "title" VARCHAR(200) NOT NULL,
    "description" TEXT,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "kind" "ChecklistItemKind" NOT NULL DEFAULT 'MANUAL',
    "auto_check_key" VARCHAR(60),
    "assignee_role" VARCHAR(30),
    "is_required" BOOLEAN NOT NULL DEFAULT true,
    "due_date" DATE,
    "status" "ChecklistItemStatus" NOT NULL DEFAULT 'PENDING',
    "completed_at" TIMESTAMPTZ,
    "completed_by" UUID,
    "note" TEXT,

    CONSTRAINT "employee_checklist_items_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "checklist_templates_type_is_default_idx" ON "checklist_templates"("type", "is_default");

-- CreateIndex
CREATE INDEX "checklist_template_items_template_id_sort_order_idx" ON "checklist_template_items"("template_id", "sort_order");

-- CreateIndex
CREATE INDEX "employee_checklists_type_status_idx" ON "employee_checklists"("type", "status");

-- CreateIndex
CREATE UNIQUE INDEX "employee_checklists_employee_id_type_key" ON "employee_checklists"("employee_id", "type");

-- CreateIndex
CREATE INDEX "employee_checklist_items_checklist_id_sort_order_idx" ON "employee_checklist_items"("checklist_id", "sort_order");

-- AddForeignKey
ALTER TABLE "checklist_template_items" ADD CONSTRAINT "checklist_template_items_template_id_fkey" FOREIGN KEY ("template_id") REFERENCES "checklist_templates"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "employee_checklists" ADD CONSTRAINT "employee_checklists_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "employee_checklists" ADD CONSTRAINT "employee_checklists_template_id_fkey" FOREIGN KEY ("template_id") REFERENCES "checklist_templates"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "employee_checklist_items" ADD CONSTRAINT "employee_checklist_items_checklist_id_fkey" FOREIGN KEY ("checklist_id") REFERENCES "employee_checklists"("id") ON DELETE CASCADE ON UPDATE CASCADE;

