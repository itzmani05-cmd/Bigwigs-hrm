-- Employees can upload documents to their own profile. The API now checks that
-- the record is the caller's own, so this grant is limited to self-service.
--
-- Data-only migration: adds the grant to the Employee role if the role and
-- permission exist and it is not already granted. Safe to run repeatedly.

INSERT INTO "role_permissions" ("id", "role_id", "permission_id")
SELECT gen_random_uuid(), r."id", p."id"
FROM "roles" r
JOIN "permissions" p ON p."name" = 'employee-documents:create'
WHERE r."name" = 'Employee'
ON CONFLICT ("role_id", "permission_id") DO NOTHING;
