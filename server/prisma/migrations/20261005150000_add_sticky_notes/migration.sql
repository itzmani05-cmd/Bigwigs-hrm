-- CreateEnum
CREATE TYPE "StickyNoteColor" AS ENUM ('YELLOW', 'BLUE', 'GREEN', 'PURPLE', 'ORANGE');

-- CreateTable
CREATE TABLE "sticky_notes" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "title" VARCHAR(150) NOT NULL,
    "body" TEXT NOT NULL DEFAULT '',
    "color" "StickyNoteColor" NOT NULL DEFAULT 'YELLOW',
    "is_pinned" BOOLEAN NOT NULL DEFAULT false,
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "sticky_notes_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "sticky_notes_user_id_is_archived_idx" ON "sticky_notes"("user_id", "is_archived");

-- AddForeignKey
ALTER TABLE "sticky_notes" ADD CONSTRAINT "sticky_notes_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;


ALTER TABLE "sticky_notes" ADD CONSTRAINT "sticky_notes_body_length_check"
    CHECK (char_length("body") <= 5000);
