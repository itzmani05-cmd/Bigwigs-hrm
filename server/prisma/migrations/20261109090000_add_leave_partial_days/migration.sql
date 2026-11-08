-- AlterTable
ALTER TABLE "leave_requests" ADD COLUMN     "start_half_day" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "end_half_day" BOOLEAN NOT NULL DEFAULT false;
