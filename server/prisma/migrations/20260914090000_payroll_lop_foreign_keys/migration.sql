-- payroll_lop.attendance_id / leave_request_id were plain UUID columns with
-- no foreign key, so a LOP entry could reference an attendance/leave record
-- that never existed or has since been deleted. ON DELETE SET NULL rather
-- than CASCADE: deleting the source attendance/leave record shouldn't
-- silently delete the financial LOP entry that was calculated from it.

-- AddForeignKey
ALTER TABLE "payroll_lop" ADD CONSTRAINT "payroll_lop_attendance_id_fkey" FOREIGN KEY ("attendance_id") REFERENCES "attendance"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payroll_lop" ADD CONSTRAINT "payroll_lop_leave_request_id_fkey" FOREIGN KEY ("leave_request_id") REFERENCES "leave_requests"("id") ON DELETE SET NULL ON UPDATE CASCADE;
