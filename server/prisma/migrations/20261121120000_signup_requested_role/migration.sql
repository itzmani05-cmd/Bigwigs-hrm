-- AlterTable
ALTER TABLE "users" ADD COLUMN "requested_role_id" UUID;

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_requested_role_id_fkey" FOREIGN KEY ("requested_role_id") REFERENCES "roles"("id") ON DELETE SET NULL ON UPDATE CASCADE;
