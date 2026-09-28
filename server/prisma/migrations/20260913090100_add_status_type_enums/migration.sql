-- Converts previously free-form status/type VARCHAR columns to enums so the
-- database itself rejects values outside the controlled vocabulary (e.g.
-- "ACTIVE" vs "active" vs "Actve" can no longer coexist).
--
-- IMPORTANT: the USING casts below fail if any existing row holds a value
-- that isn't one of the labels created here. Before running this migration
-- against a database with real data, check each column for stray values, e.g.:
--   SELECT DISTINCT employment_status FROM employees;
--   SELECT DISTINCT status FROM attendance;
--   SELECT DISTINCT source FROM attendance;
--   SELECT DISTINCT source FROM work_sessions;
--   SELECT DISTINCT holiday_type FROM holidays;
--   SELECT DISTINCT half_day_type FROM leave_requests;
--   SELECT DISTINCT status FROM leave_requests;
--   SELECT DISTINCT status FROM leave_approvals;
--   SELECT DISTINCT status FROM user_sessions;
--   SELECT DISTINCT status FROM projects;
--   SELECT DISTINCT priority FROM projects;
--   SELECT DISTINCT role FROM project_members;
--   SELECT DISTINCT status FROM project_targets;
--   SELECT DISTINCT priority FROM tasks;
-- and clean up (or extend the enum labels below) before applying.

-- CreateEnum
CREATE TYPE "EmploymentStatus" AS ENUM ('ACTIVE', 'INACTIVE', 'TERMINATED', 'ON_LEAVE');
CREATE TYPE "EmploymentType" AS ENUM ('FULL_TIME', 'PART_TIME', 'CONTRACT', 'INTERN');
CREATE TYPE "AttendanceStatus" AS ENUM ('PRESENT', 'LATE', 'EARLY_CHECKOUT', 'ABSENT');
CREATE TYPE "AttendanceSource" AS ENUM ('WEB', 'MOBILE', 'BIOMETRIC');
CREATE TYPE "HolidayType" AS ENUM ('NATIONAL', 'PUBLIC', 'RESTRICTED', 'COMPANY');
CREATE TYPE "HalfDayType" AS ENUM ('FIRST_HALF', 'SECOND_HALF');
CREATE TYPE "LeaveStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED', 'CANCELLED', 'SENT_BACK');
CREATE TYPE "UserSessionStatus" AS ENUM ('ACTIVE', 'ENDED');
CREATE TYPE "ProjectStatus" AS ENUM ('PLANNING', 'ACTIVE', 'ON_HOLD', 'COMPLETED', 'CANCELLED');
CREATE TYPE "Priority" AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'URGENT');
CREATE TYPE "ProjectMemberRole" AS ENUM ('OWNER', 'MANAGER', 'MEMBER', 'VIEWER');
CREATE TYPE "ProjectTargetStatus" AS ENUM ('IN_PROGRESS', 'AT_RISK', 'COMPLETED');

-- AlterTable: employees
ALTER TABLE "employees" ALTER COLUMN "employment_type" TYPE "EmploymentType" USING ("employment_type"::text::"EmploymentType");
ALTER TABLE "employees" ALTER COLUMN "employment_status" DROP DEFAULT;
ALTER TABLE "employees" ALTER COLUMN "employment_status" TYPE "EmploymentStatus" USING ("employment_status"::text::"EmploymentStatus");
ALTER TABLE "employees" ALTER COLUMN "employment_status" SET DEFAULT 'ACTIVE';

-- AlterTable: attendance
ALTER TABLE "attendance" ALTER COLUMN "status" TYPE "AttendanceStatus" USING ("status"::text::"AttendanceStatus");
ALTER TABLE "attendance" ALTER COLUMN "source" DROP DEFAULT;
ALTER TABLE "attendance" ALTER COLUMN "source" TYPE "AttendanceSource" USING ("source"::text::"AttendanceSource");
ALTER TABLE "attendance" ALTER COLUMN "source" SET DEFAULT 'WEB';

-- AlterTable: work_sessions
ALTER TABLE "work_sessions" ALTER COLUMN "source" DROP DEFAULT;
ALTER TABLE "work_sessions" ALTER COLUMN "source" TYPE "AttendanceSource" USING ("source"::text::"AttendanceSource");
ALTER TABLE "work_sessions" ALTER COLUMN "source" SET DEFAULT 'WEB';

-- AlterTable: holidays
ALTER TABLE "holidays" ALTER COLUMN "holiday_type" TYPE "HolidayType" USING ("holiday_type"::text::"HolidayType");

-- AlterTable: leave_requests
ALTER TABLE "leave_requests" ALTER COLUMN "half_day_type" TYPE "HalfDayType" USING ("half_day_type"::text::"HalfDayType");
ALTER TABLE "leave_requests" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "leave_requests" ALTER COLUMN "status" TYPE "LeaveStatus" USING ("status"::text::"LeaveStatus");
ALTER TABLE "leave_requests" ALTER COLUMN "status" SET DEFAULT 'PENDING';

-- AlterTable: leave_approvals
ALTER TABLE "leave_approvals" ALTER COLUMN "status" TYPE "LeaveStatus" USING ("status"::text::"LeaveStatus");

-- AlterTable: user_sessions
ALTER TABLE "user_sessions" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "user_sessions" ALTER COLUMN "status" TYPE "UserSessionStatus" USING ("status"::text::"UserSessionStatus");
ALTER TABLE "user_sessions" ALTER COLUMN "status" SET DEFAULT 'ACTIVE';

-- AlterTable: projects
ALTER TABLE "projects" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "projects" ALTER COLUMN "status" TYPE "ProjectStatus" USING ("status"::text::"ProjectStatus");
ALTER TABLE "projects" ALTER COLUMN "status" SET DEFAULT 'PLANNING';
ALTER TABLE "projects" ALTER COLUMN "priority" DROP DEFAULT;
ALTER TABLE "projects" ALTER COLUMN "priority" TYPE "Priority" USING ("priority"::text::"Priority");
ALTER TABLE "projects" ALTER COLUMN "priority" SET DEFAULT 'MEDIUM';

-- AlterTable: project_members
ALTER TABLE "project_members" ALTER COLUMN "role" DROP DEFAULT;
ALTER TABLE "project_members" ALTER COLUMN "role" TYPE "ProjectMemberRole" USING ("role"::text::"ProjectMemberRole");
ALTER TABLE "project_members" ALTER COLUMN "role" SET DEFAULT 'MEMBER';

-- AlterTable: project_targets
ALTER TABLE "project_targets" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "project_targets" ALTER COLUMN "status" TYPE "ProjectTargetStatus" USING ("status"::text::"ProjectTargetStatus");
ALTER TABLE "project_targets" ALTER COLUMN "status" SET DEFAULT 'IN_PROGRESS';

-- AlterTable: tasks
ALTER TABLE "tasks" ALTER COLUMN "priority" DROP DEFAULT;
ALTER TABLE "tasks" ALTER COLUMN "priority" TYPE "Priority" USING ("priority"::text::"Priority");
ALTER TABLE "tasks" ALTER COLUMN "priority" SET DEFAULT 'MEDIUM';
