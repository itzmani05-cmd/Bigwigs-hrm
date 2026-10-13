-- CreateEnum
CREATE TYPE "ExitLetterType" AS ENUM ('RELIEVING', 'EXPERIENCE');

-- CreateTable
CREATE TABLE "exit_letters" (
    "id" UUID NOT NULL,
    "exit_id" UUID NOT NULL,
    "type" "ExitLetterType" NOT NULL,
    "reference_no" VARCHAR(60) NOT NULL,
    "issued_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "issued_by" UUID NOT NULL,

    CONSTRAINT "exit_letters_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "exit_letters_reference_no_key" ON "exit_letters"("reference_no");

-- CreateIndex
CREATE UNIQUE INDEX "exit_letters_exit_id_type_key" ON "exit_letters"("exit_id", "type");

-- AddForeignKey
ALTER TABLE "exit_letters" ADD CONSTRAINT "exit_letters_exit_id_fkey" FOREIGN KEY ("exit_id") REFERENCES "employee_exits"("id") ON DELETE CASCADE ON UPDATE CASCADE;

